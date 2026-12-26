import { ELEMENTS, byId, CATEGORIES } from './elements/registry.js';
import { shade, foliage, woodSlats, f, ink, hatch, wash, woodGrain, tree, hedge, dapple, INK } from './depth/engine.js';

const PRESET = [
  // Proof preset recomposed narrow G+2 in reference language (all 15, not a copy)
  ['pergola-raft',16.13,2.1,11.61,1.7,72,'#a9744f','#4a4a4e'],
  ['parapet-cap-light-slot',10.71,4.6,9.03,2.2,6,'#f6f0e2','#e8c48a'],
  ['ribbon-window-deep-mullions',11.06,7.1,7.40,1.9,12,'#3c3c40','#c3d5da'],
  ['corner-wrap-window',23.10,5.6,5.50,5.2,14,'#3c3c40','#c3d5da'],
  ['tray-balcony',10.71,9.6,17.72,6.4,48,'#f6f1e6','#a9744f'],
  ['planter-lip-cascading-green',10.71,16.05,17.72,1.7,15,'#f2ecdd','#6f9163'],
  ['portal-recess-bay',11.06,18.0,7.57,5.2,30,'#f7f2e7','#a9744f'],
  ['stepped-reveal-window',19.05,17.9,3.10,3.6,18,'#f5efe2','#8a5f3d'],
  ['deep-fin-screen',22.92,18.0,5.33,5.2,10,'#8a7a63','#b9cdd2'],
  ['glass-fin-railing',11.23,21.9,7.22,1.9,8,'#3c3c40','#c9d9dc'],
  ['floating-slab-brow',9.34,23.7,21.33,1.15,36,'#4a4a4e','#a9744f'],
  ['pivot-entry-portal',10.88,25.1,4.47,4.9,24,'#a9744f','#4a4a4e'],
  ['screened-loggia',15.87,25.1,5.33,4.9,42,'#a97a56','#f6f0e2'],
  ['folded-plate-cladding',21.63,25.1,3.10,4.9,7,'#e3dccb','#a8b0b2'],
  ['shadow-gap-stone-field',25.16,25.1,3.27,4.9,4,'#d3c3a5','#8a7a63'],
];
const MATERIALS = [
  ['Teak','#8a5a33'],['Walnut','#5a3a24'],['Stone','#c9b393'],['Brick','#a85f36'],
  ['Concrete','#b9bcc0'],['Charcoal ACP','#3a3f46'],['Ivory','#f2ead9'],['Terracotta','#b56545'],
  ['Glass tint','#9fc6d8'],['Sage','#8aa382'],['Pink pop','#ff2e88'],['Black','#17171c'],
];
let uid = 0;
const mk = a => ({uid:++uid,type:a[0],x:a[1],y:a[2],w:a[3],h:a[4],depth:a[5],c1:a[6],c2:a[7],
  label:'',rot:0,flipX:1,flipY:1,opacity:1,locked:false,hidden:false});
const defaultProject = () => ({name:'Proof Preset — 21 ft G+2 Sketch Residence',client:'',plot:21,facing:'South',
  floors:2,floorH:10.5,parapet:2.5,plinth:1.5,wall:'#f7f3ea',accent:'#4a4a4e'});
let S = {items:PRESET.map(mk), project:defaultProject(),
  view:{zoom:1,panX:0,panY:0,grid:false,snap:true,dims:false,labels:false,bg:'sketch',mode:'sketch',
        sun:14.5,shadow:70,depthScale:100,measure:false},
  favs:[], customPresets:[], snapshots:[], refImg:'', refOp:0, boqRate:1800};
let selected = new Set(), measurePts = [], history = [], future = [], restoring = false;

try { const s = JSON.parse(localStorage.getItem('popfacade-v03') || 'null');
  if (s && Array.isArray(s.items)) { S = {...S,...s, view:{...S.view,...s.view}, project:{...S.project,...s.project}}; }
  else { const old = JSON.parse(localStorage.getItem('popfacade-v02') || 'null');
    if (old) { S.favs=old.favs||[]; S.customPresets=old.customPresets||[]; S.snapshots=old.snapshots||[];
      S.boqRate=old.boqRate||1800; } }
} catch(e) {}
uid = Math.max(0, ...S.items.map(i=>i.uid||0));
const $ = id => document.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const snapV = v => S.view.snap ? Math.round(v*4)/4 : Math.round(v*100)/100;
const selItem = () => S.items[[...selected][0]];
function status(msg){ $('statusLine').textContent = msg; }
function pushHistory(){ if(restoring) return;
  history.push(JSON.stringify({items:S.items,project:S.project})); if(history.length>80) history.shift(); future=[]; syncUndo(); }
function syncUndo(){ $('undoBtn').disabled=!history.length; $('redoBtn').disabled=!future.length; }
function restore(json){ restoring=true; const d=JSON.parse(json); S.items=d.items; S.project=d.project;
  selected.clear(); uid=Math.max(uid,...S.items.map(i=>i.uid||0)); syncProjectInputs(); render(); restoring=false; syncUndo(); }
function undo(){ if(!history.length) return; future.push(JSON.stringify({items:S.items,project:S.project})); restore(history.pop()); }
function redo(){ if(!future.length) return; history.push(JSON.stringify({items:S.items,project:S.project})); restore(future.pop()); }
let saveTimer=null;
function autosave(){ $('saveState').textContent='Saving…'; clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>{ try{ localStorage.setItem('popfacade-v03',JSON.stringify(S));
    $('saveState').textContent='Autosaved ✓'; }catch(e){ $('saveState').textContent='Autosave failed — storage full'; } },250); }

function building(){ const p=S.project, bw=Math.min(33,Math.max(14,p.plot*0.933)), bx=20-bw/2;
  const total=(p.floors+1)*p.floorH+p.parapet+p.plinth, top=Math.max(1.2,30-total*0.85); return {bw,bx,total,top}; }
function host(){
  const p=S.project, v=S.view, {bw,bx,total,top}=building();
  const sketch = v.mode==='sketch' || v.bg==='sketch';
  const bgs={day:['#bfe3f5','#eaf6fb','#fff6e8'],sunset:['#ffd9a8','#ffb9d6','#fff1d6'],
             white:['#ffffff','#ffffff','#f7f7f7'],blueprint:['#123a6d','#16457f','#0d2c54'],
             sketch:['#fdfcf7','#fdfcf7','#f8f4ea']};
  const bg=bgs[v.bg]||bgs.sketch, sunX=4+(v.sun-8)/10*32, sunY=3.4+Math.abs(v.sun-13)*0.28;
  let s=`<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".55" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></linearGradient>
    <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(p.wall,0.06)}"/><stop offset=".78" stop-color="${p.wall}"/><stop offset="1" stop-color="${shade(p.wall,-0.16)}"/></linearGradient>
    <linearGradient id="sunshade" x1="${v.sun<13?1:0}" y1="0" x2="${v.sun<13?0:1}" y2="0">
      <stop offset="0" stop-color="#55555e" stop-opacity="${v.shadow/100*0.16}"/><stop offset=".55" stop-color="#55555e" stop-opacity="0"/></linearGradient>
    <filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0.07"/></filter>
  </defs>
  <rect x="0" y="0" width="40" height="34" fill="url(#sky)"/>`;
  if(sketch){
    // pale sky wash blob + warm beige wash behind trees (reference)
    s+=`<path d="M3,3.2 Q6,0.7 13,1.1 Q22,0.2 29,1.4 Q37,1.8 37.6,6 Q38.4,11 35.5,13.4 Q30,15.4 22,14.6 Q12,15.8 6.5,13.6 Q1.8,11.5 2.2,7 Q2.4,4.6 3,3.2 Z" fill="#b9d4da" opacity="0.78"/>
    <path d="M0.4,15 Q4,12.4 8,14.4 Q10,18 7.5,22 Q4,25 0.6,23.4 Z" fill="#e9d9c2" opacity="0.55"/>
    <path d="M39.6,14.6 Q36,12.2 32.4,14.2 Q30.4,18 32.8,22.2 Q36.4,25.2 39.5,23.2 Z" fill="#e9d9c2" opacity="0.55"/>`;
  } else if(v.bg!=='white'&&v.bg!=='blueprint'){
    s+=`<circle cx="${f(sunX)}" cy="${f(sunY)}" r="1.5" fill="#fff3c4" opacity=".92"/>`;
  }
  // flanking watercolour trees
  s+=tree(3.6,26.5,13.5,5,5.6)+tree(36.6,26.8,12.5,9,5.2)+tree(6.4,27.5,9,13,3.8)+tree(33.8,27.6,8.4,19,3.6);
  // host building: cream wash, ink outline, hatched right return
  s+=`<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(30-top)}" fill="url(#wallg)"/>`;
  s+=wash(bx,top,bw,30-top,p.wall,'hostwall',0.5);
  s+=`<rect x="${f(bx+bw-0.7)}" y="${f(top)}" width=".7" height="${f(30-top)}" fill="${shade(p.wall,-0.22)}" opacity="0.8"/>`;
  s+=hatch(bx+bw-0.7,top,0.7,30-top,'hostret',0.35,0.16);
  for(let i=1;i<=p.floors;i++){ const y=30-i*(30-top)/(p.floors+1);
    s+=`<rect x="${f(bx)}" y="${f(y)}" width="${f(bw)}" height=".34" fill="${shade(p.wall,-0.08)}"/>
        <line x1="${f(bx-0.1)}" y1="${f(y)}" x2="${f(bx+bw+0.1)}" y2="${f(y)}" stroke="${INK}" stroke-width="0.05"/>
        <rect x="${f(bx)}" y="${f(y+.34)}" width="${f(bw)}" height="${f(.45*v.shadow/70)}" fill="#55555e" opacity="${0.10*v.shadow/70}"/>`; }
  s+=`<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(30-top)}" fill="url(#sunshade)"/>`;
  s+=ink(bx,top,bw,30-top,0.06);
  s+=dapple(bx+bw*0.55,top+2,bw*0.45,30-top-3,23);
  // compound: cream pillars, slatted gate, garage panel with dapple (reference ground floor)
  s+=`<rect x="${f(bx-1.7)}" y="25.6" width="1.1" height="4.4" fill="#f4efe3"/>${ink(bx-1.7,25.6,1.1,4.4,0.05)}
      <rect x="${f(bx+bw+0.6)}" y="25.6" width="1.1" height="4.4" fill="#f4efe3"/>${ink(bx+bw+0.6,25.6,1.1,4.4,0.05)}`;
  s+=woodSlats(bx-0.5,26.1,3.2,3.9,'#5c5c60','gate',0.3);
  s+=wash(bx+bw-5.6,25.9,5.2,4.1,'#ddd8cc','garage',0.9);
  s+=dapple(bx+bw-5.6,25.9,5.2,4.1,31)+ink(bx+bw-5.6,25.9,5.2,4.1,0.05);
  s+=`<line x1="${f(bx+bw-3)}" y1="25.9" x2="${f(bx+bw-3)}" y2="30" stroke="${INK}" stroke-width="0.04" opacity="0.6"/>`;
  // paper ground, paving lines, hedges
  s+=`<rect x="0" y="30" width="40" height="4" fill="#fbf9f2"/>
      <line x1="0" y1="30" x2="40" y2="30" stroke="${INK}" stroke-width="0.05"/>
      <polygon points="6,30 34,30 37.5,34 2.5,34" fill="#f3efe4"/>`;
  for(let i=0;i<9;i++){const gx=8+i*3;
    s+=`<line x1="${f(gx)}" y1="30.15" x2="${f(gx+(gx-20)*0.12)}" y2="33.8" stroke="#c9c2b2" stroke-width="0.04"/>`;}
  s+=hedge(0.5,26.9,5.4,2.6,41)+hedge(34.2,26.9,5.3,2.6,43);
  s+=foliage(4.2,28.9,3.4,1.1,'#6f9163',31)+foliage(33.4,28.9,3.2,1.1,'#6f9163',51);
  if(sketch){
    // thin construction grid across sheet (reference)
    s+='<g stroke="#8f979c" stroke-width="0.028" opacity="0.42">';
    [bx,bx+bw/3,bx+2*bw/3,bx+bw].forEach(x=>{s+=`<line x1="${f(x)}" y1="0.4" x2="${f(x)}" y2="33.4"/>`;});
    for(let i=0;i<=p.floors+1;i++){const y=top+i*(30-top)/(p.floors+1);
      s+=`<line x1="0.6" y1="${f(y)}" x2="39.4" y2="${f(y)}"/>`;}
    s+=`<line x1="${f(bx)}" y1="${f(top)}" x2="${f(bx+4.5)}" y2="${f(top-1.6)}"/>
        <line x1="${f(bx+bw)}" y1="${f(top)}" x2="${f(bx+bw-4.5)}" y2="${f(top-1.6)}"/></g>`;
  }
  if(S.refImg && S.refOp>0) s+=`<image href="${S.refImg}" x="2" y="1" width="36" height="32" opacity="${S.refOp/100}" preserveAspectRatio="xMidYMid meet"/>`;
  if(v.grid){ s+='<g stroke="#ff2e88" stroke-width=".025" opacity=".35">';
    for(let x=0;x<=40;x+=2) s+=`<line x1="${x}" y1="0" x2="${x}" y2="34"/>`;
    for(let y=0;y<=34;y+=2) s+=`<line x1="0" y1="${y}" x2="40" y2="${y}"/>`; s+='</g>'; }
  if(v.dims){ const ftIn=n=>`${Math.floor(n)}'-${Math.round((n%1)*12)}"`;
    s+=`<g stroke="#ff2e88" stroke-width=".045" fill="#c4005f" font-size=".72" font-family="Inter,sans-serif" font-weight="700">
    <line x1="${f(bx)}" y1="32.6" x2="${f(bx+bw)}" y2="32.6"/><line x1="${f(bx)}" y1="32.2" x2="${f(bx)}" y2="33"/><line x1="${f(bx+bw)}" y1="32.2" x2="${f(bx+bw)}" y2="33"/>
    <text x="${f(20-1.4)}" y="32.2" stroke="none">${p.plot}'-0" PLOT · ${esc(p.facing.toUpperCase())} FACING</text>
    <line x1="${f(bx-1.4)}" y1="${f(top)}" x2="${f(bx-1.4)}" y2="30"/>
    <text x="${f(bx-2.2)}" y="17.6" stroke="none" transform="rotate(-90 ${f(bx-1.9)} 17.6)">G${p.floors?'+'+p.floors:''} · ${ftIn(total)}</text>
    <text x="${f(bx)}" y="1.7" stroke="none" font-size=".85">FRONT ELEVATION — ${esc(p.name.toUpperCase())}</text></g>`; }
  if(measurePts.length){ s+='<g stroke="#c4005f" fill="#c4005f" stroke-width=".07" font-size=".75" font-weight="800" font-family="Inter,sans-serif">';
    measurePts.forEach(pt=>s+=`<circle cx="${pt.x}" cy="${pt.y}" r=".22"/>`);
    if(measurePts.length===2){ const [a,b]=measurePts, d=Math.hypot(b.x-a.x,b.y-a.y)*(S.project.plot/building().bw);
      s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/><text x="${f((a.x+b.x)/2)}" y="${f((a.y+b.y)/2-.4)}" stroke="none">${d.toFixed(1)} ft</text>`; }
    s+='</g>'; }
  return s;
}
const MODE_FILTER={sketch:'saturate(.94) contrast(1.02)',marker:'saturate(1.15) contrast(1.03)',ink:'grayscale(1) contrast(1.25) brightness(1.06)',
  clay:'grayscale(.85) sepia(.18) brightness(1.08)',hand:'sepia(.35) saturate(.75) contrast(.96)'};

/* ---------- On-canvas resize / rotate handles ---------- */
const ftIn = n => { const ft=Math.floor(n), inch=Math.round((n-ft)*12);
  return inch===12 ? `${ft+1}'-0"` : `${ft}'-${inch}"`; };
const HANDLE_DIRS={nw:[-1,-1],n:[0,-1],ne:[1,-1],e:[1,0],se:[1,1],s:[0,1],sw:[-1,1],w:[-1,0]};
function selBBox(){
  const idx=[...selected].filter(j=>S.items[j]&&!S.items[j].hidden);
  if(!idx.length) return null;
  if(idx.length===1){ const it=S.items[idx[0]];
    return {x:it.x,y:it.y,w:it.w,h:it.h,cx:it.x+it.w/2,cy:it.y+it.h/2,rot:it.rot||0,
            flipX:it.flipX||1,flipY:it.flipY||1,single:idx[0]}; }
  const x=Math.min(...idx.map(j=>S.items[j].x)), y=Math.min(...idx.map(j=>S.items[j].y));
  const x2=Math.max(...idx.map(j=>S.items[j].x+S.items[j].w)), y2=Math.max(...idx.map(j=>S.items[j].y+S.items[j].h));
  return {x,y,w:x2-x,h:y2-y,cx:(x+x2)/2,cy:(y+y2)/2,rot:0,flipX:1,flipY:1,single:-1};
}
function selectionOverlay(){
  const b=selBBox(); if(!b) return '';
  const stageW=($('stage')?.clientWidth)||900, vw=40/S.view.zoom;
  const pxPerUnit=Math.max(4,stageW/vw);
  const hit=Math.max(0.55,30/pxPerUnit);          // >=30px touch hit area
  const vis=Math.max(0.30,15/pxPerUnit);          // visible handle ~15px
  const rotOff=Math.max(0.9,42/pxPerUnit);
  const fs=Math.max(0.62,15/pxPerUnit);
  const pts={nw:[b.x,b.y],n:[b.cx,b.y],ne:[b.x+b.w,b.y],e:[b.x+b.w,b.cy],
             se:[b.x+b.w,b.y+b.h],s:[b.cx,b.y+b.h],sw:[b.x,b.y+b.h],w:[b.x,b.cy]};
  const label=`${ftIn(b.w)} × ${ftIn(b.h)}`;
  const lw=label.length*fs*0.62+fs*0.7;
  let h=`<g class="sel-overlay" transform="translate(${f(b.cx)} ${f(b.cy)}) rotate(${b.rot}) scale(${b.flipX} ${b.flipY}) translate(${f(-b.cx)} ${f(-b.cy)})">`;
  h+=`<rect class="sel-frame" x="${f(b.x)}" y="${f(b.y)}" width="${f(b.w)}" height="${f(b.h)}"/>`;
  // rotate handle
  h+=`<line class="sel-rotline" x1="${f(b.cx)}" y1="${f(b.y)}" x2="${f(b.cx)}" y2="${f(b.y-rotOff)}"/>`;
  h+=`<g class="handle rot-handle" data-handle="rot"><circle class="handle-hit" cx="${f(b.cx)}" cy="${f(b.y-rotOff)}" r="${f(hit/2)}"/>
      <circle class="handle-dot rot-dot" cx="${f(b.cx)}" cy="${f(b.y-rotOff)}" r="${f(vis/2)}"/>
      <text class="rot-glyph" x="${f(b.cx)}" y="${f(b.y-rotOff)}" font-size="${f(vis*0.95)}">↻</text></g>`;
  for(const [name,[hx,hy]] of Object.entries(pts)){
    h+=`<g class="handle" data-handle="${name}">
      <rect class="handle-hit" x="${f(hx-hit/2)}" y="${f(hy-hit/2)}" width="${f(hit)}" height="${f(hit)}"/>
      <rect class="handle-dot" x="${f(hx-vis/2)}" y="${f(hy-vis/2)}" width="${f(vis)}" height="${f(vis)}" rx="${f(vis*0.28)}"/></g>`;
  }
  // live size label (counter-flip so text reads correctly)
  h+=`<g transform="translate(${f(b.cx)} ${f(b.y-rotOff-fs*0.95)}) scale(${b.flipX} ${b.flipY})">
      <rect class="size-pill" x="${f(-lw/2)}" y="${f(-fs*0.78)}" width="${f(lw)}" height="${f(fs*1.3)}" rx="${f(fs*0.5)}"/>
      <text class="size-label" x="0" y="${f(fs*0.24)}" font-size="${f(fs)}">${label}</text></g>`;
  return h+'</g>';
}

function render(){
  const v=S.view;
  const els=S.items.map((it,i)=>{ if(it.hidden) return ''; const e=byId[it.type]; if(!e) return '';
    const p={...it,id:'el'+it.uid,depth:Math.round(it.depth*v.depthScale/100)};
    const cx=it.x+it.w/2, cy=it.y+it.h/2;
    return `<g class="el ${selected.has(i)?'sel':''}" data-i="${i}" opacity="${it.opacity??1}"
      transform="translate(${f(cx)} ${f(cy)}) rotate(${it.rot||0}) scale(${it.flipX||1} ${it.flipY||1}) translate(${f(-cx)} ${f(-cy)})">${e.draw(p)}
      <rect class="selbox" x="${it.x-.18}" y="${it.y-.18}" width="${it.w+.36}" height="${it.h+.36}" fill="transparent"/>
      ${v.labels?`<text x="${it.x}" y="${f(it.y-.3)}" font-size=".55" font-weight="700" fill="#c4005f" font-family="Inter,sans-serif">${esc(it.label||e.name)}</text>`:''}
      </g>`; }).join('');
  const vw=40/v.zoom, vh=34/v.zoom, vx=20-vw/2+v.panX, vy=17-vh/2+v.panY;
  $('stage').innerHTML=`<svg id="sheet" viewBox="${f(vx)} ${f(vy)} ${f(vw)} ${f(vh)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PopFacade elevation">
    <g style="filter:${MODE_FILTER[v.mode]||MODE_FILTER.sketch}" ${v.mode==='sketch'?'filter="url(#wc)"':''}>${host()}${els}</g>${selectionOverlay()}</svg>`;
  $('zoomVal').textContent=Math.round(v.zoom*100)+'%';
  $('stageTitle').textContent=S.project.name;
  document.querySelectorAll('[data-view]').forEach(b=>{ const k=b.dataset.view;
    if(['grid','snap','dims','labels','measure'].includes(k)) b.classList.toggle('on',!!v[k]); });
  bindDrag(); renderInspector(); renderLayers(); renderBoq(); autosave(); syncUndo();
}
function svgPt(svg,ev){ const live=$('sheet')||svg; const r=live.getBoundingClientRect(), v=S.view, vw=40/v.zoom, vh=34/v.zoom;
  return {x:20-vw/2+v.panX+(ev.clientX-r.left)/r.width*vw, y:17-vh/2+v.panY+(ev.clientY-r.top)/r.height*vh}; }

function startHandleDrag(svg,ev,name,pt){
  const b=selBBox(); if(!b) return;
  const idx=[...selected].filter(j=>S.items[j]&&!S.items[j].hidden);
  if(idx.some(j=>S.items[j].locked)){ status('That element is locked — unlock it in the Inspector.'); return; }
  const starts=idx.map(j=>({j,...S.items[j]}));
  const startPt={...pt}, aspect=b.w/Math.max(0.01,b.h);
  const startAngle=Math.atan2(pt.y-b.cy,pt.x-b.cx)*180/Math.PI;
  let changed=false;
  const begin=()=>{ if(!changed){ pushHistory(); changed=true; } };
  const move=e2=>{
    const q=svgPt(svg,e2);
    if(name==='rot'){
      let d=Math.atan2(q.y-b.cy,q.x-b.cx)*180/Math.PI-startAngle;
      if(e2.shiftKey) d=Math.round(d/15)*15; else if(S.view.snap) d=Math.round(d/5)*5;
      if(!d && !changed) return; begin();
      starts.forEach(st=>{ const it=S.items[st.j];
        if(b.single>=0){ it.rot=Math.round(((st.rot||0)+d)%360); }
        else { const rad=d*Math.PI/180, dx=(st.x+st.w/2)-b.cx, dy=(st.y+st.h/2)-b.cy;
          it.x=snapV(b.cx+dx*Math.cos(rad)-dy*Math.sin(rad)-st.w/2);
          it.y=snapV(b.cy+dx*Math.sin(rad)+dy*Math.cos(rad)-st.h/2);
          it.rot=Math.round(((st.rot||0)+d)%360); } });
      status(`Rotation ${S.items[idx[0]].rot||0}° — Shift snaps 15°`);
      render(); return;
    }
    // delta in element-local axes (undo rotation + flip for single)
    let dx=q.x-startPt.x, dy=q.y-startPt.y;
    if(b.single>=0 && b.rot){ const rad=-b.rot*Math.PI/180;
      [dx,dy]=[dx*Math.cos(rad)-dy*Math.sin(rad), dx*Math.sin(rad)+dy*Math.cos(rad)]; }
    dx*=b.flipX; dy*=b.flipY;
    const [dirX,dirY]=HANDLE_DIRS[name];
    let nx=b.x, ny=b.y, nw=b.w, nh=b.h;
    if(dirX>0) nw=b.w+dx; if(dirX<0){ nw=b.w-dx; nx=b.x+dx; }
    if(dirY>0) nh=b.h+dy; if(dirY<0){ nh=b.h-dy; ny=b.y+dy; }
    if(e2.altKey){ // resize from centre
      if(dirX){ nw=b.w+2*(dirX>0?dx:-dx); nx=b.cx-nw/2; }
      if(dirY){ nh=b.h+2*(dirY>0?dy:-dy); ny=b.cy-nh/2; }
    }
    if(e2.shiftKey){ // keep aspect ratio
      if(dirX&&dirY){ if(Math.abs(nw/b.w-1)>Math.abs(nh/b.h-1)) nh=nw/aspect; else nw=nh*aspect; }
      else if(dirX) nh=nw/aspect; else if(dirY) nw=nh*aspect;
      if(e2.altKey){ nx=b.cx-nw/2; ny=b.cy-nh/2; }
      else { if(dirX<0) nx=b.x+b.w-nw; if(dirY<0) ny=b.y+b.h-nh;
             if(!dirX) nx=b.cx-nw/2; if(!dirY) ny=b.cy-nh/2; }
    }
    nw=Math.max(0.5,nw); nh=Math.max(0.4,nh);
    if(dirX<0 && !e2.altKey) nx=b.x+b.w-nw;
    if(dirY<0 && !e2.altKey) ny=b.y+b.h-nh;
    nw=snapV(nw); nh=snapV(nh); nx=snapV(nx); ny=snapV(ny);
    if(nw===b.w&&nh===b.h&&nx===b.x&&ny===b.y&&!changed) return;
    begin();
    const sx=nw/b.w, sy=nh/b.h;
    starts.forEach(st=>{ const it=S.items[st.j];
      it.x=snapV(nx+(st.x-b.x)*sx); it.y=snapV(ny+(st.y-b.y)*sy);
      it.w=Math.max(0.5,snapV(st.w*sx)); it.h=Math.max(0.4,snapV(st.h*sy)); });
    status(`Resizing — ${ftIn(nw)} × ${ftIn(nh)} · Shift keep ratio · Alt from centre`);
    render();
  };
  const up=()=>{ removeEventListener('pointermove',move); removeEventListener('pointerup',up);
    removeEventListener('pointercancel',up);
    if(changed){ const nb=selBBox();
      status(`Resized to ${ftIn(nb.w)} × ${ftIn(nb.h)} — Ctrl+Z to undo.`); render(); } };
  addEventListener('pointermove',move); addEventListener('pointerup',up);
  addEventListener('pointercancel',up);
  ev.preventDefault(); ev.stopPropagation();
}

function bindDrag(){
  const svg=$('sheet'); if(!svg) return;
  svg.addEventListener('pointerdown',ev=>{
    const pt=svgPt(svg,ev);
    if(S.view.measure){ measurePts.push({x:f(pt.x),y:f(pt.y)}); if(measurePts.length>2) measurePts=[measurePts[2]];
      if(measurePts.length===2) status('Measured — tap again to start a new measurement.'); render(); return; }
    const handleEl=ev.target.closest('[data-handle]');
    if(handleEl){ startHandleDrag(svg,ev,handleEl.dataset.handle,pt); return; }
    const g=ev.target.closest('g.el');
    if(!g){ if(!ev.shiftKey) selected.clear();
      const start={...pt}, pan={x:S.view.panX,y:S.view.panY};
      const move=e2=>{ const q=svgPt(svg,e2); S.view.panX=pan.x-(q.x-start.x); S.view.panY=pan.y-(q.y-start.y); render(); };
      const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);};
      addEventListener('pointermove',move); addEventListener('pointerup',up); render(); return; }
    const i=+g.dataset.i;
    if(ev.shiftKey){ selected.has(i)?selected.delete(i):selected.add(i); render(); return; }
    if(!selected.has(i)) selected=new Set([i]);
    const starts=[...selected].map(j=>({j,x:S.items[j].x,y:S.items[j].y}));
    if(starts.some(s=>S.items[s.j].locked)){ render(); status('That element is locked — unlock it in the Inspector.'); return; }
    let moved=false;
    const move=e2=>{ const q=svgPt(svg,e2); if(!moved){pushHistory();moved=true;}
      starts.forEach(s=>{ S.items[s.j].x=snapV(s.x+q.x-pt.x); S.items[s.j].y=snapV(s.y+q.y-pt.y); }); render(); };
    const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);};
    addEventListener('pointermove',move); addEventListener('pointerup',up); render(); ev.preventDefault();
  });
  svg.addEventListener('wheel',ev=>{ if(ev.ctrlKey){ ev.preventDefault();
    S.view.zoom=Math.min(4,Math.max(.5,S.view.zoom*(ev.deltaY<0?1.12:0.89))); render(); } },{passive:false});
}
/* ---------- Inspector ---------- */
function renderInspector(){
  const b=$('inspBody'), it=selItem();
  if(!it){ b.innerHTML='<p class="hint">Tap an element, then drag the pink corner/edge handles to resize, ↻ to rotate, body to move. Shift-click for multi-select. Library → category → element adds new ones.</p>'; return; }
  const e=byId[it.type], multi=selected.size>1;
  b.innerHTML=`<div class="insp-name">${esc(e.name)}${multi?` +${selected.size-1} more`:''}</div>
    <div class="insp-cat">${e.cat} · Library → ${e.cat} → ${e.name}</div>
    <label>Label<input type="text" id="inLabel" value="${esc(it.label||'')}" placeholder="e.g. Bedroom window"></label>
    <label>Depth <span class="val">${it.depth}"</span><input type="range" id="inDepth" min="0" max="72" value="${it.depth}"></label>
    <div class="grid2">
      <label>Width ft<input type="number" id="inW" min="0.5" max="34" step="0.25" value="${it.w}"></label>
      <label>Height ft<input type="number" id="inH" min="0.4" max="20" step="0.25" value="${it.h}"></label>
      <label>X ft<input type="number" id="inX" step="0.25" value="${it.x}"></label>
      <label>Y ft<input type="number" id="inY" step="0.25" value="${it.y}"></label>
      <label>Rotation°<input type="number" id="inRot" step="5" value="${it.rot||0}"></label>
      <label>Opacity<input type="range" id="inOp" min="15" max="100" value="${Math.round((it.opacity??1)*100)}"></label>
    </div>
    <label>Front colour<input type="color" id="inC1" value="${it.c1}"></label>
    <label>Accent colour<input type="color" id="inC2" value="${it.c2}"></label>
    <label>Material finish (front)</label><div class="swatches">${MATERIALS.map(m=>
      `<button class="swatch" data-mat="${m[1]}" title="${m[0]}" style="background:${m[1]}" aria-label="${m[0]}"></button>`).join('')}</div>
    <div class="row"><button id="flipXBtn">Flip ↔</button><button id="flipYBtn">Flip ↕</button>
      <button id="lockBtn">${it.locked?'Unlock':'Lock'}</button><button id="hideBtn">${it.hidden?'Show':'Hide'}</button></div>
    <div class="row"><button id="frontBtn">Bring forward</button><button id="backBtn">Send backward</button></div>
    <label>Align to plot</label><div class="row">
      <button data-align="left">Left</button><button data-align="center">Centre</button><button data-align="right">Right</button></div>
    <div class="row"><button data-align="top">Top</button><button data-align="middle">Middle</button><button data-align="bottom">Bottom</button></div>
    <div class="grid2"><label>Array copies<input type="number" id="arrN" min="1" max="12" value="3"></label>
      <label>Array gap ft<input type="number" id="arrGap" min="0" step="0.25" value="0.5"></label></div>
    <div class="row"><button id="arrayBtn">Array →</button><button id="copyUpBtn">Copy up a floor</button></div>
    <div class="row"><button id="dupBtn">Duplicate</button><button id="delBtn" class="pink">Delete</button></div>`;
  const on=(id,fn,ev='input')=>{ const n=$(id); if(n) n.addEventListener(ev,e2=>{fn(e2.target.value);render();}); };
  const histOn=(id,fn)=>{ const n=$(id); if(n){ n.addEventListener('focus',pushHistory,{once:true});
    n.addEventListener('input',e2=>{fn(e2.target.value);render();}); } };
  histOn('inLabel',v=>it.label=v); histOn('inDepth',v=>it.depth=+v);
  histOn('inW',v=>it.w=Math.max(.5,+v||.5)); histOn('inH',v=>it.h=Math.max(.4,+v||.4));
  histOn('inX',v=>it.x=+v||0); histOn('inY',v=>it.y=+v||0);
  histOn('inRot',v=>it.rot=+v||0); histOn('inOp',v=>it.opacity=+v/100);
  histOn('inC1',v=>it.c1=v); histOn('inC2',v=>it.c2=v);
  b.querySelectorAll('[data-mat]').forEach(s=>s.onclick=()=>{pushHistory();it.c1=s.dataset.mat;render();});
  const act=(id,fn)=>{ const n=$(id); if(n) n.onclick=()=>{pushHistory();fn();render();}; };
  act('flipXBtn',()=>it.flipX=-(it.flipX||1)); act('flipYBtn',()=>it.flipY=-(it.flipY||1));
  act('lockBtn',()=>it.locked=!it.locked); act('hideBtn',()=>it.hidden=!it.hidden);
  act('frontBtn',()=>{ const i=[...selected][0]; if(i<S.items.length-1){[S.items[i],S.items[i+1]]=[S.items[i+1],S.items[i]];selected=new Set([i+1]);} });
  act('backBtn',()=>{ const i=[...selected][0]; if(i>0){[S.items[i],S.items[i-1]]=[S.items[i-1],S.items[i]];selected=new Set([i-1]);} });
  b.querySelectorAll('[data-align]').forEach(btn=>btn.onclick=()=>{ pushHistory(); const {bw,bx,top}=building(), a=btn.dataset.align;
    [...selected].forEach(j=>{ const t=S.items[j];
      if(a==='left')t.x=bx; if(a==='center')t.x=20-t.w/2; if(a==='right')t.x=bx+bw-t.w;
      if(a==='top')t.y=top; if(a==='middle')t.y=17-t.h/2; if(a==='bottom')t.y=30-t.h; }); render(); });
  act('arrayBtn',()=>{ const n=Math.min(12,Math.max(1,+$('arrN').value||1)), gap=+$('arrGap').value||0;
    for(let k=1;k<n;k++) S.items.push({...it,uid:++uid,x:it.x+k*(it.w+gap)}); });
  act('copyUpBtn',()=>{ const fh=(30-building().top)/(S.project.floors+1);
    S.items.push({...it,uid:++uid,y:it.y-fh}); selected=new Set([S.items.length-1]); });
  act('dupBtn',()=>{ [...selected].forEach(j=>S.items.push({...S.items[j],uid:++uid,x:S.items[j].x+.75,y:S.items[j].y+.75}));
    selected=new Set([S.items.length-1]); });
  act('delBtn',()=>{ S.items=S.items.filter((_,j)=>!selected.has(j)); selected.clear(); });
}
/* ---------- Library / layers / presets ---------- */
function renderLibrary(){
  const q=($('libSearch').value||'').toLowerCase(), favOnly=$('favOnly').checked;
  $('libList').innerHTML=CATEGORIES.map(cat=>{
    const list=ELEMENTS.filter(e=>e.cat===cat&&(!favOnly||S.favs.includes(e.id))&&
      (!q||e.name.toLowerCase().includes(q)||cat.toLowerCase().includes(q)));
    if(!list.length) return '';
    return `<div class="cat">${cat}</div>`+list.map(e=>`<div class="lib-wrap">
      <button class="lib-item" data-add="${e.id}">${e.name}<small>Library → ${cat} → ${e.name} · depth ${e.depth}"</small></button>
      <button class="fav-btn" data-fav="${e.id}" title="Favourite">${S.favs.includes(e.id)?'★':'☆'}</button></div>`).join('');
  }).join('')||'<p class="hint">No elements match.</p>';
  $('libList').querySelectorAll('[data-add]').forEach(btn=>btn.onclick=()=>{ pushHistory();
    const e=byId[btn.dataset.add];
    S.items.push({uid:++uid,type:e.id,x:20-e.w/2,y:15-e.h/2,w:e.w,h:e.h,depth:e.depth,c1:e.c1,c2:e.c2,
      label:'',rot:0,flipX:1,flipY:1,opacity:1,locked:false,hidden:false});
    selected=new Set([S.items.length-1]); render(); status(e.name+' added — drag it into place.'); });
  $('libList').querySelectorAll('[data-fav]').forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.fav; S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[...S.favs,id];
    renderLibrary(); autosave(); });
}
function renderLayers(){
  $('layerList').innerHTML=[...S.items].map((it,i)=>({it,i})).reverse().map(({it,i})=>{
    const e=byId[it.type]; return `<div class="layer-item ${selected.has(i)?'sel':''}">
      <span data-layer="${i}" style="cursor:pointer">${it.hidden?'◌':'●'} ${esc(it.label||e.name)}</span>
      <button class="mini" data-lup="${i}" title="Bring forward">↑</button>
      <button class="mini" data-ldown="${i}" title="Send backward">↓</button>
      <button class="mini" data-lhide="${i}">${it.hidden?'Show':'Hide'}</button></div>`; }).join('')
    ||'<p class="hint">No elements yet.</p>';
  const q=s=>$('layerList').querySelectorAll(s);
  q('[data-layer]').forEach(n=>n.onclick=()=>{selected=new Set([+n.dataset.layer]);render();});
  q('[data-lup]').forEach(n=>n.onclick=()=>{pushHistory();const i=+n.dataset.lup;
    if(i<S.items.length-1)[S.items[i],S.items[i+1]]=[S.items[i+1],S.items[i]];render();});
  q('[data-ldown]').forEach(n=>n.onclick=()=>{pushHistory();const i=+n.dataset.ldown;
    if(i>0)[S.items[i],S.items[i-1]]=[S.items[i-1],S.items[i]];render();});
  q('[data-lhide]').forEach(n=>n.onclick=()=>{pushHistory();const i=+n.dataset.lhide;S.items[i].hidden=!S.items[i].hidden;render();});
}
const BUILTIN_PRESETS=[
  {name:'Proof — 21 ft G+2 Sketch (all 15)',apply(){S.items=PRESET.map(mk);S.project=defaultProject();}},
  {name:'Compact — 23 ft G+1',apply(){ S.project={...defaultProject(),name:'Compact — 23 ft G+1',plot:23,floors:1};
    S.items=PRESET.filter((_,i)=>![1,3,6,9,14].includes(i)).map(a=>{const m=mk(a);m.x=20+(m.x-20)*0.78;m.w*=0.85;return m;}); }},
  {name:'Wide — 40 ft G+2',apply(){ S.project={...defaultProject(),name:'Wide — 40 ft G+2',plot:40};
    S.items=PRESET.map(a=>{const m=mk(a);m.x=20+(m.x-20)*1.18;return m;}); }},
];
function renderPresets(){
  $('presetList').innerHTML=BUILTIN_PRESETS.map((p,i)=>
    `<button class="preset-item" data-preset="${i}"><span>${p.name}</span></button>`).join('')
    +S.customPresets.map((p,i)=>`<div class="preset-item"><span data-cpreset="${i}" style="cursor:pointer">★ ${esc(p.name)}</span>
      <button class="mini" data-delpreset="${i}">✕</button></div>`).join('');
  $('presetList').querySelectorAll('[data-preset]').forEach(n=>n.onclick=()=>{pushHistory();
    BUILTIN_PRESETS[+n.dataset.preset].apply();selected.clear();syncProjectInputs();render();});
  $('presetList').querySelectorAll('[data-cpreset]').forEach(n=>n.onclick=()=>{pushHistory();
    const p=S.customPresets[+n.dataset.cpreset];S.items=JSON.parse(JSON.stringify(p.items));
    S.project={...p.project};uid=Math.max(uid,...S.items.map(i=>i.uid||0));selected.clear();syncProjectInputs();render();});
  $('presetList').querySelectorAll('[data-delpreset]').forEach(n=>n.onclick=()=>{
    S.customPresets.splice(+n.dataset.delpreset,1);renderPresets();autosave();});
  $('snapshotList').innerHTML=S.snapshots.map((s,i)=>`<div class="snap-item"><span style="flex:1">${esc(s.name)}</span>
    <button class="mini" data-snap="${i}">Restore</button><button class="mini" data-delsnap="${i}">✕</button></div>`).join('');
  $('snapshotList').querySelectorAll('[data-snap]').forEach(n=>n.onclick=()=>{pushHistory();
    const s=S.snapshots[+n.dataset.snap];S.items=JSON.parse(JSON.stringify(s.items));S.project={...s.project};
    selected.clear();syncProjectInputs();render();});
  $('snapshotList').querySelectorAll('[data-delsnap]').forEach(n=>n.onclick=()=>{
    S.snapshots.splice(+n.dataset.delsnap,1);renderPresets();autosave();});
}
/* ---------- BOQ / exports ---------- */
function boqRows(){ const map={};
  S.items.filter(i=>!i.hidden).forEach(it=>{ const e=byId[it.type];
    map[it.type]=map[it.type]||{name:e.name,qty:0,area:0}; map[it.type].qty++; map[it.type].area+=it.w*it.h; });
  return Object.values(map); }
function renderBoq(){ const rows=boqRows(), area=rows.reduce((a,r)=>a+r.area,0), rate=S.boqRate||0;
  $('boqSummary').innerHTML=`${S.items.length} elements · facade element area ${area.toFixed(1)} sq ft<br>
    Indicative estimate @ ₹${rate.toLocaleString('en-IN')}/sq ft: <strong style="color:#ff7ab8">₹${Math.round(area*rate).toLocaleString('en-IN')}</strong> (estimate only)`; }
function download(blob,name){ const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000); }
function sheetSvgString(){ const keep={...S.view}; S.view={...S.view,zoom:1,panX:0,panY:0,grid:false,measure:false};
  const sel=selected; selected=new Set(); render();
  const svg=$('sheet').cloneNode(true); svg.setAttribute('width','1600');svg.setAttribute('height','1360');
  const str=new XMLSerializer().serializeToString(svg);
  S.view=keep; selected=sel; render(); return str; }
function exportPng(cb){ const img=new Image();
  img.onload=()=>{ const c=document.createElement('canvas');c.width=2000;c.height=1700;
    c.getContext('2d').drawImage(img,0,0,2000,1700); cb(c); };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sheetSvgString()); }
function exportPdf(){ exportPng(c=>{ const jpg=c.toDataURL('image/jpeg',0.92), bin=atob(jpg.split(',')[1]);
  const W=1191,H=1012; let pdf=`%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n`;
  pdf+=`3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</Im 4 0 R>>>>/Contents 5 0 R>>endobj\n`;
  pdf+=`4 0 obj<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bin.length}>>stream\n`;
  const head=new TextEncoder().encode(pdf), tail=new TextEncoder().encode(
    `\nendstream endobj\n5 0 obj<</Length 44>>stream\nq ${W} 0 0 ${H} 0 0 cm /Im Do Q\nendstream endobj\ntrailer<</Root 1 0 R>>\n%%EOF`);
  const bytes=new Uint8Array(head.length+bin.length+tail.length);
  bytes.set(head); for(let i=0;i<bin.length;i++) bytes[head.length+i]=bin.charCodeAt(i); bytes.set(tail,head.length+bin.length);
  download(new Blob([bytes],{type:'application/pdf'}),'popfacade-elevation.pdf'); }); }
function exportDxf(){ let d='0\nSECTION\n2\nENTITIES\n';
  const line=(layer,x1,y1,x2,y2)=>{d+=`0\nLINE\n8\n${layer}\n10\n${x1.toFixed(2)}\n20\n${(34-y1).toFixed(2)}\n11\n${x2.toFixed(2)}\n21\n${(34-y2).toFixed(2)}\n`;};
  const {bw,bx,top}=building();
  [[bx,top,bx+bw,top],[bx+bw,top,bx+bw,30],[bx+bw,30,bx,30],[bx,30,bx,top]].forEach(l=>line('A-WALL',...l));
  S.items.filter(i=>!i.hidden).forEach(it=>{ const layer='A-'+it.type.toUpperCase().replace(/[^A-Z0-9]/g,'-');
    [[it.x,it.y,it.x+it.w,it.y],[it.x+it.w,it.y,it.x+it.w,it.y+it.h],
     [it.x+it.w,it.y+it.h,it.x,it.y+it.h],[it.x,it.y+it.h,it.x,it.y]].forEach(l=>line(layer,...l));
    d+=`0\nTEXT\n8\nA-TEXT\n10\n${it.x.toFixed(2)}\n20\n${(34-it.y+0.4).toFixed(2)}\n40\n0.5\n1\n${(it.label||byId[it.type].name).replace(/[^\x20-\x7E]/g,'')}\n`; });
  line('A-DIM',bx,32.6,bx+bw,32.6);
  d+='0\nENDSEC\n0\nEOF\n'; download(new Blob([d],{type:'application/dxf'}),'popfacade-elevation.dxf'); }
/* ---------- Wiring ---------- */
function syncProjectInputs(){ const p=S.project;
  $('pName').value=p.name;$('pClient').value=p.client;$('pPlot').value=p.plot;$('pFacing').value=p.facing;
  $('pFloors').value=p.floors;$('pFloorH').value=p.floorH;$('pParapet').value=p.parapet;$('pPlinth').value=p.plinth;
  $('pWall').value=p.wall;$('pAccent').value=p.accent;
  $('bgSel').value=S.view.bg;$('modeSel').value=S.view.mode;$('boqRate').value=S.boqRate;
  $('sunTime').value=S.view.sun;$('shadowAmt').value=S.view.shadow;$('depthScale').value=S.view.depthScale;
  syncSunLabels(); }
function syncSunLabels(){ const t=S.view.sun,h=Math.floor(t),m=Math.round((t-h)*60);
  $('sunVal').textContent=`${h>12?h-12:h}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
  $('shadowVal').textContent=S.view.shadow+'%'; $('depthVal').textContent=S.view.depthScale+'%'; }
const proj=(id,key,num)=>{ $(id).addEventListener('input',e=>{ S.project[key]=num?+e.target.value:e.target.value; render(); }); };
proj('pName','name');proj('pClient','client');proj('pPlot','plot',1);proj('pFacing','facing');
proj('pFloors','floors',1);proj('pFloorH','floorH',1);proj('pParapet','parapet',1);proj('pPlinth','plinth',1);
proj('pWall','wall');proj('pAccent','accent');
$('addFloorBtn').onclick=()=>{pushHistory();S.project.floors=Math.min(4,S.project.floors+1);syncProjectInputs();render();};
$('removeFloorBtn').onclick=()=>{pushHistory();S.project.floors=Math.max(0,S.project.floors-1);syncProjectInputs();render();};
$('libSearch').addEventListener('input',renderLibrary); $('favOnly').addEventListener('change',renderLibrary);
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{ const k=b.dataset.view,v=S.view;
  if(k==='zoomIn')v.zoom=Math.min(4,v.zoom*1.2); else if(k==='zoomOut')v.zoom=Math.max(.5,v.zoom/1.2);
  else if(k==='fit'){v.zoom=1;v.panX=0;v.panY=0;} else v[k]=!v[k];
  if(k==='measure'&&!v.measure)measurePts=[]; render(); });
$('bgSel').onchange=e=>{S.view.bg=e.target.value;render();};
$('modeSel').onchange=e=>{S.view.mode=e.target.value;render();};
$('sunTime').addEventListener('input',e=>{S.view.sun=+e.target.value;syncSunLabels();render();});
$('shadowAmt').addEventListener('input',e=>{S.view.shadow=+e.target.value;syncSunLabels();render();});
$('depthScale').addEventListener('input',e=>{S.view.depthScale=+e.target.value;syncSunLabels();render();});
$('boqRate').addEventListener('input',e=>{S.boqRate=+e.target.value||0;renderBoq();autosave();});
$('refFile').addEventListener('change',e=>{ const file=e.target.files[0]; if(!file)return;
  const r=new FileReader(); r.onload=()=>{S.refImg=r.result;S.refOp=35;$('refOp').value=35;render();}; r.readAsDataURL(file); });
$('refOp').addEventListener('input',e=>{S.refOp=+e.target.value;render();});
$('refClear').onclick=()=>{S.refImg='';S.refOp=0;$('refOp').value=0;render();};
$('savePresetBtn').onclick=()=>{ const name=$('presetName').value.trim()||'My preset '+(S.customPresets.length+1);
  S.customPresets.push({name,items:JSON.parse(JSON.stringify(S.items)),project:{...S.project}});
  $('presetName').value='';renderPresets();autosave();status('Preset saved: '+name); };
$('snapshotBtn').onclick=()=>{ S.snapshots.push({name:new Date().toLocaleString('en-IN'),
  items:JSON.parse(JSON.stringify(S.items)),project:{...S.project}}); renderPresets();autosave();status('Snapshot saved.'); };
$('blankBtn').onclick=()=>{pushHistory();S.items=[];selected.clear();render();};
$('resetBtn').onclick=()=>{pushHistory();BUILTIN_PRESETS[0].apply();selected.clear();syncProjectInputs();render();};
$('clearBtn').onclick=()=>{pushHistory();S.items=[];selected.clear();render();};
$('undoBtn').onclick=undo; $('redoBtn').onclick=redo;
const doPng=()=>exportPng(c=>c.toBlob(b=>download(b,'popfacade-elevation.png'),'image/png'));
$('pngBtn').onclick=doPng; $('expPng').onclick=doPng;
$('expSvg').onclick=()=>download(new Blob([sheetSvgString()],{type:'image/svg+xml'}),'popfacade-elevation.svg');
$('expPdf').onclick=exportPdf; $('expDxf').onclick=exportDxf;
$('expBoq').onclick=()=>{ const rows=boqRows(),rate=S.boqRate||0;
  let csv='Element,Qty,Area sq ft,Rate INR/sq ft,Amount INR\n'+rows.map(r=>
    `"${r.name}",${r.qty},${r.area.toFixed(1)},${rate},${Math.round(r.area*rate)}`).join('\n');
  csv+=`\nTOTAL,,${rows.reduce((a,r)=>a+r.area,0).toFixed(1)},,${Math.round(rows.reduce((a,r)=>a+r.area,0)*rate)}\n`;
  download(new Blob([csv],{type:'text/csv'}),'popfacade-boq.csv'); };
$('expJson').onclick=()=>download(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),'popfacade-project.json');
$('loadJson').addEventListener('change',e=>{ const file=e.target.files[0]; if(!file)return;
  file.text().then(t=>{ try{ pushHistory(); const d=JSON.parse(t);
    S={...S,...d,view:{...S.view,...d.view},project:{...S.project,...d.project}};
    uid=Math.max(uid,...S.items.map(i=>i.uid||0));selected.clear();syncProjectInputs();renderLibrary();renderPresets();render();
    status('Project loaded.'); }catch(err){ status('Could not load that JSON file.'); } }); });
$('shareBtn').onclick=async()=>{ const text=`PopFacade — ${S.project.name} (${S.project.plot} ft, G${S.project.floors?'+'+S.project.floors:''})`;
  try{ if(navigator.share) await navigator.share({title:'PopFacade',text,url:location.href});
    else { await navigator.clipboard.writeText(text+' '+location.href); status('Share text copied to clipboard.'); } }
  catch(e){} };
/* Command palette */
const COMMANDS=[
  ['Export PNG',doPng],['Export SVG',()=>$('expSvg').click()],['Export PDF',exportPdf],['Export DXF',exportDxf],
  ['Export BOQ CSV',()=>$('expBoq').click()],['Toggle grid',()=>{S.view.grid=!S.view.grid;render();}],
  ['Toggle dimensions',()=>{S.view.dims=!S.view.dims;render();}],['Toggle labels',()=>{S.view.labels=!S.view.labels;render();}],
  ['Measure tool',()=>{S.view.measure=!S.view.measure;render();}],['Fit view',()=>{S.view.zoom=1;S.view.panX=0;S.view.panY=0;render();}],
  ['Proof preset',()=>{pushHistory();BUILTIN_PRESETS[0].apply();syncProjectInputs();render();}],
  ['Save snapshot',()=>$('snapshotBtn').click()],['Undo',undo],['Redo',redo],
];
function renderCmds(q=''){ $('cmdList').innerHTML=COMMANDS.filter(c=>c[0].toLowerCase().includes(q.toLowerCase()))
  .map(c=>`<button class="cmd-item" data-cmd="${c[0]}">${c[0]}</button>`).join('');
  $('cmdList').querySelectorAll('[data-cmd]').forEach(n=>n.onclick=()=>{
    $('cmdModal').hidden=true; COMMANDS.find(c=>c[0]===n.dataset.cmd)[1](); }); }
$('cmdBtn').onclick=()=>{$('cmdModal').hidden=false;renderCmds();$('cmdInput').focus();};
$('cmdClose').onclick=()=>$('cmdModal').hidden=true;
$('cmdInput').addEventListener('input',e=>renderCmds(e.target.value));
addEventListener('keydown',e=>{ const tag=document.activeElement?.tagName;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('cmdBtn').click();return;}
  if(e.key==='Escape'){$('cmdModal').hidden=true;selected.clear();render();return;}
  if(['INPUT','TEXTAREA','SELECT'].includes(tag))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo();}
  else if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==='y')){e.preventDefault();redo();}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){e.preventDefault();const b=$('dupBtn');if(b)b.click();}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();$('expJson').click();}
  else if(e.key==='Delete'||e.key==='Backspace'){const b=$('delBtn');if(b)b.click();}
  else if(e.key.startsWith('Arrow')&&selected.size){e.preventDefault();pushHistory();
    const d=e.shiftKey?1:0.25;[...selected].forEach(j=>{const t=S.items[j];
      if(e.key==='ArrowLeft')t.x-=d;if(e.key==='ArrowRight')t.x+=d;
      if(e.key==='ArrowUp')t.y-=d;if(e.key==='ArrowDown')t.y+=d;});render();}
});
let rzT=null; addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(render,180);});
syncProjectInputs(); renderLibrary(); renderPresets(); render();
