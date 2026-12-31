'use strict';
const $=id=>document.getElementById(id);
const fmt=x=>x==null?'—':Number(x).toFixed(3);
const signed=x=>x==null?'—':(x>0?'+':'')+fmt(x);
const num=x=>Number(x).toLocaleString('en-US');
const pc=x=>Math.round(x*100)+'%';
let data;
function path(values,x,y){let s='',active=false;values.forEach((v,i)=>{if(v==null){active=false;return;}s+=(active?' L ':' M ')+x(i)+' '+y(v);active=true;});return s;}
function band(lo,hi,x,y){let out='',start=0;while(start<lo.length){while(start<lo.length&&(lo[start]==null||hi[start]==null))start++;let end=start;while(end<lo.length&&lo[end]!=null&&hi[end]!=null)end++;if(end>start){const ix=Array.from({length:end-start},(_,i)=>start+i);out+='M '+ix.map(i=>x(i)+' '+y(hi[i])).join(' L ')+' L '+ix.reverse().map(i=>x(i)+' '+y(lo[i])).join(' L ')+' Z ';}start=end+1;}return out;}
function graph(a,b,week){
  const L=57,R=735,T=18,B=296,W=R-L,H=B-T,x=i=>L+i*W/30;
  const vals=[...a.q25,...a.q75,...b.median].filter(v=>v!=null);
  const min=Math.min(0,Math.floor(Math.min(...vals)*5)/5),max=Math.max(.8,Math.ceil(Math.max(...vals)*5)/5);
  const y=v=>B-(v-min)/(max-min)*H;
  let html='<title id="chart-title">Median NDVI profiles across 31 source weeks</title><rect class="svg-early" x="'+L+'" y="'+T+'" width="'+(x(6.5)-L)+'" height="'+H+'"/>';
  for(let n=0;n<=5;n++){let v=min+(max-min)*n/5;html+='<line class="svg-grid" x1="'+L+'" x2="'+R+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="svg-text" x="'+(L-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v.toFixed(2)+'</text>';}
  [5,10,15,20,25,30,35].forEach(w=>{html+='<text class="svg-text" x="'+x(w-5)+'" y="'+(B+19)+'" text-anchor="middle">'+w+'</text>';});
  html+='<text class="svg-axis" x="'+((L+R)/2)+'" y="336" text-anchor="middle">Source week index</text><text class="svg-axis" transform="translate(15 '+((T+B)/2)+') rotate(-90)" text-anchor="middle">NDVI</text>';
  html+='<path class="svg-range" d="'+band(a.q25,a.q75,x,y)+'"/><path class="svg-base" d="'+path(b.median,x,y)+'"/><path class="svg-median" d="'+path(a.median,x,y)+'"/>';
  const i=week-5;html+='<line class="svg-inspect" x1="'+x(i)+'" x2="'+x(i)+'" y1="'+T+'" y2="'+B+'"/>';
  [[a,'#17694f'],[b,'#ab6e2b']].forEach(([g,c])=>{if(g.median[i]!=null)html+='<circle cx="'+x(i)+'" cy="'+y(g.median[i])+'" r="4.5" fill="'+c+'" stroke="white" stroke-width="1.8"/>';});
  $('chart').innerHTML=html;
}
function coverage(a,b){
  const L=52,R=735,T=16,B=166,W=R-L,H=B-T,x=i=>L+i*W/30,y=v=>B-v*H;
  let h='<title id="coverage-title">Non-missing NDVI coverage per source week</title><rect class="svg-early" x="'+L+'" y="'+T+'" width="'+(x(6.5)-L)+'" height="'+H+'"/>';
  [0,.5,1].forEach(v=>h+='<line class="svg-grid" x1="'+L+'" x2="'+R+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="svg-text" x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+pc(v)+'</text>');
  [5,10,15,20,25,30,35].forEach(w=>h+='<text class="svg-text" x="'+x(w-5)+'" y="'+(B+18)+'" text-anchor="middle">'+w+'</text>');
  h+='<path class="svg-base" d="'+path(b.coverage.map(n=>n/b.blocks),x,y)+'"/><path class="svg-cov" d="'+path(a.coverage.map(n=>n/a.blocks),x,y)+'"/><text class="svg-axis" x="'+((L+R)/2)+'" y="208" text-anchor="middle">Source week index</text>';
  $('coverage').innerHTML=h;
}
function selectYears(changed){
  let y=+$('year').value,b=+$('base').value;
  if(y===b){const replacement=data.years.find(v=>v!==y);$(changed==='base'?'year':'base').value=replacement;}
}
function current(){const code=$('crop').value,y=+$('year').value,b=+$('base').value;return {code,y,b,a:data.groups[code][y],base:data.groups[code][b],paired:data.pairs[code][`${b}-${y}`]};}
function inspect(){const {a,base,y,b}=current(),week=+$('week').value,i=week-5;graph(a,base,week);$('week-label').textContent=week;$('week-details').textContent=`${y}: ${fmt(a.median[i])} (n=${num(a.coverage[i])}) · ${b}: ${fmt(base.median[i])} (n=${num(base.coverage[i])})`;}
function render(){
  const {code,y,b,a,base,paired:p}=current(),delta=a.seasonalMean-base.seasonalMean;
  $('mean').textContent=fmt(a.seasonalMean);$('mean-detail').textContent=`${num(a.completeBlocks)} complete block units · weeks 12–35`;
  $('delta').textContent=signed(delta);$('peak').textContent=fmt(a.peak);$('peak-detail').textContent=`Week ${a.peakWeek} · baseline week ${base.peakWeek}`;
  $('paired').textContent=signed(p.mean);$('paired-detail').textContent=`${num(p.n)} matching block IDs`;
  $('legend-year').textContent=y;$('legend-base').textContent=b;
  inspect();coverage(a,base);
  $('quality-summary').textContent=`Week 5 coverage: ${pc(a.coverage[0]/a.blocks)} in ${y}, ${pc(base.coverage[0]/base.blocks)} in ${b}. Complete comparison units: ${num(a.completeBlocks)}/${num(a.blocks)} and ${num(base.completeBlocks)}/${num(base.blocks)}.`;
  const pi=$('paired-insight');
  if(!p.n){pi.innerHTML='<div class="insight">No eligible repeated blocks exist for this pair of crop and years. The sample comparison is still available.</div>';}
  else {
    const contrast=Math.sign(delta)!==Math.sign(p.mean);
    pi.innerHTML=`<div class="paired-value">${signed(p.mean)} NDVI</div><p>Mean change across ${num(p.n)} repeated blocks · median ${signed(p.median)} · middle 50% ${signed(p.q25)} to ${signed(p.q75)}</p><div class="paired-row"><span>Negative change</span><div class="bar" aria-hidden="true"><span style="width:${p.negative/p.n*100}%"></span></div><strong>${pc(p.negative/p.n)}</strong></div><div class="insight">${contrast?'The annual-sample change and paired-block change have different signs. The sampled locations and composition matter.':'The annual-sample and repeated-block changes point in the same direction. They remain descriptive, not causal.'}${p.n<30?' This is a small matched subset; interpret cautiously.':''}</div>`;
  }
  $('year-table').innerHTML=data.years.map(yr=>{let g=data.groups[code][yr];return `<tr class="${yr===y?'year-selected':''}"><td>${yr}</td><td>${num(g.rows)}</td><td>${num(g.blocks)}</td><td>${num(g.completeBlocks)}</td><td>${fmt(g.seasonalMean)}</td><td>${g.peakWeek}</td></tr>`;}).join('');
  $('weekly-table').innerHTML=data.weeks.map((w,i)=>`<tr><td>${w}</td><td>${fmt(a.median[i])}</td><td>${num(a.coverage[i])}</td><td>${fmt(base.median[i])}</td><td>${num(base.coverage[i])}</td></tr>`).join('');
}
function exportCsv(){
  const {code,y,b,a,base}=current();const rows=[['crop_code','source_week','comparison_year','comparison_median','comparison_q25','comparison_q75','comparison_available_blocks','baseline_year','baseline_median','baseline_q25','baseline_q75','baseline_available_blocks','in_common_season']];
  data.weeks.forEach((w,i)=>rows.push([code,w,y,a.median[i],a.q25[i],a.q75[i],a.coverage[i],b,base.median[i],base.q25[i],base.q75[i],base.coverage[i],w>=12]));
  const url=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\n')+'\n'],{type:'text/csv;charset=utf-8'}));let link=document.createElement('a');link.href=url;link.download=`agrowatch-crop-${code}-${y}-vs-${b}.csv`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
fetch('data.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}).then(d=>{
  data=d;$('dataset-stats').textContent=`${num(d.rows)} published field records · ${num(d.blockCropYearCount)} block-year-crop units · ${Object.keys(d.crops).length} crop groups`;
  Object.entries(d.crops).forEach(([c,n])=>$('crop').add(new Option(`${n} (code ${c})`,c)));
  d.years.forEach(y=>{ $('year').add(new Option(y,y));$('base').add(new Option(y,y));});
  $('crop').value='2';$('year').value='2023';$('base').value='2020';
  $('crop').addEventListener('change',render);['year','base'].forEach(id=>$(id).addEventListener('change',()=>{selectYears(id);render();}));$('week').addEventListener('input',inspect);$('export').addEventListener('click',exportCsv);
  $('dashboard').hidden=false;render();
}).catch(e=>{ $('error').hidden=false;$('error').textContent='Unable to load the processed dataset. Serve this folder via HTTP and check data.json is present. '+e.message;});
