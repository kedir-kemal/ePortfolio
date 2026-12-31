"""Münster Urban Accessibility Atlas — OSM pedestrian-network screening.
Run: python analysis.py --pbf data/munster.osm.pbf --network data/network.npz --out web
Or reproduce from released network snapshot: python analysis.py --network data/network.npz --out web
See README and DATA_LICENSE. No API key, demographic claims or routing guarantees.
"""
from __future__ import annotations
import argparse, hashlib, json, math
from pathlib import Path
from collections import Counter
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from matplotlib.colors import ListedColormap, BoundaryNorm

LAT0, LON0 = 51.9607, 7.6261
R = 6371008.8
X, Y, GRID, BUFFER, SNAP = 4000, 3500, 250, 2500, 100
SOURCE = 'https://download.bbbike.org/osm/bbbike/Muenster/Muenster.osm.pbf'
CATEGORIES = ['food','pharmacy','bus']
LABELS = {'food':'Food shops','pharmacy':'Pharmacies','bus':'Bus stops','all':'All three'}
HIGHWAYS = set('pedestrian footway path steps residential living_street service unclassified tertiary tertiary_link secondary secondary_link primary primary_link track cycleway'.split())
ALLOW = {'yes','designated','permissive'}
DENY = {'no','private','customers','destination','use_sidepath'}
def xy(lon,lat):
    return (R*math.cos(math.radians(LAT0))*np.deg2rad(np.asarray(lon)-LON0), R*np.deg2rad(np.asarray(lat)-LAT0))
def lonlat(x,y):
    return (LON0+np.rad2deg(np.asarray(x)/(R*math.cos(math.radians(LAT0)))), LAT0+np.rad2deg(np.asarray(y)/R))
def in_buffer(x,y):
    return abs(x)<=X+BUFFER and abs(y)<=Y+BUFFER
def category(tags):
    if tags.get('shop') in {'supermarket','convenience'}: return 0
    if tags.get('amenity')=='pharmacy': return 1
    if tags.get('highway')=='bus_stop': return 2
    return None
def public(tags):
    return tags.get('foot') in ALLOW or (tags.get('foot') not in DENY and tags.get('access') not in DENY)
def walkable(t):
    h=t.get('highway')
    if h not in HIGHWAYS or not public(t) or t.get('motorroad')=='yes' or t.get('area')=='yes' or t.get('indoor')=='yes': return False
    if h=='cycleway' and t.get('foot') not in ALLOW: return False
    if h in {'primary','primary_link','secondary','secondary_link','tertiary','tertiary_link'} and t.get('sidewalk') in {'no','separate'} and t.get('foot') not in ALLOW: return False
    return True
def blocked_node(t):
    return t.get('foot') in DENY or (t.get('foot') not in ALLOW and (t.get('access') in DENY or t.get('barrier') in {'wall','fence','hedge','chain','jersey_barrier'}))
def sha256(p):
    h=hashlib.sha256()
    with open(p,'rb') as f:
        for b in iter(lambda:f.read(1024*1024),b''): h.update(b)
    return h.hexdigest()
def build_network(pbf, dest):
    import osmium
    reader=osmium.io.Reader(str(pbf)); header=reader.header()
    meta={'source':SOURCE,'osm_timestamp':header.get('osmosis_replication_timestamp') or 'not recorded in header',
          'generator':header.get('generator'),'pbf_sha256':sha256(pbf),'bbox':str(header.box()),'license':'ODbL 1.0',
          'study_center':[LAT0,LON0],'study_half_extent_m':[X,Y],'buffer_m':BUFFER,'grid_m':GRID,'snap_m':SNAP}
    reader.close()
    class Extract(osmium.SimpleHandler):
        def __init__(self):
            super().__init__()
            self.nodes={}; self.edges={}; self.blocked=set(); self.pois=[];self.ways=0;self.missing=0
        def node(self,n):
            if not n.location.valid(): return
            x,y=map(float,xy(n.location.lon,n.location.lat))
            if not in_buffer(x,y): return
            if blocked_node(n.tags): self.blocked.add(n.id)
            c=category(n.tags)
            if c is not None and public(n.tags): self.pois.append((c,x,y,int(n.id),0))
        def way(self,w):
            c=category(w.tags)
            h=walkable(w.tags)
            if not h and (c is None or not public(w.tags)): return
            if not all(n.location.valid() for n in w.nodes): self.missing+=1; return
            if len(w.nodes)<2:return
            lon=np.array([n.lon for n in w.nodes]);lat=np.array([n.lat for n in w.nodes])
            xs,ys=xy(lon,lat)
            if c is not None and public(w.tags):
                cx,cy=float((xs.min()+xs.max())/2),float((ys.min()+ys.max())/2)
                if in_buffer(cx,cy): self.pois.append((c,cx,cy,int(w.id),1))
            if not h:return
            inside=(np.abs(xs)<=X+BUFFER)&(np.abs(ys)<=Y+BUFFER)
            if not inside.any():return
            self.ways+=1
            direction=w.tags.get('oneway:foot','')
            for i in range(len(xs)-1):
                if not (inside[i] and inside[i+1]):continue
                a,b=int(w.nodes[i].ref),int(w.nodes[i+1].ref)
                if a==b or a in self.blocked or b in self.blocked:continue
                self.nodes[a]=(float(xs[i]),float(ys[i])); self.nodes[b]=(float(xs[i+1]),float(ys[i+1]))
                weight=max(0.001,float(math.hypot(xs[i+1]-xs[i],ys[i+1]-ys[i])))
                if direction!='-1':self.edges[a,b]=min(self.edges.get((a,b),math.inf),weight)
                if direction not in {'yes','1','true'}:self.edges[b,a]=min(self.edges.get((b,a),math.inf),weight)
    ext=Extract();ext.apply_file(str(pbf),locations=True,idx='flex_mem')
    ids=np.array(sorted(ext.nodes),dtype=np.int64)
    positions=np.array([ext.nodes[i] for i in ids],dtype=np.float64)
    lookup={int(n):i for i,n in enumerate(ids)}
    ee=sorted(ext.edges.items()); edges=np.array([(lookup[a],lookup[b]) for (a,b),v in ee],dtype=np.int32)
    weights=np.array([v for _,v in ee],dtype=np.float64)
    pois=np.array(ext.pois,dtype=np.float64).reshape(-1,5)
    meta.update({'graph_nodes':len(ids),'directed_edges':len(edges),'ways_processed_in_buffer':ext.ways,'ways_with_missing_locations':ext.missing,'raw_poi_counts':{k:int((pois[:,0]==i).sum()) for i,k in enumerate(CATEGORIES)}})
    if len(positions)<100 or len(pois)<10:raise ValueError('Extract unexpectedly small')
    dest.parent.mkdir(parents=True,exist_ok=True)
    save_network(dest,positions,ids,edges,pois,meta)
    return meta

def save_network(dest,positions,ids,edges,pois,meta):
    """Lossless topology; coordinates quantised to 1 mm for compact distribution."""
    meta=dict(meta, coordinate_encoding='integer millimetres in local metric coordinates')
    np.savez_compressed(dest,xy_mm=np.rint(positions*1000).astype(np.int32),
        node_ids=ids,edges=edges,poi_xy_mm=np.rint(pois[:,1:3]*1000).astype(np.int32),
        poi_category=pois[:,0].astype(np.int8),poi_id=pois[:,3].astype(np.int64),
        poi_type=pois[:,4].astype(np.int8),metadata=np.array(json.dumps(meta,sort_keys=True)))

def network_distances(positions,edges,weights,poi_positions,tree):
    """Min walking distance from every vertex to a destination, including destination connector."""
    snap_dist,snap_id=tree.query(poi_positions)
    valid=snap_dist<=SNAP
    seeds={}
    for i,d in zip(snap_id[valid],snap_dist[valid]): seeds[int(i)]=min(float(d),seeds.get(int(i),math.inf))
    n=len(positions)
    if not seeds:return np.full(n,np.inf), valid
    # Reverse the directed graph and attach a virtual source with the POI connector costs.
    rows=np.r_[edges[:,1],np.full(len(seeds),n)]
    cols=np.r_[edges[:,0],np.fromiter(seeds.keys(),dtype=int)]
    data=np.r_[weights,np.fromiter(seeds.values(),dtype=float)]
    g=csr_matrix((data,(rows,cols)),shape=(n+1,n+1))
    dist=dijkstra(g,directed=True,indices=n)[:n]
    return dist,valid
def number(x):
    return round(float(x),1) if np.isfinite(x) else None
def compute(network,out,figure):
    out.mkdir(parents=True,exist_ok=True)
    with np.load(network,allow_pickle=False) as d:
        positions=d['xy_mm'].astype(np.float64)/1000;edges=d['edges']
        weights=np.maximum(.001,np.linalg.norm(positions[edges[:,1]]-positions[edges[:,0]],axis=1))
        pois=np.c_[d['poi_category'],d['poi_xy_mm'].astype(np.float64)/1000,d['poi_id'],d['poi_type']]
        meta=json.loads(str(d['metadata']))
    tree=cKDTree(positions)
    # Row-major from north to south, cell centers only. Not a residential or population sample.
    xx,yy=np.meshgrid(np.arange(-X+GRID/2,X,GRID),np.arange(Y-GRID/2,-Y,-GRID))
    origins=np.c_[xx.ravel(),yy.ravel()]
    origin_snap,origin_ids=tree.query(origins)
    eligible=origin_snap<=SNAP
    route=[]; direct=[]; pinfo=[]; poimap=[]
    n=int(eligible.sum())
    if not n:raise ValueError('No valid origin grid centers')
    for idx,cat in enumerate(CATEGORIES):
        loc=pois[pois[:,0]==idx,1:3]
        nd,valid=network_distances(positions,edges,weights,loc,tree)
        good=loc[valid]
        if len(good)==0:raise ValueError(f'No eligible destinations: {cat}')
        rn=nd[origin_ids]+origin_snap
        sl=cKDTree(good).query(origins)[0]
        rn[~eligible]=np.inf;sl[~eligible]=np.inf
        gap=rn[eligible&np.isfinite(rn)]-sl[eligible&np.isfinite(rn)]
        assert gap.min()>=-1e-5, (cat,gap.min())
        route.append(rn);direct.append(sl)
        pinfo.append({'key':cat,'label':LABELS[cat],'raw':len(loc),'eligible':int(valid.sum()),'in_study':int(((abs(good[:,0])<=X)&(abs(good[:,1])<=Y)).sum())})
        poimap.extend([[idx,round(float(x),1),round(float(y),1)] for x,y in good if abs(x)<=X and abs(y)<=Y])
    route.append(np.max(np.array(route),axis=0));direct.append(np.max(np.array(direct),axis=0))
    route=np.array(route);direct=np.array(direct)
    threshold=1200
    stats={}
    for i,key in enumerate(CATEGORIES+['all']):
        r=route[i];s=direct[i]; finite=eligible&np.isfinite(r)
        close=eligible&(r<=threshold);straight=eligible&(s<=threshold)
        # Numerical exact threshold classification matches released distances: classify on rounded 0.1 m.
        close=eligible&(np.round(r,1)<=threshold);straight=eligible&(np.round(s,1)<=threshold)
        assert np.all(~close|straight)
        stats[key]={'network_within':int(close.sum()),'straight_within':int(straight.sum()),'reachable':int(finite.sum()),'network_pct':round(100*close.sum()/n,1),'straight_pct':round(100*straight.sum()/n,1),
                    'median_network_m':number(np.median(r[finite])) if finite.any() else None,'median_detour_m':number(np.median(r[finite]-s[finite])) if finite.any() else None}
    cells=[]
    for j,(x,y) in enumerate(origins):
        lon,lat=lonlat(x,y)
        cells.append([j+1,int(x*2)/2,int(y*2)/2,bool(eligible[j]),number(origin_snap[j]),round(float(lat),6),round(float(lon),6),
                      [number(v) for v in route[:,j]],[number(v) for v in direct[:,j]]])
    meta.update({'origin_grid_count':len(origins),'eligible_grid_count':n,'excluded_grid_count':int((~eligible).sum()),'default_speed_kmh':4.8,'default_threshold_min':15,'default_threshold_m':threshold,'origin_columns':len(xx[0]),'origin_rows':len(yy),'network_sha256':sha256(network),'destination_counts':pinfo,'statistics':stats})
    payload={'meta':meta,'cells':cells,'pois':poimap}
    (out/'data.json').write_text(json.dumps(payload,separators=(',',':'),allow_nan=False),encoding='utf-8')
    # Map backdrop, OSM connected road geometry (one graphic per reciprocal pair).
    u=edges[:,0];v=edges[:,1]
    near=(np.abs(positions[u,0])<=X+300)&(np.abs(positions[u,1])<=Y+300)&(np.abs(positions[v,0])<=X+300)&(np.abs(positions[v,1])<=Y+300)
    pairs=np.unique(np.sort(edges[near],axis=1),axis=0)
    segments=positions[pairs]
    fig,ax=plt.subplots(figsize=(8,7),dpi=140)
    fig.subplots_adjust(0,0,1,1);ax.set_xlim(-X,X);ax.set_ylim(-Y,Y);ax.axis('off');ax.set_aspect('equal')
    ax.add_collection(LineCollection(segments,colors='#8caaa2',linewidths=.40,alpha=.72))
    fig.patch.set_facecolor('#f0f4ef');ax.set_facecolor('#f0f4ef')
    fig.savefig(out/'basemap.jpg',dpi=140,facecolor='#f0f4ef',pil_kwargs={'quality':88});plt.close(fig)
    # Research thumbnail: actual network time in minutes to all 3 independent destinations.
    fig,axes=plt.subplots(1,2,figsize=(11.5,6.6),dpi=125,gridspec_kw={'width_ratios':[1.35,1]},facecolor='#f8fbf9')
    ax,bx=axes;fig.subplots_adjust(left=.055,right=.965,top=.81,bottom=.15,wspace=.31)
    ax.set_facecolor('#f0f4ef');ax.set_aspect('equal');ax.set_xlim(-X,X);ax.set_ylim(-Y,Y);ax.set_xticks([]);ax.set_yticks([])
    for sp in ax.spines.values():sp.set_color('#cedcd5')
    mins=route[-1].reshape(xx.shape)/80
    vals=np.where(eligible.reshape(xx.shape),np.minimum(mins,40),np.nan)
    cmap=ListedColormap(['#13836a','#67b98a','#e3c66a','#d88757','#92495b']);cmap.set_bad('#f0f4ef')
    ax.imshow(vals,extent=(-X,X,-Y,Y),cmap=cmap,norm=BoundaryNorm([0,5,10,15,20,41],5),origin='upper',alpha=.9)
    ax.add_collection(LineCollection(segments,colors='#35534a',linewidths=.26,alpha=.4))
    ax.text(-X+160,Y-360,'N ↑',fontsize=10,color='#254a42',weight='bold',bbox={'facecolor':'white','alpha':.88,'edgecolor':'none','pad':4})
    ax.plot([-X+180,-X+1180],[-Y+300,-Y+300],color='#172c26',linewidth=2);ax.text(-X+180,-Y+410,'1 km',fontsize=9,color='#172c26',bbox={'facecolor':'white','alpha':.8,'edgecolor':'none','pad':2})
    ax.set_title('Modelled walking time to all three',loc='left',fontsize=12,weight='bold',color='#173c32',pad=10)
    from matplotlib.patches import Patch
    ax.legend(handles=[Patch(color=c,label=t) for c,t in zip(cmap.colors,['≤5 min','5–10','10–15','15–20','>20 / unreachable'])],loc='upper center',bbox_to_anchor=(.5,-.025),ncol=3,fontsize=7.8,frameon=False)
    keys=CATEGORIES+['all']; labels=[LABELS[k] for k in keys]; y=np.arange(4); width=.32
    bx.barh(y-width/2,[stats[k]['straight_pct'] for k in keys],height=width,color='#98a9af',label='Straight-line')
    bx.barh(y+width/2,[stats[k]['network_pct'] for k in keys],height=width,color='#146e58',label='Walking network')
    bx.set_facecolor('#f8fbf9');bx.set_yticks(y,labels);bx.invert_yaxis();bx.set_xlim(0,109);bx.set_xlabel('% of eligible grid centers within 15 min')
    bx.set_title('Proximity is not accessibility',loc='left',fontsize=12,weight='bold',color='#173c32',pad=10)
    for k,j in zip(keys,y):
        bx.text(stats[k]['straight_pct']+1,j-width/2,f"{stats[k]['straight_pct']:.0f}%",va='center',fontsize=8,color='#41555e')
        bx.text(stats[k]['network_pct']+1,j+width/2,f"{stats[k]['network_pct']:.0f}%",va='center',fontsize=8,color='#146e58',weight='bold')
    bx.grid(axis='x',alpha=.18);bx.set_axisbelow(True);[s.set_visible(False) for s in bx.spines.values()];bx.legend(loc='lower center',bbox_to_anchor=(.5,-.23),ncol=2,frameon=False,fontsize=9)
    fig.text(.055,.939,'Münster Urban Accessibility Atlas',fontsize=24,weight='bold',color='#123f34')
    fig.text(.055,.885,f'Central 56 km² study area · {n:,} of {len(origins):,} sampled 250 m grid centers · 4.8 km/h',fontsize=11,color='#4c6a5e')
    fig.text(.055,.028,f"© OpenStreetMap contributors (ODbL) · BBBike extract {meta['osm_timestamp'][:10]} · openstreetmap.org/copyright · not population coverage",fontsize=8,color='#4e665f')
    figure.parent.mkdir(parents=True,exist_ok=True);fig.savefig(figure,dpi=125,facecolor=fig.get_facecolor(),pil_kwargs={'quality':90});plt.close(fig)
    return meta
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--pbf',type=Path);p.add_argument('--network',type=Path,default=Path('data/network.npz'));p.add_argument('--out',type=Path,default=Path('web'));p.add_argument('--figure',type=Path,default=Path('figures/munster-accessibility.jpg'));args=p.parse_args()
    if args.pbf:build_network(args.pbf,args.network)
    meta=compute(args.network,args.out,args.figure)
    print(json.dumps(meta,indent=2))
if __name__=='__main__':main()
