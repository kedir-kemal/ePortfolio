'use strict';
const byId=id=>document.getElementById(id);
const $=byId, fmt=n=>n.toLocaleString('en-US'), labels=['Food shops','Pharmacies','Bus stops','All three services'];
const palette=['#18836b','#69b991','#eac86d','#d78c59','#98566b'], gapPalette=['#167c62','#e8bb64','#b9c9c4'];
let dataset, base, selected=1, zoom=1, panX=0,panY=0,drag=null;
const canvas=$('map'), ctx=canvas.getContext('2d');
const W=canvas.width,H=canvas.height;
const settings=()=>({category:+$('category').value,mode:$('mode').value,speed:+$('speed').value,budget:+$('budget').value});
const mins=(distance,speed)=>distance===null?null:distance/(speed*1000/60);
const within=(distance,s)=>distance!==null&&distance<=s.budget*s.speed*1000/60+1e-8;
const pct=(n,total)=>100*n/total;
const pctText=n=>n.toFixed(1)+'%';
const mText=(m,speed)=>m===null?'Unreachable':(m/(speed*1000/60)).toFixed(1)+' min';
function metrics(category,s){
  const valid=dataset.cells.filter(c=>c[3]);
  const n=valid.filter(c=>within(c[7][category],s)).length,st=valid.filter(c=>within(c[8][category],s)).length;
  return {total:valid.length,n,st,np:pct(n,valid.length),sp:pct(st,valid.length)};
}
function stats(s){
  const f=metrics(s.category,s);
  $('budgetVal').textContent=s.budget+' min';
  $('netPct').textContent=pctText(f.np);$('straightPct').textContent=pctText(f.sp);$('gapPct').textContent=(f.sp-f.np).toFixed(1)+' pp';
  $('netCount').textContent=fmt(f.n)+' of '+fmt(f.total)+' eligible centers';
  $('straightCount').textContent=fmt(f.st)+' of '+fmt(f.total)+' eligible centers';
  $('gapCount').textContent=fmt(f.st-f.n)+' centers appear close only in a straight line';
  $('comparisonSub').textContent=s.budget+'-minute coverage · '+s.speed+' km/h';
  $('comparison').replaceChildren(...labels.map((label,i)=>{
    const v=metrics(i,s),row=document.createElement('div');row.className='barRow';
    const title=document.createElement('div');title.className='barLabel';
    const name=document.createElement('span');name.textContent=label;const small=document.createElement('small');small.textContent=pctText(v.sp)+' / '+pctText(v.np);title.append(name,small);row.append(title);
    for(const [which,value] of [['straight',v.sp],['network',v.np]]){const track=document.createElement('div');track.className='barTrack';track.setAttribute('role','img');track.setAttribute('aria-label',label+' '+which+' '+pctText(value));const bar=document.createElement('div');bar.className='barFill '+which;bar.style.width=value+'%';track.append(bar);row.append(track);}
    return row;
  }));
  $('mapTitle').textContent=({'network':'Walking network','straight':'Straight-line','gap':'Access gap'})[s.mode]+' · '+labels[s.category];
  $('mapSub').textContent=s.mode==='gap'?s.budget+'-minute classification at '+s.speed+' km/h':'Modelled minutes at '+s.speed+' km/h';
  $('interpretationGap').textContent='For '+labels[s.category].toLowerCase()+', straight-line coverage is '+pctText(f.sp)+' and mapped network coverage is '+pctText(f.np)+' at the selected '+s.budget+'-minute threshold. The difference is '+(f.sp-f.np).toFixed(1)+' percentage points.';
  const legends=s.mode==='gap'?[[gapPalette[0],'Both within budget'],[gapPalette[1],'Straight-line only'],[gapPalette[2],'Outside budget']]:[[palette[0],'≤ '+(s.budget/3).toFixed(1)+' min'],[palette[1],(s.budget/3).toFixed(1)+'–'+(s.budget*2/3).toFixed(1)],[palette[2],(s.budget*2/3).toFixed(1)+'–'+s.budget],[palette[3],'> '+s.budget+' min'],[palette[4],'Unreachable']];
  legends.push(['#edf3ed','Excluded']);
  $('poiLegend').replaceChildren(...($('showPois').checked?labels.slice(0,3).map((text,i)=>{
    if(s.category!==3&&s.category!==i)return null;
    const el=document.createElement('span'),dot=document.createElement('i');dot.style.background=['#084b3a','#7f234b','#223b7c'][i];el.append(dot,document.createTextNode(text));return el;
  }).filter(Boolean):[]));
  $('legend').replaceChildren(...legends.map(([color,text])=>{const el=document.createElement('span');const i=document.createElement('i');i.style.background=color;el.append(i,document.createTextNode(text));return el;}));
}
function coord(x,y){const half=dataset.meta.study_half_extent_m;return [(x+half[0])/(half[0]*2)*W,(half[1]-y)/(half[1]*2)*H];}
function clampPan(){canvas.style.touchAction=zoom>1?'none':'pan-y';panX=Math.min(0,Math.max(W-W*zoom,panX));panY=Math.min(0,Math.max(H-H*zoom,panY));}
function color(c,s){
  if(!c[3])return null;
  if(s.mode==='gap'){
    if(within(c[7][s.category],s))return gapPalette[0];
    if(within(c[8][s.category],s))return gapPalette[1];return gapPalette[2];
  }
  const time=mins(c[s.mode==='network'?7:8][s.category],s.speed);
  if(time===null)return palette[4];if(time<=s.budget/3)return palette[0];if(time<=2*s.budget/3)return palette[1];if(time<=s.budget)return palette[2];return palette[3];
}
function draw(){
  if(!dataset||!base)return;
  const s=settings(), cellPx=W/dataset.meta.origin_columns,cellPy=H/dataset.meta.origin_rows;
  ctx.resetTransform();ctx.fillStyle='#edf3ed';ctx.fillRect(0,0,W,H);ctx.setTransform(zoom,0,0,zoom,panX,panY);ctx.drawImage(base,0,0,W,H);
  for(const c of dataset.cells){const fill=color(c,s);if(!fill)continue;const [px,py]=coord(c[1],c[2]);ctx.fillStyle=fill;ctx.globalAlpha=.72;ctx.fillRect(px-cellPx/2+.5,py-cellPy/2+.5,cellPx-1,cellPy-1);}
  ctx.globalAlpha=1;
  if($('showPois').checked){for(const p of dataset.pois){if(s.category!==3&&p[0]!==s.category)continue;const [x,y]=coord(p[1],p[2]);ctx.beginPath();ctx.arc(x,y,2.4/Math.sqrt(zoom),0,2*Math.PI);ctx.fillStyle=['#084b3a','#7f234b','#223b7c'][p[0]];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=.6/zoom;ctx.stroke();}}
  const c=dataset.cells[selected-1];if(c){const [px,py]=coord(c[1],c[2]);ctx.strokeStyle='#172e29';ctx.lineWidth=3/zoom;ctx.strokeRect(px-cellPx/2+1,py-cellPy/2+1,cellPx-2,cellPy-2);ctx.strokeStyle='#fff';ctx.lineWidth=1.2/zoom;ctx.strokeRect(px-cellPx/2+3/zoom,py-cellPy/2+3/zoom,cellPx-6/zoom,cellPy-6/zoom);}
  ctx.resetTransform();
  const scaleM=zoom<1.6?1000:zoom<3?500:250;const px=scaleM/(dataset.meta.study_half_extent_m[0]*2)*canvas.clientWidth*zoom;
  $('scale').style.width=px+'px';$('scale').textContent=scaleM>=1000?'1 km':scaleM+' m';
}
function details(s){
  const c=dataset.cells[selected-1];if(!c)return;
  $('cellId').value=c[0];$('cellBadge').textContent=c[3]?'Eligible':'Excluded';$('cellCoord').textContent=c[5].toFixed(5)+'° N, '+c[6].toFixed(5)+'° E · snap '+c[4].toFixed(0)+' m';
  $('cellDetails').replaceChildren();
  if(!c[3]){$('cellNote').textContent='This center is more than 100 m from an included graph node. It is excluded from coverage calculations.';return;}
  const table=document.createElement('table');table.className='cellTable';
  const head=document.createElement('thead'), hr=document.createElement('tr');
  for(const t of ['Destination','Network','Straight']){const th=document.createElement('th');th.scope='col';th.textContent=t;hr.append(th);}head.append(hr);table.append(head);
  const body=document.createElement('tbody');
  for(let i=0;i<4;i++){const tr=document.createElement('tr');for(const v of [labels[i],mText(c[7][i],s.speed),mText(c[8][i],s.speed)]){const td=document.createElement('td');td.textContent=v;tr.append(td);}body.append(tr);}table.append(body);$('cellDetails').append(table);
  $('cellNote').textContent=within(c[7][s.category],s)?'Selected service criterion is within your walking-time budget.':'Selected service criterion is outside your walking-time budget or no route was found.';
}
function refresh(){if(!dataset)return;const s=settings();stats(s);details(s);draw();}
function locate(id,center=false){if(!dataset||id<1||id>dataset.cells.length||!Number.isInteger(id))return;selected=id;if(center&&zoom>1){const c=dataset.cells[id-1],p=coord(c[1],c[2]);panX=W/2-p[0]*zoom;panY=H/2-p[1]*zoom;clampPan();}details(settings());draw();}
function changeZoom(factor){const old=zoom;zoom=Math.max(1,Math.min(5,zoom*factor));panX=W/2-(W/2-panX)/old*zoom;panY=H/2-(H/2-panY)/old*zoom;clampPan();draw();}
function eventPoint(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
canvas.addEventListener('pointerdown',e=>{if(!dataset)return;const [x,y]=eventPoint(e);drag={x,y,oldX:panX,oldY:panY,moved:false};if(zoom>1)canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag||zoom===1)return;const [x,y]=eventPoint(e);if(Math.hypot(x-drag.x,y-drag.y)>5){drag.moved=true;panX=drag.oldX+x-drag.x;panY=drag.oldY+y-drag.y;clampPan();draw();}});
canvas.addEventListener('pointerup',e=>{if(!drag||!dataset)return;const [x,y]=eventPoint(e);if(!drag.moved){const col=Math.floor((x-panX)/zoom/W*dataset.meta.origin_columns),row=Math.floor((y-panY)/zoom/H*dataset.meta.origin_rows);if(col>=0&&col<dataset.meta.origin_columns&&row>=0&&row<dataset.meta.origin_rows)locate(row*dataset.meta.origin_columns+col+1);}drag=null;});
canvas.addEventListener('pointercancel',()=>drag=null);
canvas.addEventListener('keydown',e=>{if(!dataset)return;const col=dataset.meta.origin_columns;const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-col,ArrowDown:col}[e.key];if(delta){e.preventDefault();locate(Math.max(1,Math.min(dataset.cells.length,selected+delta)),true);}});
$('zoomIn').onclick=()=>changeZoom(1.4);$('zoomOut').onclick=()=>changeZoom(1/1.4);$('resetMap').onclick=()=>{zoom=1;panX=panY=0;clampPan();draw();};
$('cellForm').onsubmit=e=>{e.preventDefault();locate(+$('cellId').value,true);};
['category','mode','speed','budget','showPois'].forEach(id=>$(id).addEventListener('input',refresh));
window.addEventListener('resize',draw);
$('export').onclick=()=>{
  if(!dataset)return;const s=settings(),keys=['food','pharmacy','bus','all'];const header=['cell_id','lat','lon','eligible','origin_snap_m','walking_speed_kmh','time_budget_min',...keys.flatMap(k=>[k+'_network_m',k+'_straight_m',k+'_network_within_budget',k+'_straight_within_budget'])];
  const rows=dataset.cells.map(c=>[c[0],c[5],c[6],c[3],c[4],s.speed,s.budget,...keys.flatMap((k,i)=>[c[7][i]??'',c[8][i]??'',c[3]?within(c[7][i],s):'',c[3]?within(c[8][i],s):''])]);
  const url=URL.createObjectURL(new Blob([[header,...rows].map(r=>r.join(',')).join('\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='munster-accessibility-grid.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
async function init(){
  try{
    const resp=await fetch('data.json');if(!resp.ok)throw Error('HTTP '+resp.status);dataset=await resp.json();if(!dataset.cells?.length||!dataset.meta)throw Error('Incomplete analysis data');
    base=new Image();base.src='basemap.jpg';await base.decode();
    const m=dataset.meta;
    $('snapDate').textContent=m.osm_timestamp.slice(0,10);$('sampleText').textContent=fmt(m.eligible_grid_count)+' of '+fmt(m.origin_grid_count)+' grid centers meet the 100 m snapping rule. Each eligible center counts equally; this is not resident coverage.';
    $('dataStats').textContent=fmt(m.graph_nodes)+' graph nodes · '+fmt(m.directed_edges)+' directed edges in buffered area. Eligible destination objects: '+m.destination_counts.map(p=>fmt(p.eligible)+' '+p.label.toLowerCase()).join(', ')+'.';
    $('cellId').max=m.origin_grid_count;
    const valid=dataset.cells.filter(c=>c[3]);selected=valid.reduce((best,c)=>Math.hypot(c[1],c[2])<Math.hypot(best[1],best[2])?c:best,valid[0])[0];
    $('export').disabled=false;refresh();
  }catch(err){console.error(err);$('error').hidden=false;$('error').textContent='The analysis data could not be loaded. Open the dashboard through GitHub Pages or a local web server, and ensure the data files are present.';}
}
init();
