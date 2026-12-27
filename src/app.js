import { ELEMENTS, byId, CATEGORIES } from './elements/registry.js?v=2.2';
import { shade, foliage, woodSlats, f, ink, hatch, wash, woodGrain, tree, hedge, dapple, INK, patternFill } from './depth/engine.js?v=2.2';
import { GEN_PRESETS, buildGeneratedPreset } from './presets-v20.js?v=2.2';
/* v2.0 APPROVED new categories (Zeeshan approved all; may add more).
   They sit alongside core Doors/Windows/Balconies/Cladding/Gates/Roof/
   Railings/Structural/Signature as category filters over the 5,000. */
const COLLECTIONS=[
 ['Lighting & Glow',/washer|lantern|light|glow|lit/i],
 ['Green & Planters',/planter|green|hedge|foliage|garden|tree/i],
 ['Screens & Jaali',/jaali|screen|mashrabiya|lattice|perforated|fin/i],
 ['Frames & Portals',/portal|frame|recess|void|bay/i],
 ['Corner Treatments',/corner|wrap|checker/i],
 ['Stair Towers',/stair|tower|spiral/i],
 ['Commercial Frontage',/shutter|shop|commercial|signage/i],
 ['Signage & Nameplates',/name|totem|plate|signage|number/i],
 ['Boundary & Streetscape',/gate|compound|hedge|boundary|bench|mailbox/i],
 ['Skyline & Parapet Art',/parapet|roof|terrace|pergola|skyline|wave/i],
 ['Texture & Groove Bands',/groove|fluted|texture|cladding|panel|stone|brick|checker/i],
 ['Heritage & Arches',/arch|heritage|keystone|moon|mashrabiya/i],
 ['Vastu & Entrance',/door|entry|portal|gate|porch/i],
 ['Balcony Life',/balcony|bench|planter|terrace/i],
];
const inCollection=(e,name)=>{const c=COLLECTIONS.find(c=>c[0]===name);
  return c?c[1].test(e.name+' '+e.cat+' '+(e.pattern||'')):false;};

/* v2.2 — ★ Boss Essentials: pinned top collection from the G+1..G+4 boss
   PDF analysis (81 elevation images, report in boss-elevation-pdfs/).
   These are the repeat-use elements Zeeshan will reach for on almost every
   elevation, grouped by role with a why/frequency badge from the PDFs.
   Collection only: every entry references an existing element (also in its
   core category), so core categories still sum to exactly 5,000 and no
   variant IDs shift. No boss/Facade artwork copied — grammar only. */
const BOSS_ESSENTIAL_GROUPS=[
 ['Massing & Frame',[
  ['stacked-box-balcony','CORE · stacked cantilever box, G+1–G+4'],
  ['portal-recess-bay','CORE · thick picture-frame bay'],
  ['double-height-void','Double-height frame, G+2+'],
  ['cantilever-beam-band','Cantilever shadow gap over GF'],
  ['floating-slab-brow','Layered slab band, every floor'],
  ['parapet-cap-light-slot','Designed parapet cap, never plain'],
  ['exposed-frame-grid','Frame grid for stacked floors'],
  ['arch-arcade-bay','Arcade bay, softer front'],
  [['var','stacked-box-balcony','Deep Frame'],'Colourway-ready box variant'],
 ]],
 ['Balcony Void',[
  ['tray-balcony','CORE · recessed glowing void'],
  ['deep-shade-balcony','Deep void + wood soffit, premium'],
  ['screened-loggia','Void + jali end screen'],
  ['twin-arched-balcony-void','Twin arches, G+3 system'],
  ['planter-edge-balcony','Balcony + planter edge'],
  ['corner-balcony-wrap','Corner wrap, G+2+'],
  ['curved-glass-balcony','Glass-front void, premium'],
  ['pergola-balcony','Pergola over top balcony'],
  [['var','tray-balcony','Deep Frame'],'Colourway-ready void variant'],
 ]],
 ['Windows & Vents',[
  ['picture-window-frame','CORE · white box-framed window'],
  ['oriel-window-box','Projecting box window'],
  ['stepped-reveal-window','Stepped reveal, solid bay'],
  ['ribbon-window-deep-mullions','Ribbon window, solid bay'],
  ['slit-window-fins','Slit stair window + fins'],
  ['vent-block-window','Small square vents in groups'],
  ['porthole-cluster','Round/square accent vents'],
  ['corner-wrap-window','Corner window wrap'],
  [['var','picture-window-frame','Deep Frame'],'Colourway-ready window variant'],
 ]],
 ['Vertical Tie & Texture',[
  ['deep-fin-screen','CORE · full-height fin screen tie'],
  ['timber-batten-wall','Wood batten column / zone'],
  ['fluted-stone-panels','Stone/texture floor zoning'],
  ['shadow-gap-stone-field','Texture field, budget→premium'],
  ['circular-cutout-column','Disc column tie, G+4'],
  ['x-groove-column','X-groove column tie, G+4'],
  ['checkerboard-corner-panel','Checker corner zoning, G+3'],
  ['jaali-block-wall','Jaali screen / end panel'],
  ['mashrabiya-geometric-screen','Geometric screen signature'],
  ['stair-core-tower','Glass stair tower tie'],
 ]],
 ['Lighting & Glow',[
  ['x-updown-wall-washer','★ Most repeated premium cue'],
  ['wall-lantern-pair','Round/disc wall lights'],
  ['gate-canopy-light','Porch/gate soffit downlights'],
  ['house-number-totem','Lit house number at gate'],
  ['name-plate-monolith','Lit name plate / signage'],
 ]],
 ['Green & Planters',[
  ['hanging-planter-spill','Hanging spill from void/parapet'],
  ['planter-lip-cascading-green','Planter lip, cascading green'],
  ['low-hedge-compound','Hedge planter along compound'],
  ['bench-planter','Entrance planter staging'],
 ]],
 ['Gate, Ground & Entry',[
  ['sliding-slat-gate','CORE · slatted MS/wood gate'],
  ['compound-wall-piers','Granite piers + compound wall'],
  ['laser-cut-gate','Pattern gate, premium'],
  ['arched-pedestrian-gate','Pedestrian side gate'],
  ['pivot-entry-portal','Main door portal under box'],
  ['recessed-porch-door','Recessed porch entry'],
  ['double-leaf-carved-door','Wood main door'],
  ['sidelight-entry-combo','Door + sidelight combo'],
  [['var','sliding-slat-gate','Deep Frame'],'Colourway-ready gate variant'],
 ]],
 ['Commercial & Rails',[
  ['roller-shutter-bay','CORE · shop shutter, G+2–G+4 GF'],
  ['glass-fin-railing','Frameless glass rail, premium'],
  ['cable-rail-system','SS cable rail, mid budget'],
  ['vertical-bar-rail','SS bar rail, budget/mid'],
  ['aluminium-louvre-cladding','Louvre block / vent panel'],
 ]],
];
const resolveEssential=spec=>{
  if(Array.isArray(spec)){
    const [,baseId,profile]=spec;
    return ELEMENTS.find(e=>e.variant&&e.baseId===baseId&&e.profile===profile)
      ||ELEMENTS.find(e=>e.variant&&e.baseId===baseId)||byId[baseId];
  }
  return byId[spec];
};
const BOSS_ESSENTIAL_META={}; const BOSS_ESSENTIAL_ITEMS=[];
for(const [group,entries] of BOSS_ESSENTIAL_GROUPS)
  for(const [spec,why] of entries){
    const e=resolveEssential(spec);
    if(e&&!BOSS_ESSENTIAL_META[e.id]){
      BOSS_ESSENTIAL_META[e.id]={group,why,order:BOSS_ESSENTIAL_ITEMS.length};
      BOSS_ESSENTIAL_ITEMS.push(e);
    }
  }
const BOSS_ESSENTIAL_LABEL='★ Boss Essentials — Use Every Time';



// v0.4 proof presets echoing the 3 reference sheets (not verbatim copies)
const PRESET_A = [ // Dimensioned 30 ft sheet (Khalid language)
  ['pergola-raft',18.5,9.8,11,1.2,36,'#8a6a4a','#3a3a3e'],
  ['parapet-cap-light-slot',7.6,11.0,9.5,1.6,6,'#e8e2d4','#c9a86a'],
  ['glass-fin-railing',7.6,12.5,10.2,1.5,8,'#3a3a3e','#c9d9dc'],
  ['ribbon-window-deep-mullions',20.6,12.6,11.4,1.9,12,'#3a3a3e','#c3d5da'],
  ['screened-loggia',7.6,14.4,10.5,8.8,18,'#8f8a7c','#f2eee2'],
  ['deep-fin-screen',18.3,14.4,2.2,8.8,10,'#6e6252','#b9cdd2'],
  ['portal-recess-bay',20.8,14.8,11,8.4,30,'#3f3f44','#9a6a42'],
  ['corner-wrap-window',28.6,14.8,4.2,8.4,14,'#3a3a3e','#c3d5da'],
  ['planter-lip-cascading-green',20.8,22.3,11,1.2,15,'#e6dfcd','#6f8560'],
  ['floating-slab-brow',6.6,23.3,26.8,1.0,36,'#333338','#8a6a4a'],
  ['pivot-entry-portal',8,24.5,7.6,4.2,18,'#4c4c50','#333338'],
  ['stepped-reveal-window',16,24.5,3,4.2,14,'#efe9da','#8a5f3d'],
  ['folded-plate-cladding',19.4,24.5,4.2,4.2,7,'#e3dccb','#a8b0b2'],
  ['shadow-gap-stone-field',24,24.5,8.6,4.2,4,'#ddd6c6','#8a7a63'],
  ['tray-balcony',20.8,19.2,11,3.2,36,'#f2ecdd','#9a6a42'],
];
const PRESET_B = [ // Sepia 30 ft G+2 (wood hatch / C-frame / planter balconies)
  ['pergola-raft',8,6.3,10.5,1.3,48,'#9a6a42','#3a3a3e'],
  ['parapet-cap-light-slot',20,6.2,12.5,1.6,6,'#efe8d8','#c9a86a'],
  ['deep-fin-screen',8,7.8,4.6,7.2,10,'#9a6a42','#c3d5da'],
  ['folded-plate-cladding',13,7.8,7,7.2,7,'#e8e0cc','#b5aca0'],
  ['ribbon-window-deep-mullions',21,8.6,11,2.3,12,'#3a3a3e','#c3d5da'],
  ['glass-fin-railing',21,11.2,11,1.7,8,'#3a3a3e','#c9d9dc'],
  ['portal-recess-bay',20.5,13.2,12.3,8.6,36,'#3f3f44','#9a6a42'],
  ['corner-wrap-window',24.2,15.4,8.4,6.4,14,'#3a3a3e','#c3d5da'],
  ['tray-balcony',8,15.2,11.5,4.6,42,'#e9dfc8','#9a6a42'],
  ['planter-lip-cascading-green',8,19.7,11.5,1.3,15,'#e2d6ba','#6f8560'],
  ['tray-balcony',8,21.0,11.5,3.2,36,'#e9dfc8','#9a6a42'],
  ['floating-slab-brow',7.6,24.0,25.4,0.9,30,'#4a4238','#9a6a42'],
  ['screened-loggia',8,25.1,6.8,3.6,18,'#7a6a52','#f2eee2'],
  ['stepped-reveal-window',15.2,25.1,2.8,3.6,14,'#efe9da','#8a5f3d'],
  ['pivot-entry-portal',18.4,25.1,3.8,3.6,24,'#9a6a42','#3a3a3e'],
  ['shadow-gap-stone-field',22.6,25.1,10.2,3.6,4,'#d8cbb2','#8a7a63'],
];
const PRESET_C = [ // Brick curved sheet (aged cream, brick hatch, timber shutters)
  ['parapet-cap-light-slot',9.3,6.3,8,1.5,6,'#e8dcc2','#c9a86a'],
  ['pergola-raft',16.5,6.2,10.5,1.4,48,'#a85f36','#5a4632'],
  ['shadow-gap-stone-field',9.3,8.0,9,8,4,'#b06a3e','#7a4a2c'],
  ['tray-balcony',18.6,8.0,9.4,5.6,42,'#f0e6d0','#9a6a42'],
  ['corner-wrap-window',25.6,8.0,4.4,5.6,14,'#4a3d2c','#c3d5da'],
  ['glass-fin-railing',18.6,13.4,9.4,1.3,8,'#4a3d2c','#c9d9dc'],
  ['deep-fin-screen',19,14.9,5.2,5.4,10,'#a97a4e','#e8dcc2'],
  ['stepped-reveal-window',24.6,15.2,4.2,4.6,16,'#f0e6d0','#8a5f3d'],
  ['portal-recess-bay',9.5,16.4,9.6,6.6,36,'#e8dcc2','#9a6a42'],
  ['ribbon-window-deep-mullions',19.4,20.6,8.6,1.8,12,'#4a3d2c','#c3d5da'],
  ['floating-slab-brow',9,22.9,20.6,0.95,36,'#d8cbb0','#9a6a42'],
  ['planter-lip-cascading-green',9.5,23.7,9.6,1.1,15,'#e2d6ba','#6f8560'],
  ['screened-loggia',9.3,25.0,3.4,3.7,14,'#b06a3e','#f2eee2'],
  ['pivot-entry-portal',13.2,25.0,7.8,3.7,20,'#cbbfa4','#5a4632'],
  ['folded-plate-cladding',21.4,25.0,6.2,3.7,7,'#e3d4b8','#a89880'],
];
const PRESET_D = [ // Signature 15 — dynamic blocks showcase (40 ft sheet)
  ['sculpted-wave-parapet',6.8,5.6,26.4,1.9,10,'#f2ecdd','#e8c48a'],
  ['origami-fold-facade',6.8,7.8,6.4,6.0,18,'#e8dcc2','#a85f36'],
  ['mashrabiya-geometric-screen',13.6,7.8,5.4,6.0,12,'#8a5a33','#c3d5da'],
  ['cantilevered-cube-room',19.4,7.8,7.0,5.4,60,'#3a3a3e','#c3d5da'],
  ['spiral-stair-tower',27.0,7.8,5.6,12.4,36,'#e8dcc2','#3a3a3e'],
  ['wave-ribbon-balcony',6.8,14.2,12.2,3.8,42,'#f2ecdd','#9a6a42'],
  ['terraced-step-balcony',19.4,13.6,7.0,4.6,54,'#f2ecdd','#6f9163'],
  ['kinetic-fin-wall',6.8,18.4,6.4,5.6,16,'#a9744f','#c3d5da'],
  ['zigzag-brick-weave',13.6,18.4,5.4,5.6,6,'#b06a3e','#7a4a2c'],
  ['glass-waterfall-corner',19.4,18.4,3.0,7.2,24,'#7fa8ba','#3a3a3e'],
  ['sun-path-louvre-fan',27.2,20.4,5.0,3.4,14,'#a9744f','#c3d5da'],
  ['moon-gate-portal',6.8,24.3,5.6,4.3,30,'#b06a3e','#f2ecdd'],
  ['tree-trunk-column-porch',12.8,24.3,7.4,4.3,48,'#7a5a3d','#6f9163'],
  ['courtyard-void-frame',22.7,21.9,4.3,6.7,66,'#f2ecdd','#6f9163'],
  ['floating-ring-window',27.6,24.0,4.2,4.2,20,'#3a3a3e','#c3d5da'],
];
const PRESET = PRESET_A;
const MATERIALS = [
  ['Teak','#8a5a33'],['Walnut','#5a3a24'],['Stone','#c9b393'],['Brick','#a85f36'],
  ['Concrete','#b9bcc0'],['Charcoal ACP','#3a3f46'],['Ivory','#f2ead9'],['Terracotta','#b56545'],
  ['Glass tint','#9fc6d8'],['Sage','#8aa382'],['Pink pop','#ff2e88'],['Black','#17171c'],
];
const GROUND=28.7;
let uid = 0;
const dynDefaults = type => { const e=byId[type]; const d={};
  (e?.dyn||[]).forEach(pr=>d[pr.key]=pr.def); return d; };
const mk = a => ({uid:++uid,type:a[0],x:a[1],y:a[2],w:a[3],h:a[4],depth:a[5],c1:a[6],c2:a[7],
  label:'',rot:0,flipX:1,flipY:1,opacity:1,locked:false,hidden:false,
  dyn:dynDefaults(a[0]),state:byId[a[0]]?.states?.[0]||'',arrayN:1});
const scalePreset=(arr,designTop)=>{const {top}=building();const k=(GROUND-top)/(GROUND-designTop);
  return arr.map(a=>{const m=mk(a);m.y=top+(m.y-designTop)*k;m.h*=k;return m;});};
const defaultProject = () => ({name:'Dimensioned 30 ft Residence',client:'CLIENT NAME',plot:30,facing:'South',
  floors:1,floorH:11,parapet:3,plinth:1.5,wall:'#efe9da',accent:'#3a3a3e',
  drawing:'A-01',scale:'1:100',sheetTitle:'FRONT ELEVATION',detail:false});
let S = {items:PRESET_A.map(a=>{const m=mk(a);const k=21.2/18;m.y=7.5+(m.y-10.7)*k;m.h*=k;return m;}), project:defaultProject(),
  view:{zoom:1,panX:0,panY:0,grid:false,snap:true,dims:true,labels:false,bg:'sheet',mode:'technical',car:true,human:true,leaders:true,
        sun:14.5,shadow:70,depthScale:100,measure:false,depthOff:false},
  favs:[], customPresets:[], snapshots:[], refImg:'', refOp:0, boqRate:1800};
let selected = new Set(), measurePts = [], history = [], future = [], restoring = false;

let loadedV05=false;
try { const s = JSON.parse(localStorage.getItem('popfacade-v10')||localStorage.getItem('popfacade-v05') || 'null');
  if (s && Array.isArray(s.items)) { S = {...S,...s, view:{...S.view,...s.view}, project:{...S.project,...s.project}}; loadedV05=true; }
  else { const old = JSON.parse(localStorage.getItem('popfacade-v04') || localStorage.getItem('popfacade-v03') || 'null');
    if (old) { S.favs=old.favs||[]; S.customPresets=old.customPresets||[]; S.snapshots=old.snapshots||[];
      S.boqRate=old.boqRate||1800; } }
} catch(e) {}
if(!loadedV05){ S.project={...defaultProject(),name:'Signature 15 — Dynamic Blocks',client:'CLIENT NAME',plot:40,floors:2,floorH:10.5,parapet:2.5,drawing:'S-01'};
  S.items=scalePreset(PRESET_D,5.6); }
uid = Math.max(0, ...S.items.map(i=>i.uid||0));
/* v1.2: never restore an off-screen/blank view from autosave */
if(!isFinite(S.view.zoom)||S.view.zoom<0.5||S.view.zoom>4)S.view.zoom=1;
if(!isFinite(S.view.panX)||Math.abs(S.view.panX)>18)S.view.panX=0;
if(!isFinite(S.view.panY)||Math.abs(S.view.panY)>15)S.view.panY=0;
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
  saveTimer=setTimeout(()=>{ try{ localStorage.setItem('popfacade-v10',JSON.stringify(S));
    $('saveState').textContent='Autosaved ✓'; }catch(e){ $('saveState').textContent='Autosave failed — storage full'; } },250); }

function building(){ const p=S.project, bw=Math.min(27,Math.max(13,p.plot*0.86)), bx=20-bw/2;
  const total=(p.floors+1)*p.floorH+p.parapet+p.plinth;
  const hUnits=Math.min(23,total*0.80), top=GROUND-hUnits; return {bw,bx,total,top,ground:GROUND}; }
/* ---------- Technical sheet annotations ---------- */
const SERIF="Georgia,'Times New Roman',serif", SANS="Inter,system-ui,sans-serif";
function dimChainH(x1,x2,y,segs,unit='"'){
  // segments: fractions of total; labels in inches if unit " else ft
  let s=`<g stroke="${INK}" stroke-width="0.035" font-family="${SANS}" font-size="0.62" fill="${INK}">`;
  s+=`<line x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}"/>`;
  let cx=x1; const pts=[x1];
  segs.forEach(fr=>{cx+=(x2-x1)*fr;pts.push(cx);});
  pts.forEach(px=>{s+=`<line x1="${f(px)}" y1="${f(y-0.55)}" x2="${f(px)}" y2="${f(y+0.28)}"/>
    <path d="M${f(px-0.14)},${f(y+0.14)} L${f(px+0.14)},${f(y-0.14)}" stroke-width="0.05"/>`;});
  for(let i=0;i<segs.length;i++){const mx=(pts[i]+pts[i+1])/2;
    const val=unit==='"'?Math.round(segs[i]*S.project.plot*12)+'"':(segs[i]*S.project.plot).toFixed(0)+' ft';
    s+=`<text x="${f(mx)}" y="${f(y-0.22)}" text-anchor="middle" stroke="none">${val}</text>`;}
  return s+'</g>';
}
function dimChainV(x,y1,y2,segs){
  let s=`<g stroke="${INK}" stroke-width="0.035" font-family="${SANS}" font-size="0.6" fill="${INK}">`;
  s+=`<line x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}"/>`;
  let cy=y1; const pts=[y1]; segs.forEach(fr=>{cy+=(y2-y1)*fr;pts.push(cy);});
  pts.forEach(py=>{s+=`<line x1="${f(x-0.28)}" y1="${f(py)}" x2="${f(x+0.55)}" y2="${f(py)}"/>
    <path d="M${f(x-0.14)},${f(py+0.14)} L${f(x+0.14)},${f(py-0.14)}" stroke-width="0.05"/>`;});
  const totalIn=Math.round(building().total*12);
  for(let i=0;i<segs.length;i++){const my=(pts[i]+pts[i+1])/2;
    s+=`<text x="${f(x-0.35)}" y="${f(my)}" text-anchor="middle" stroke="none" transform="rotate(-90 ${f(x-0.35)} ${f(my)})">${Math.round(segs[i]*totalIn)}"</text>`;}
  return s+'</g>';
}
const LEADER_NAMES={'screened-loggia':'PERFORATED SCREEN','parapet-cap-light-slot':'PARAPET',
 'glass-fin-railing':'GLASS BALUSTRADE','pivot-entry-portal':'SLATTED GATE','deep-fin-screen':'WOOD CLADDING',
 'folded-plate-cladding':'CONCRETE PANEL','corner-wrap-window':'GLASS HATCH','shadow-gap-stone-field':'STONE / BRICK FIELD',
 'tray-balcony':'PLANTER BALCONY','pergola-raft':'PERGOLA AT TERRACE','portal-recess-bay':'RECESSED BAY',
 'ribbon-window-deep-mullions':'RIBBON WINDOW','planter-lip-cascading-green':'PLANTER LIP',
 'floating-slab-brow':'SLAB BAND','stepped-reveal-window':'STEPPED REVEAL WINDOW',
 'origami-fold-facade':'ORIGAMI FOLD','mashrabiya-geometric-screen':'MASHRABIYA SCREEN',
 'cantilevered-cube-room':'CANTILEVER CUBE','spiral-stair-tower':'SPIRAL STAIR TOWER',
 'moon-gate-portal':'MOON GATE','kinetic-fin-wall':'KINETIC FIN WALL','zigzag-brick-weave':'ZIGZAG BRICK WEAVE',
 'glass-waterfall-corner':'GLASS WATERFALL','sculpted-wave-parapet':'WAVE PARAPET','courtyard-void-frame':'COURTYARD VOID'};
function leaders(){
  if(!S.view.leaders) return '';
  const {bx,bw}=building();
  const picks=[]; const seen=new Set();
  // prefer signature elements, max 3 left + 3 right
  const order=['sculpted-wave-parapet','origami-fold-facade','mashrabiya-geometric-screen','spiral-stair-tower',
    'moon-gate-portal','kinetic-fin-wall','screened-loggia','deep-fin-screen','folded-plate-cladding','pivot-entry-portal',
    'parapet-cap-light-slot','glass-fin-railing','corner-wrap-window','shadow-gap-stone-field','pergola-raft','tray-balcony'];
  for(const t of order){ const it=S.items.find(i=>i.type===t&&!i.hidden);
    if(it&&!seen.has(t)){seen.add(t);picks.push(it);} if(picks.length>=6)break; }
  let s=`<g font-family="${SANS}" font-size="0.52" fill="${INK}" stroke="${INK}" stroke-width="0.032">`;
  picks.sort((a,b)=>a.y-b.y);
  let lastTy={left:4.6,right:4.6};
  picks.forEach((it,i)=>{
    const left=(it.x+it.w/2)<20;
    const tx=left?1.1:38.9, anchor=left?'start':'end';
    const px=left?it.x+it.w*0.25:it.x+it.w*0.75, py=it.y+it.h*0.35;
    const side=left?'left':'right'; let ty=Math.max(5.2,Math.min(26.5,py)); ty=Math.max(ty,lastTy[side]+1.55); lastTy[side]=ty;
    const elbowX=left?bx-1.15:bx+bw+1.15;
    s+=`<path d="M${f(px)},${f(py)} L${f(elbowX)},${f(ty+0.25)} L${f(left?tx+3.4:tx-3.4)},${f(ty+0.25)}" fill="none"/>
        <circle cx="${f(px)}" cy="${f(py)}" r="0.09" fill="${INK}"/>
        <text x="${f(tx)}" y="${f(ty)}" text-anchor="${anchor}" stroke="none" font-weight="600">${LEADER_NAMES[it.type]||it.type}</text>`;
  });
  return s+'</g>';
}
function levelMarkers(){
  const p=S.project,{bx,bw,top}=building(); let s=`<g font-family="${SANS}" font-size="0.6" fill="${INK}" stroke="${INK}" stroke-width="0.035">`;
  for(let i=0;i<=p.floors+1;i++){
    const y=GROUND-(GROUND-top)*i/(p.floors+1);
    const m=(i*p.floorH*0.3048).toFixed(2);
    const label=i===p.floors+1?`+${(p.totalHeightM||((p.floors+1)*p.floorH*0.3048)).toFixed(2)}m (Roof)`:`+${m}m`;
    s+=`<line x1="${f(bx+bw+0.3)}" y1="${f(y)}" x2="38.9" y2="${f(y)}" stroke-dasharray="0.5 0.3" opacity="0.65"/>
        <path d="M38.55,${f(y)} l0.32,-0.42 h-0.64 Z" fill="${INK}"/>
        <text x="38.9" y="${f(y-0.55)}" text-anchor="end" stroke="none">${label}</text>`;
  }
  s+=`<text x="38.9" y="${f(GROUND+0.85)}" text-anchor="end" stroke="none">G.L. ±0'-0"</text>`;
  return s+'</g>';
}
function gridBubbles(){
  const {bx,bw,top}=building(); let s=`<g font-family="${SANS}" font-size="0.66" fill="${INK}" stroke="${INK}" stroke-width="0.04">`;
  [bx,bx+bw/2,bx+bw].forEach((x,i)=>{
    s+=`<line x1="${f(x)}" y1="2.15" x2="${f(x)}" y2="${f(GROUND)}" stroke-dasharray="0.7 0.35" opacity="0.4"/>
        <circle cx="${f(x)}" cy="1.72" r="0.42" fill="#f8f2e2"/><text x="${f(x)}" y="1.95" text-anchor="middle" stroke="none">${i+1}</text>`;});
  ['D','C','B','A'].forEach((L,i)=>{
    const y=top+(GROUND-top)*i/3;
    s+=`<line x1="1.9" y1="${f(y)}" x2="38.4" y2="${f(y)}" stroke-dasharray="0.7 0.35" opacity="0.32"/>
        <circle cx="1.45" cy="${f(y)}" r="0.42" fill="#f8f2e2"/><text x="1.45" y="${f(y+0.23)}" text-anchor="middle" stroke="none">${L}</text>`;});
  return s+'</g>';
}
function titleBlock(){
  const p=S.project;
  return `<g font-family="${SANS}" fill="${INK}">
   <rect x="0.7" y="30.15" width="38.6" height="3.15" fill="#fbf7ea" stroke="${INK}" stroke-width="0.07"/>
   <line x1="0.7" y1="31.0" x2="39.3" y2="31.0" stroke="${INK}" stroke-width="0.04"/>
   <line x1="13.5" y1="30.15" x2="13.5" y2="33.3" stroke="${INK}" stroke-width="0.04"/>
   <line x1="26.5" y1="30.15" x2="26.5" y2="33.3" stroke="${INK}" stroke-width="0.04"/>
   <line x1="33.8" y1="30.15" x2="33.8" y2="33.3" stroke="${INK}" stroke-width="0.04"/>
   <text x="1.15" y="30.78" font-family="${SERIF}" font-size="0.95" font-style="italic">PopFacade</text>
   <text x="1.15" y="32.05" font-size="0.58" letter-spacing="0.14">DESIGN STUDIO</text>
   <text x="1.15" y="32.85" font-size="0.55">2D ELEVATION · ${esc(p.facing.toUpperCase())} FACING</text>
   <text x="20" y="32.25" text-anchor="middle" font-size="1.05" font-weight="700" letter-spacing="0.16">${esc((p.sheetTitle||'FRONT ELEVATION').toUpperCase())}</text>
   <text x="20" y="30.78" text-anchor="middle" font-size="0.58">${esc(p.name.toUpperCase())}</text>
   <text x="26.95" y="30.72" font-size="0.5">CLIENT:</text>
   <text x="26.95" y="31.75" font-size="${(p.client||'').length>12?0.58:0.82}" font-weight="700">${esc((p.client||'—').toUpperCase())}</text>
   <text x="26.95" y="32.95" font-size="0.48">SCALE ${esc(p.scale||'1:100')} · DIMENSIONS IN INCHES</text>
   <text x="34.2" y="30.72" font-size="0.5">DRAWING NO:</text>
   <text x="36.55" y="32.15" text-anchor="middle" font-size="1.35" font-weight="800">${esc(p.drawing||'A-01')}</text>
  </g>`;
}
function detailCallouts(){
  if(!S.project.detail) return '';
  let s=`<g font-family="${SANS}" font-size="0.56" fill="${INK}" stroke="${INK}" stroke-width="0.04">`;
  // Detail A: circular facade section (arc + wall layers)
  s+=`<rect x="33.2" y="6.2" width="5.9" height="7.6" fill="#fbf7ea"/>
      <path d="M34.2,12.8 L34.2,8.2 Q34.2,7.0 35.6,7.0 L38.2,7.0" fill="none" stroke-width="0.09"/>
      <path d="M34.75,12.8 L34.75,8.6 Q34.75,7.6 35.9,7.6 L38.2,7.6" fill="none"/>
      <path d="M35.3,12.8 L35.3,9.0 Q35.3,8.2 36.2,8.2 L38.2,8.2" fill="none" stroke-dasharray="0.35 0.22"/>
      ${hatch(34.2,10.5,1.1,2.3,'detA',0.4,0.14)}
      <text x="36.15" y="13.35" text-anchor="middle" stroke="none" font-weight="700">DETAIL 'A':</text>
      <text x="36.15" y="13.95" text-anchor="middle" stroke="none">CIRCULAR FACADE</text>
      <text x="36.15" y="14.5" text-anchor="middle" stroke="none">SECTION</text>`;
  // Detail B: curved RCC corner
  s+=`<rect x="33.2" y="15.4" width="5.9" height="7.4" fill="#fbf7ea"/>
      <path d="M34.4,21.6 L34.4,18.2 Q34.4,16.4 36.2,16.4 L38.4,16.4" fill="none" stroke-width="0.11"/>
      <path d="M35.15,21.6 L35.15,18.7 Q35.15,17.2 36.6,17.2 L38.4,17.2" fill="none"/>
      <circle cx="35.5" cy="18.6" r="0.11" fill="${INK}"/><circle cx="36.6" cy="17.55" r="0.11" fill="${INK}"/>
      <text x="36.15" y="22.25" text-anchor="middle" stroke="none" font-weight="700">DETAIL 'B': CURVED</text>
      <text x="36.15" y="22.8" text-anchor="middle" stroke="none">R.C.C. CORNER SECTION</text>`;
  return s+'</g>';
}
function carOutline(x,y,w){
  const h=w*0.34;
  return `<g fill="#f4f1e8" stroke="${INK}" stroke-width="0.055">
   <path d="M${f(x)},${f(y)} L${f(x+w*0.06)},${f(y-h*0.42)} Q${f(x+w*0.10)},${f(y-h*0.55)} ${f(x+w*0.24)},${f(y-h*0.58)}
     L${f(x+w*0.38)},${f(y-h*0.92)} Q${f(x+w*0.44)},${f(y-h)} ${f(x+w*0.58)},${f(y-h)}
     L${f(x+w*0.74)},${f(y-h*0.98)} Q${f(x+w*0.82)},${f(y-h*0.96)} ${f(x+w*0.88)},${f(y-h*0.62)}
     L${f(x+w*0.98)},${f(y-h*0.5)} Q${f(x+w*1.02)},${f(y-h*0.34)} ${f(x+w)},${f(y)} Z"/>
   <path d="M${f(x+w*0.42)},${f(y-h*0.6)} L${f(x+w*0.5)},${f(y-h*0.9)} L${f(x+w*0.62)},${f(y-h*0.9)} L${f(x+w*0.62)},${f(y-h*0.6)} Z" fill="#cfd8da"/>
   <path d="M${f(x+w*0.66)},${f(y-h*0.6)} L${f(x+w*0.66)},${f(y-h*0.9)} L${f(x+w*0.76)},${f(y-h*0.88)} L${f(x+w*0.84)},${f(y-h*0.6)} Z" fill="#cfd8da"/>
   <circle cx="${f(x+w*0.24)}" cy="${f(y)}" r="${f(h*0.30)}" fill="#2c2c30"/><circle cx="${f(x+w*0.24)}" cy="${f(y)}" r="${f(h*0.15)}" fill="#d8d8d8"/>
   <circle cx="${f(x+w*0.80)}" cy="${f(y)}" r="${f(h*0.30)}" fill="#2c2c30"/><circle cx="${f(x+w*0.80)}" cy="${f(y)}" r="${f(h*0.15)}" fill="#d8d8d8"/>
   <line x1="${f(x+w*0.06)}" y1="${f(y-h*0.34)}" x2="${f(x+w*0.96)}" y2="${f(y-h*0.34)}" stroke-width="0.035"/></g>`;
}
function humanFigure(x,yBase,h=3.4){
  return `<g stroke="${INK}" fill="${INK}" opacity="0.82">
   <circle cx="${f(x)}" cy="${f(yBase-h)}" r="${f(h*0.058)}"/>
   <path d="M${f(x)},${f(yBase-h*0.9)} L${f(x)},${f(yBase-h*0.45)} M${f(x)},${f(yBase-h*0.78)} L${f(x-h*0.16)},${f(yBase-h*0.52)}
     M${f(x)},${f(yBase-h*0.78)} L${f(x+h*0.16)},${f(yBase-h*0.55)}
     M${f(x)},${f(yBase-h*0.45)} L${f(x-h*0.13)},${f(yBase)} M${f(x)},${f(yBase-h*0.45)} L${f(x+h*0.14)},${f(yBase)}"
     stroke-width="${f(h*0.055)}" fill="none" stroke-linecap="round"/></g>`;
}
function host(){
  const p=S.project, v=S.view, {bw,bx,total,top}=building();
  const technical = v.mode==='technical';
  const bgs={day:['#bfe3f5','#eaf6fb','#fff6e8'],sunset:['#ffd9a8','#ffb9d6','#fff1d6'],
             white:['#ffffff','#ffffff','#f7f7f7'],blueprint:['#123a6d','#16457f','#0d2c54'],
             sketch:['#fdfcf7','#fdfcf7','#f8f4ea'],sheet:['#f8f2e1','#f6efe0','#f1e7d0']};
  const bg=bgs[v.bg]||bgs.sheet, sunX=4+(v.sun-8)/10*32, sunY=3.4+Math.abs(v.sun-13)*0.28;
  let s=`<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset=".55" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></linearGradient>
    <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(p.wall,0.05)}"/><stop offset=".78" stop-color="${p.wall}"/><stop offset="1" stop-color="${shade(p.wall,-0.20)}"/></linearGradient>
    <linearGradient id="sunshade" x1="${v.sun<13?1:0}" y1="0" x2="${v.sun<13?0:1}" y2="0">
      <stop offset="0" stop-color="#3c3a36" stop-opacity="${v.shadow/100*0.20}"/><stop offset=".55" stop-color="#3c3a36" stop-opacity="0"/></linearGradient>
    <filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0.05"/></filter>
  </defs>
  <rect x="0" y="0" width="40" height="34" fill="url(#sky)"/>`;
  if(technical){
    // aged paper speckle + sheet border (double rule)
    for(let i=0;i<130;i++){const px=(Math.sin(i*37.7)*43758.5)%1, py=(Math.sin(i*91.3)*24634.6)%1;
      s+=`<circle cx="${f(Math.abs(px)*39.4+0.3)}" cy="${f(Math.abs(py)*33.4+0.3)}" r="0.035" fill="#b8a888" opacity="0.35"/>`;}
    s+=`<rect x="0.35" y="0.35" width="39.3" height="33.3" fill="none" stroke="${INK}" stroke-width="0.09"/>
        <rect x="0.62" y="0.62" width="38.76" height="32.76" fill="none" stroke="${INK}" stroke-width="0.035"/>`;
  } else if(v.mode==='sketch'){
    s+=`<path d="M3,3.2 Q6,0.7 13,1.1 Q22,0.2 29,1.4 Q37,1.8 37.6,6 Q38.4,11 35.5,13.4 Q30,15.4 22,14.6 Q12,15.8 6.5,13.6 Q1.8,11.5 2.2,7 Q2.4,4.6 3,3.2 Z" fill="#b9d4da" opacity="0.7"/>`;
  } else if(v.bg!=='white'&&v.bg!=='blueprint'&&v.bg!=='sheet'){
    s+=`<circle cx="${f(sunX)}" cy="${f(sunY)}" r="1.5" fill="#fff3c4" opacity=".92"/>`;
  }
  // flanking ink trees (behind building)
  s+=tree(2.9,GROUND,11,5,4.4)+tree(37.3,GROUND,10,9,4.2);
  // host building: sepia/grey value wall, concrete speckle, hatched right return
  s+=`<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(GROUND-top)}" fill="url(#wallg)"/>`;
  s+=patternFill('concrete',bx,top,bw,GROUND-top,p.wall,'hostwall',0.55);
  s+=`<rect x="${f(bx+bw-0.85)}" y="${f(top)}" width=".85" height="${f(GROUND-top)}" fill="${shade(p.wall,-0.30)}" opacity="0.85"/>`;
  s+=hatch(bx+bw-0.85,top,0.85,GROUND-top,'hostret',0.42,0.15);
  for(let i=1;i<=p.floors;i++){ const y=GROUND-i*(GROUND-top)/(p.floors+1);
    s+=`<rect x="${f(bx-0.25)}" y="${f(y)}" width="${f(bw+0.5)}" height=".42" fill="${shade(p.accent,-0.05)}"/>
        <line x1="${f(bx-0.3)}" y1="${f(y)}" x2="${f(bx+bw+0.3)}" y2="${f(y)}" stroke="${INK}" stroke-width="0.07"/>
        <rect x="${f(bx)}" y="${f(y+.42)}" width="${f(bw)}" height="${f(.55*v.shadow/70)}" fill="#3c3a36" opacity="${0.14*v.shadow/70}"/>`; }
  // parapet band
  s+=`<rect x="${f(bx-0.2)}" y="${f(top)}" width="${f(bw+0.4)}" height=".5" fill="${shade(p.accent,0.05)}"/>
      <line x1="${f(bx-0.25)}" y1="${f(top)}" x2="${f(bx+bw+0.25)}" y2="${f(top)}" stroke="${INK}" stroke-width="0.09"/>`;
  s+=`<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(GROUND-top)}" fill="url(#sunshade)"/>`;
  s+=ink(bx,top,bw,GROUND-top,0.075);
  s+=dapple(bx+bw*0.55,top+2,bw*0.45,GROUND-top-3,23);
  // ground, paving, hedges
  s+=`<line x1="0.7" y1="${GROUND}" x2="39.3" y2="${GROUND}" stroke="${INK}" stroke-width="0.09"/>
      <polygon points="6,${GROUND} 34,${GROUND} 37.5,30.1 2.5,30.1" fill="#efe8d6"/>`;
  for(let i=0;i<10;i++){const gx=7+i*2.9;
    s+=`<line x1="${f(gx)}" y1="${f(GROUND+0.12)}" x2="${f(gx+(gx-20)*0.10)}" y2="30.0" stroke="#b8ac92" stroke-width="0.04"/>`;}
  s+=`<line x1="4.5" y1="29.55" x2="35.5" y2="29.55" stroke="#b8ac92" stroke-width="0.04"/>`;
  s+=hedge(0.9,GROUND-2.4,4.6,2.4,41)+hedge(34.6,GROUND-2.4,4.5,2.4,43);
  if(technical){
    s+=gridBubbles();
    if(v.dims){
      const segs=p.plot>=28?[0.233,0.333,0.233,0.201]:[0.3,0.4,0.3];
      s+=dimChainH(bx,bx+bw,3.15,segs);
      s+=dimChainH(bx,bx+bw,2.35,[1]);
      s+=dimChainV(bx-1.55,top,GROUND,Array.from({length:p.floors+1},()=>1/(p.floors+1)));
      s+=dimChainH(bx,bx+bw,29.95,[1],'ft');
    }
    s+=levelMarkers()+leaders()+detailCallouts()+titleBlock();
  }
  if(S.refImg && S.refOp>0) s+=`<image href="${S.refImg}" x="2" y="1" width="36" height="32" opacity="${S.refOp/100}" preserveAspectRatio="xMidYMid meet"/>`;
  if(v.grid){ s+='<g stroke="#ff2e88" stroke-width=".025" opacity=".35">';
    for(let x=0;x<=40;x+=2) s+=`<line x1="${x}" y1="0" x2="${x}" y2="34"/>`;
    for(let y=0;y<=34;y+=2) s+=`<line x1="0" y1="${y}" x2="40" y2="${y}"/>`; s+='</g>'; }
  if(!technical && v.dims){ const ftIn=n=>`${Math.floor(n)}'-${Math.round((n%1)*12)}"`;
    s+=`<g stroke="#c4005f" stroke-width=".045" fill="#c4005f" font-size=".72" font-family="${SANS}" font-weight="700">
    <line x1="${f(bx)}" y1="32.6" x2="${f(bx+bw)}" y2="32.6"/>
    <text x="${f(20-1.4)}" y="32.2" stroke="none">${p.plot}'-0" PLOT · ${esc(p.facing.toUpperCase())} FACING</text>
    <text x="${f(bx)}" y="1.7" stroke="none" font-size=".85">FRONT ELEVATION — ${esc(p.name.toUpperCase())} · ${ftIn(total)}</text></g>`; }
  if(measurePts.length){ s+='<g stroke="#c4005f" fill="#c4005f" stroke-width=".07" font-size=".75" font-weight="800" font-family="Inter,sans-serif">';
    measurePts.forEach(pt=>s+=`<circle cx="${pt.x}" cy="${pt.y}" r=".22"/>`);
    if(measurePts.length===2){ const [a,b]=measurePts, d=Math.hypot(b.x-a.x,b.y-a.y)*(S.project.plot/building().bw);
      s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/><text x="${f((a.x+b.x)/2)}" y="${f((a.y+b.y)/2-.4)}" stroke="none">${d.toFixed(1)} ft</text>`; }
    s+='</g>'; }
  return s;
}
const MODE_FILTER={technical:'sepia(.22) saturate(.82) contrast(1.05)',sketch:'saturate(.94) contrast(1.02)',marker:'saturate(1.15) contrast(1.03)',ink:'grayscale(1) contrast(1.25) brightness(1.06)',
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
  const hit=Math.max(0.55,44/pxPerUnit);          // >=44px touch hit area (iPad)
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
  // AutoCAD-style dynamic block grips (single selection): blue grips
  if(b.single>=0){ const it=S.items[b.single], e=byId[it.type], gs=Math.max(0.34,17/pxPerUnit);
    const grip=(kind,x,y,shape,title)=>`<g class="dyn-grip" data-grip="${kind}"><title>${title}</title>
      <rect class="handle-hit" x="${f(x-hit/2)}" y="${f(y-hit/2)}" width="${f(hit)}" height="${f(hit)}"/>${shape}</g>`;
    const diamond=(x,y)=>`<polygon class="grip-shape" points="${f(x)},${f(y-gs/2)} ${f(x+gs/2)},${f(y)} ${f(x)},${f(y+gs/2)} ${f(x-gs/2)},${f(y)}"/>`;
    (e.dyn||[]).forEach((pr,gi)=>{
      const gx=b.x+b.w*(0.72+gi*0.14), gy=b.y+b.h*(0.32+gi*0.3);
      h+=grip('stretch:'+pr.key,gx,gy,diamond(gx,gy),`Stretch grip — drag: ${pr.label} (${it.dyn?.[pr.key]??pr.def})`); });
    if(e.states?.length) h+=grip('visibility',b.x+gs,b.y+gs,
      `<polygon class="grip-shape vis" points="${f(b.x+gs-gs/2)},${f(b.y+gs-gs/2)} ${f(b.x+gs+gs/2)},${f(b.y+gs)} ${f(b.x+gs-gs/2)},${f(b.y+gs+gs/2)}"/>`,
      `Visibility grip — click: ${it.state||e.states[0]} → next state`);
    h+=grip('flip',b.x+gs,b.y+b.h-gs,
      `<circle class="grip-shape" cx="${f(b.x+gs)}" cy="${f(b.y+b.h-gs)}" r="${f(gs/2)}"/><text class="grip-glyph" x="${f(b.x+gs)}" y="${f(b.y+b.h-gs)}" font-size="${f(gs*0.85)}">⇋</text>`,
      'Flip grip — click to flip horizontally');
    const ax=b.cx, ay=b.y+b.h+rotOff*0.72;
    h+=grip('array',ax,ay,
      `<rect class="grip-shape" x="${f(ax-gs/2)}" y="${f(ay-gs/2)}" width="${f(gs)}" height="${f(gs)}"/><text class="grip-glyph" x="${f(ax)}" y="${f(ay)}" font-size="${f(gs*0.8)}">▦</text>`,
      `Array grip — drag sideways: repeat count ×${it.arrayN||1}`);
    h+=`<g transform="translate(${f(ax+gs)} ${f(ay+gs*0.32)}) scale(${b.flipX} ${b.flipY})"><text class="grip-label" x="0" y="0" font-size="${f(fs*0.82)}">×${it.arrayN||1}${e.states?.length?' · '+esc(it.state||e.states[0]):''}</text></g>`;
  }
  // live size label (counter-flip so text reads correctly)
  h+=`<g transform="translate(${f(b.cx)} ${f(b.y-rotOff-fs*0.95)}) scale(${b.flipX} ${b.flipY})">
      <rect class="size-pill" x="${f(-lw/2)}" y="${f(-fs*0.78)}" width="${f(lw)}" height="${f(fs*1.3)}" rx="${f(fs*0.5)}"/>
      <text class="size-label" x="0" y="${f(fs*0.24)}" font-size="${f(fs)}">${label}</text></g>`;
  return h+'</g>';
}

/* Depth Off = flat pure 2D: no cast shadows, recess shading, glow or
   gradient/pattern depth. Colours + linework stay. Exports use render(),
   so PNG/SVG/PDF/DXF-sheet/colourways all respect the switch. */
function flattenSvg(s){
  const colourOf={};
  s.replace(/<linearGradient id="([^"]+)"[^>]*>([\s\S]*?)<\/linearGradient>/g,(m,id,inner)=>{
    const stops=[...inner.matchAll(/stop-color="([^"]+)"/g)].map(x=>x[1]);
    colourOf[id]=stops[Math.floor(stops.length/2)]||'#e8dcc2';return m;});
  s.replace(/<pattern id="([^"]+)"[^>]*>([\s\S]*?)<\/pattern>/g,(m,id,inner)=>{
    if(/-h$/.test(id)){colourOf[id]='none';return m;} // hatch shadow -> gone
    const rect=inner.match(/<rect[^>]*fill="([^"]+)"/);
    colourOf[id]=rect?rect[1]:'#e8dcc2';return m;});
  s=s.replace(/<defs>[\s\S]*?<\/defs>/g,'');
  s=s.replace(/fill="url\(#([^)]+)\)"/g,(m,id)=>'fill="'+(colourOf[id]||'#e8dcc2')+'"');
  // cast/contact shadows + glow pools
  s=s.replace(/<(polygon|rect|circle|ellipse|path)\b[^>]*fill="#3c3a36"[^>]*\/>/g,'');
  s=s.replace(/<circle\b[^>]*fill="#(ffe2ae|fff0c4|ffe9bd)"[^>]*opacity="0\.[0-5][^"]*"[^>]*\/>/g,'');
  s=s.replace(/<ellipse\b[^>]*fill="#6d7a66"[^>]*\/>/g,''); // dapple shade
  return s;
}
function render(){
  const v=S.view;
  const els=S.items.map((it,i)=>{ if(it.hidden) return ''; const e=byId[it.type]; if(!e) return '';
    const p={...it,id:'el'+it.uid,depth:v.depthOff?0:Math.round(it.depth*v.depthScale/100)};
    const cx=it.x+it.w/2, cy=it.y+it.h/2;
    const copies=Array.from({length:Math.max(1,it.arrayN||1)},(_,k)=>
      k===0?e.draw(p):`<g transform="translate(${f(k*(it.w+0.5))} 0)" opacity="0.92">${e.draw({...p,id:p.id+'a'+k,x:it.x})}</g>`).join('');
    return `<g class="el ${selected.has(i)?'sel':''}" data-i="${i}" opacity="${it.opacity??1}"
      transform="translate(${f(cx)} ${f(cy)}) rotate(${it.rot||0}) scale(${it.flipX||1} ${it.flipY||1}) translate(${f(-cx)} ${f(-cy)})">${copies}
      <rect class="selbox" x="${it.x-.18}" y="${it.y-.18}" width="${it.w+.36}" height="${it.h+.36}" fill="transparent"/>
      ${v.labels?`<text x="${it.x}" y="${f(it.y-.3)}" font-size=".55" font-weight="700" fill="#c4005f" font-family="Inter,sans-serif">${esc(it.label||e.name)}</text>`:''}
      </g>`; }).join('');
  const vw=40/v.zoom, vh=34/v.zoom, vx=20-vw/2+v.panX, vy=17-vh/2+v.panY;
  let inner=`${host()}${els}${v.car?carOutline(building().bx+building().bw-6.9,GROUND-0.12,6.4):''}${v.human?humanFigure(building().bx+building().bw*0.40,GROUND,2.9):''}`;
  if(v.depthOff)inner=flattenSvg(inner);
  $('stage').innerHTML=`<svg id="sheet" viewBox="${f(vx)} ${f(vy)} ${f(vw)} ${f(vh)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PopFacade elevation">
    <g style="filter:${v.depthOff?'none':(MODE_FILTER[v.mode]||MODE_FILTER.sketch)}" ${(!v.depthOff&&(v.mode==='sketch'||v.mode==='technical'))?'filter="url(#wc)"':''}>${inner}</g>${selectionOverlay()}</svg>`;
  const db=$('depthBtn');if(db){db.textContent='Depth: '+(v.depthOff?'Off':'On');db.classList.toggle('on',!!v.depthOff);}
  $('zoomVal').textContent=Math.round(v.zoom*100)+'%';
  $('stageTitle').textContent=S.project.name;
  document.querySelectorAll('[data-view]').forEach(b=>{ const k=b.dataset.view;
    if(['grid','snap','dims','labels','measure','car','human','leaders'].includes(k)) b.classList.toggle('on',!!v[k]); });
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
  const move=e2=>{ if(pinchActive)return;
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

function startGripDrag(svg,ev,kind,pt){
  const b=selBBox(); if(!b||b.single<0) return;
  const it=S.items[b.single], e=byId[it.type];
  if(it.locked){ status('That element is locked — unlock it in the Inspector.'); return; }
  ev.preventDefault(); ev.stopPropagation();
  if(kind==='visibility'){ pushHistory(); const st=e.states||[];
    it.state=st[(st.indexOf(it.state)+1)%st.length]; status(`${e.name} visibility: ${it.state}`); render(); return; }
  if(kind==='flip'){ pushHistory(); it.flipX=-(it.flipX||1); status(`${e.name} flipped ⇋`); render(); return; }
  const startPt={...pt}; let changed=false;
  const pr=kind.startsWith('stretch:')?(e.dyn||[]).find(x=>x.key===kind.slice(8)):null;
  const startVal=pr?(it.dyn?.[pr.key]??pr.def):(it.arrayN||1);
  const move=e2=>{ if(pinchActive)return; const q=svgPt(svg,e2); let dx=q.x-startPt.x;
    if(b.rot){ const rad=-b.rot*Math.PI/180; dx=dx*Math.cos(rad)-(q.y-startPt.y)*Math.sin(rad); }
    dx*=b.flipX;
    if(pr){ let v=startVal+dx/Math.max(1,b.w)*(pr.max-pr.min);
      v=Math.min(pr.max,Math.max(pr.min,Math.round(v/pr.step)*pr.step));
      v=Math.round(v*100)/100;
      if(v===(it.dyn?.[pr.key]??pr.def)&&!changed) return;
      if(!changed){pushHistory();changed=true;}
      it.dyn={...(it.dyn||dynDefaults(it.type)),[pr.key]:v};
      status(`◆ ${pr.label}: ${v} — dynamic property (Inspector sliders too)`); render(); }
    else if(kind==='array'){ const n=Math.min(6,Math.max(1,Math.round(startVal+dx/1.1)));
      if(n===(it.arrayN||1)&&!changed) return;
      if(!changed){pushHistory();changed=true;}
      it.arrayN=n; status(`▦ Array grip: repeat ×${n}`); render(); } };
  const up=()=>{ removeEventListener('pointermove',move); removeEventListener('pointerup',up);
    removeEventListener('pointercancel',up); if(changed) render(); };
  addEventListener('pointermove',move); addEventListener('pointerup',up);
  addEventListener('pointercancel',up);
}
let pinchActive=false;
function bindDrag(){
  const svg=$('sheet'); if(!svg) return;
  svg.addEventListener('pointerdown',ev=>{
    const pt=svgPt(svg,ev);
    if(S.view.measure){ measurePts.push({x:f(pt.x),y:f(pt.y)}); if(measurePts.length>2) measurePts=[measurePts[2]];
      if(measurePts.length===2) status('Measured — tap again to start a new measurement.'); render(); return; }
    const gripEl=ev.target.closest('[data-grip]');
    if(gripEl){ startGripDrag(svg,ev,gripEl.dataset.grip,pt); return; }
    const handleEl=ev.target.closest('[data-handle]');
    if(handleEl){ startHandleDrag(svg,ev,handleEl.dataset.handle,pt); return; }
    const g=ev.target.closest('g.el');
    if(!g){ if(!ev.shiftKey) selected.clear();
      const start={...pt}, pan={x:S.view.panX,y:S.view.panY};
      const move=e2=>{ if(pinchActive)return; const q=svgPt(svg,e2); S.view.panX=pan.x-(q.x-start.x); S.view.panY=pan.y-(q.y-start.y); render(); };
      const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);};
      addEventListener('pointermove',move); addEventListener('pointerup',up); render(); return; }
    const i=+g.dataset.i;
    if(ev.shiftKey){ selected.has(i)?selected.delete(i):selected.add(i); render(); return; }
    if(!selected.has(i)) selected=new Set([i]);
    const starts=[...selected].map(j=>({j,x:S.items[j].x,y:S.items[j].y}));
    if(starts.some(s=>S.items[s.j].locked)){ render(); status('That element is locked — unlock it in the Inspector.'); return; }
    let moved=false;
    const move=e2=>{ if(pinchActive)return; const q=svgPt(svg,e2); if(!moved){pushHistory();moved=true;}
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
    <div class="insp-cat">${e.cat} · Library → ${e.cat} → ${e.name}${e.variant?`<br>Parametric variant · ${e.style} · ${e.material} · ${e.pattern} · ${e.profile}`:'<br>Hand-built original'}</div>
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
    ${(e.dyn||e.states)?`<div class="dyn-box"><div class="dyn-title">◆ Dynamic Properties (block)</div>
      ${(e.dyn||[]).map(pr=>`<label>${pr.label} <span class="val">${it.dyn?.[pr.key]??pr.def}</span>
        <input type="range" data-dyn="${pr.key}" min="${pr.min}" max="${pr.max}" step="${pr.step}" value="${it.dyn?.[pr.key]??pr.def}"></label>`).join('')}
      ${e.states?`<label>Visibility state<select id="inState">${e.states.map(s=>
        `<option ${s===(it.state||e.states[0])?'selected':''}>${s}</option>`).join('')}</select></label>`:''}
      <label>Array repeat (▦ grip) <span class="val">×${it.arrayN||1}</span>
        <input type="range" id="inArrayN" min="1" max="6" step="1" value="${it.arrayN||1}"></label>
      <p class="hint">On sheet: ◆ stretch grip drags the property · ▶ visibility grip cycles state · ⇋ flip grip · ▦ array grip drags repeat count.</p></div>`
    :`<div class="dyn-box"><div class="dyn-title">◆ Dynamic Properties (block)</div>
      <label>Array repeat (▦ grip) <span class="val">×${it.arrayN||1}</span>
        <input type="range" id="inArrayN" min="1" max="6" step="1" value="${it.arrayN||1}"></label>
      <p class="hint">On sheet: ⇋ flip grip · ▦ array grip drags repeat count. Signature Elements add ◆ stretch + ▶ visibility grips.</p></div>`}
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
  b.querySelectorAll('[data-dyn]').forEach(n=>{ n.addEventListener('focus',pushHistory,{once:true});
    n.addEventListener('input',()=>{ it.dyn={...(it.dyn||dynDefaults(it.type)),[n.dataset.dyn]:+n.value}; render(); }); });
  const stSel=$('inState'); if(stSel) stSel.addEventListener('change',()=>{pushHistory();it.state=stSel.value;render();});
  histOn('inArrayN',v=>it.arrayN=Math.min(6,Math.max(1,+v||1)));
  b.querySelectorAll('[data-mat]').forEach(s=>s.onclick=()=>{pushHistory();it.c1=s.dataset.mat;render();});
  const act=(id,fn)=>{ const n=$(id); if(n) n.onclick=()=>{pushHistory();fn();render();}; };
  act('flipXBtn',()=>it.flipX=-(it.flipX||1)); act('flipYBtn',()=>it.flipY=-(it.flipY||1));
  act('lockBtn',()=>it.locked=!it.locked); act('hideBtn',()=>it.hidden=!it.hidden);
  act('frontBtn',()=>{ const i=[...selected][0]; if(i<S.items.length-1){[S.items[i],S.items[i+1]]=[S.items[i+1],S.items[i]];selected=new Set([i+1]);} });
  act('backBtn',()=>{ const i=[...selected][0]; if(i>0){[S.items[i],S.items[i-1]]=[S.items[i-1],S.items[i]];selected=new Set([i-1]);} });
  b.querySelectorAll('[data-align]').forEach(btn=>btn.onclick=()=>{ pushHistory(); const {bw,bx,top}=building(), a=btn.dataset.align;
    [...selected].forEach(j=>{ const t=S.items[j];
      if(a==='left')t.x=bx; if(a==='center')t.x=20-t.w/2; if(a==='right')t.x=bx+bw-t.w;
      if(a==='top')t.y=top; if(a==='middle')t.y=17-t.h/2; if(a==='bottom')t.y=GROUND-t.h; }); render(); });
  act('arrayBtn',()=>{ const n=Math.min(12,Math.max(1,+$('arrN').value||1)), gap=+$('arrGap').value||0;
    for(let k=1;k<n;k++) S.items.push({...it,uid:++uid,x:it.x+k*(it.w+gap)}); });
  act('copyUpBtn',()=>{ const fh=(30-building().top)/(S.project.floors+1);
    S.items.push({...it,uid:++uid,y:it.y-fh}); selected=new Set([S.items.length-1]); });
  act('dupBtn',()=>{ [...selected].forEach(j=>S.items.push({...S.items[j],uid:++uid,x:S.items[j].x+.75,y:S.items[j].y+.75}));
    selected=new Set([S.items.length-1]); });
  act('delBtn',()=>{ S.items=S.items.filter((_,j)=>!selected.has(j)); selected.clear(); });
}
/* ---------- Library / layers / presets ---------- */
/* ---------- v2.2 Library — organised exactly like Facade Studio Pro ----------
   Left-panel tabs (Presets / Elements / Project / Layers, one section at a
   time) + search / favourites / Expand-Collapse row + collapsible category
   accordion (chevron + label + count) + 2-column thumbnail cards with
   name, size and favourite button. Organisation copied; PopFacade element
   designs/names/artwork stay unique. Core categories (Facade order +
   Signature) sum to 5,000; approved new categories follow as collections
   (their elements also appear in a core category — labelled in the UI).
   Each open category infinite-scrolls: "Showing X of Y", auto-loads on
   scroll, plus an obvious Show-more button. Hand-built first, variants
   labelled. */
const LIB_PAGE=48, LIB_MORE=120;
const LIB_SECTIONS=[
  {key:'essentials:boss',label:BOSS_ESSENTIAL_LABEL,kind:'essentials',
    items:BOSS_ESSENTIAL_ITEMS},
  ...CATEGORIES.map(c=>({key:'cat:'+c,label:c,kind:'core',
    items:ELEMENTS.filter(e=>e.cat===c)})),
  ...COLLECTIONS.map(([n])=>({key:'col:'+n,label:n,kind:'collection',
    items:ELEMENTS.filter(e=>inCollection(e,n))})),
];
LIB_SECTIONS.forEach(sec=>{ if(sec.kind==='essentials')return; // curated order
  sec.items.sort((a,b)=>
  (a.variant?1:0)-(b.variant?1:0)||
  String(a.code||a.name).localeCompare(String(b.code||b.name)));});
const libExpanded=new Set(['essentials:boss']); // v2.2: Boss Essentials pinned open first
const libShownMap={}; let libFavOnly=false, libObserver=null;
const fmtN=n=>n.toLocaleString('en-IN');
function libQuery(){ return ($('libSearch')?.value||'').trim().toLowerCase(); }
function libSectionItems(sec){
  const q=libQuery();
  if(!q&&!libFavOnly)return sec.items;
  const catMatches=q&&sec.label.toLowerCase().includes(q);
  return sec.items.filter(e=>{
    if(libFavOnly&&!S.favs.includes(e.id))return false;
    if(!q||catMatches)return true;
    return e.name.toLowerCase().includes(q)||e.id.toLowerCase().includes(q)||
      e.cat.toLowerCase().includes(q)||(e.code||'').toLowerCase().includes(q)||
      (e.style||'').toLowerCase().includes(q)||(e.material||'').toLowerCase().includes(q)||
      (e.pattern||'').toLowerCase().includes(q)||(e.profile||'').toLowerCase().includes(q)||
      (e.variant?'variant parametric':'hand-built original curated').includes(q)||
      ((BOSS_ESSENTIAL_META[e.id]?.group+' '+BOSS_ESSENTIAL_META[e.id]?.why+' boss essentials use every time').toLowerCase().includes(q));
  });
}
/* Card thumbnail. Hand-built: real true-depth drawing. Variant: light
   designed palette/pattern/profile preview (real draw is ~16 KB/card —
   thousands would freeze an iPad; labelled variant on the card). */
function libThumb(e,secKey){
  if(!e.variant){
    try{
      const pad=.9,vw=e.w+pad*2,vh=e.h+pad*2;
      const s=e.draw({id:'th-'+secKey.replace(/[^a-z0-9]/gi,'')+'-'+e.id,
        x:pad,y:pad,w:e.w,h:e.h,depth:e.depth,c1:e.c1,c2:e.c2,
        dyn:dynDefaults(e.id),state:e.states?.[0]||''});
      if(!s.includes('NaN'))
        return `<svg class="lib-thumb" viewBox="0 0 ${f(vw)} ${f(vh)}" aria-hidden="true"><rect width="${f(vw)}" height="${f(vh)}" fill="#f8f2e1"/>${s}</svg>`;
    }catch(err){}
  }
  const c1=e.c1||'#f2ecdd',c2=e.c2||'#8a5a33',pat=e.pattern||'';
  let motif='';
  if(/jaali|perforated/i.test(pat))for(let i=0;i<6;i++)motif+=`<circle cx="${18+i*13}" cy="13" r="3.4" fill="${shade(c2,-.3)}"/><circle cx="${18+i*13}" cy="13" r="1.5" fill="#f8f2e1"/>`;
  else if(/checker/i.test(pat))for(let i=0;i<6;i++)motif+=`<rect x="${12+i*13}" y="8" width="11" height="10" fill="${i%2?c2:shade(c2,.55)}"/>`;
  else if(/arch/i.test(pat))for(let i=0;i<4;i++)motif+=`<path d="M${16+i*19} 18 V13 A6 6 0 0 1 ${28+i*19} 13 V18 Z" fill="${c2}"/>`;
  else if(/diamond|chevron|x-cross|lattice|diagonal/i.test(pat))for(let i=0;i<5;i++)motif+=`<path d="M${14+i*16} 18 L${22+i*16} 8 L${30+i*16} 18" fill="none" stroke="${c2}" stroke-width="2.4"/>`;
  else if(/wave/i.test(pat))motif=`<path d="M12 13 q10 -7 20 0 q10 7 20 0 q10 -7 20 0 q8 6 16 1" fill="none" stroke="${c2}" stroke-width="2.6"/>`;
  else if(/slat|fluted|groove/i.test(pat))for(let i=0;i<9;i++)motif+=`<rect x="${14+i*8.4}" y="8" width="3.6" height="10" fill="${c2}"/>`;
  else for(let i=0;i<6;i++)motif+=`<rect x="${13+i*13}" y="9" width="9" height="8" fill="none" stroke="${c2}" stroke-width="1.8"/>`;
  const glyph=e.cat==='Windows'?`<rect x="34" y="26" width="32" height="26" fill="#c3d5da" stroke="${shade(c2,-.25)}" stroke-width="2.4"/><line x1="50" y1="26" x2="50" y2="52" stroke="${shade(c2,-.25)}" stroke-width="2"/><line x1="34" y1="39" x2="66" y2="39" stroke="${shade(c2,-.25)}" stroke-width="2"/>`
    :e.cat==='Doors'?`<rect x="40" y="24" width="20" height="32" fill="${shade(c2,-.08)}" stroke="#23211e" stroke-width="1.6"/><circle cx="56" cy="41" r="1.9" fill="#ffd9a0"/>`
    :e.cat==='Balconies'?`<rect x="24" y="24" width="52" height="6" fill="${shade(c1,-.18)}"/><rect x="28" y="32" width="44" height="14" fill="#c3d5da" opacity=".65" stroke="${shade(c2,-.25)}" stroke-width="2"/><rect x="22" y="48" width="56" height="6" fill="${c2}"/>`
    :e.cat==='Gates & Compound'?`<rect x="24" y="28" width="52" height="26" fill="none" stroke="${shade(c2,-.2)}" stroke-width="2.6"/>${[34,44,54,64].map(x=>`<line x1="${x}" y1="28" x2="${x}" y2="54" stroke="${shade(c2,-.2)}" stroke-width="2"/>`).join('')}`
    :`<rect x="32" y="26" width="36" height="26" fill="${shade(c1,-.1)}" stroke="${shade(c2,-.25)}" stroke-width="2.4"/><circle cx="50" cy="39" r="6" fill="${c2}"/>`;
  return `<svg class="lib-thumb var-thumb" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">
    <rect width="100" height="64" fill="#f8f2e1"/>
    <polygon points="14,58 86,58 92,62 20,62" fill="#3c3a36" opacity=".22"/>
    <polygon points="12,8 20,3 88,3 80,8" fill="${shade(c1,.3)}"/>
    <polygon points="80,8 88,3 88,53 80,58" fill="${shade(c1,-.32)}"/>
    <rect x="12" y="8" width="68" height="50" fill="${c1}" stroke="#23211e" stroke-width="1.2"/>
    <rect x="12" y="8" width="68" height="12" fill="${shade(c1,-.07)}"/>${motif}
    <rect x="12" y="52" width="68" height="6" fill="${shade(c2,-.14)}"/>${glyph}</svg>`;
}
function libCard(e,secKey){
  const fav=S.favs.includes(e.id);
  const ess=secKey==='essentials:boss'?BOSS_ESSENTIAL_META[e.id]:null;
  return `<div class="lib-card">
    <button class="lib-item" data-add="${e.id}" aria-label="Add ${esc(e.name)} to elevation">
      ${libThumb(e,secKey)}
      <span class="lib-name">${esc(e.name)}</span>
      <span class="lib-size">${e.w}′ × ${e.h}′ · depth ${e.depth}″</span>
      <span class="lib-badge ${e.variant?'var':'hand'}">${e.variant?'Parametric variant · '+esc(e.code||''):'★ Hand-built original'}</span>
      ${ess?`<span class="lib-why">${esc(ess.why)}</span>`:''}
    </button>
    <button class="fav-btn ${fav?'on':''}" data-fav="${e.id}" aria-pressed="${fav}"
      aria-label="${fav?'Remove':'Add'} ${esc(e.name)} ${fav?'from':'to'} favourites">${fav?'★ Favourite':'☆ Add favourite'}</button>
  </div>`;
}
function libFooter(sec,items,shown){
  const left=items.length-shown;
  return `<div class="lib-showing" data-showing="${sec.key}">Showing ${fmtN(shown)} of ${fmtN(items.length)} ${esc(sec.label)}</div>`+
    (left>0?`<button class="lib-more" data-more="${sec.key}">Show more ${esc(sec.label)} ↓<small>${fmtN(left)} more · or keep scrolling, they load automatically</small></button>
      <div class="lib-sentinel" data-sentinel="${sec.key}" aria-hidden="true"></div>`
    :`<div class="lib-end">✓ All ${fmtN(items.length)} ${esc(sec.label)} shown</div>`);
}
function bindLibCards(root){
  root.querySelectorAll('[data-add]').forEach(btn=>{ if(btn.dataset.bound)return; btn.dataset.bound=1;
    btn.onclick=()=>{ pushHistory();
      const e=byId[btn.dataset.add];
      S.items.push({uid:++uid,type:e.id,x:20-e.w/2,y:15-e.h/2,w:e.w,h:e.h,depth:e.depth,c1:e.c1,c2:e.c2,
        label:'',rot:0,flipX:1,flipY:1,opacity:1,locked:false,hidden:false,
        dyn:dynDefaults(e.id),state:e.states?.[0]||'',arrayN:1});
      selected=new Set([S.items.length-1]); render();
      status(e.name+' added — drag it into place.'); window.__closeSheets?.(); }; });
  root.querySelectorAll('[data-fav]').forEach(btn=>{ if(btn.dataset.bound)return; btn.dataset.bound=1;
    btn.onclick=()=>{ const id=btn.dataset.fav;
      S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[...S.favs,id];
      autosave(); renderLibrary(); }; });
}
function libLoadMore(key,auto){
  if(auto&&document.querySelectorAll('#libList [data-add]').length>1500)return; // DOM cap: Show more still works
  const sec=LIB_SECTIONS.find(s=>s.key===key); if(!sec)return;
  const items=libSectionItems(sec);
  const shown=Math.min(items.length,libShownMap[key]||LIB_PAGE);
  if(shown>=items.length)return;
  const next=Math.min(items.length,shown+LIB_MORE);
  libShownMap[key]=next;
  const grid=document.querySelector(`[data-lib-grid="${CSS.escape(key)}"]`);
  const foot=document.querySelector(`[data-lib-foot="${CSS.escape(key)}"]`);
  if(!grid||!foot){renderLibrary();return;}
  grid.insertAdjacentHTML('beforeend',items.slice(shown,next).map(e=>libCard(e,key)).join(''));
  foot.innerHTML=libFooter(sec,items,next);
  bindLibCards(grid); bindLibFoot(foot); observeLibSentinels();
  const showing=document.querySelector(`[data-showing="${CSS.escape(key)}"]`);
  if(showing)showing.textContent=`Showing ${fmtN(next)} of ${fmtN(items.length)} ${sec.label}`;
}
function bindLibFoot(root){
  root.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>libLoadMore(b.dataset.more));
}
function observeLibSentinels(){
  if(libObserver)libObserver.disconnect();
  if(!('IntersectionObserver' in window))return;
  libObserver=new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting)libLoadMore(en.target.dataset.sentinel,true); });
  },{root:$('left'),rootMargin:'600px 0px'});
  document.querySelectorAll('[data-sentinel]').forEach(n=>libObserver.observe(n));
  /* Jump-to-bottom can overshoot a sentinel (headers below it) — a scroll
     check catches sentinels already passed, not just intersecting ones. */
  const aside=$('left');
  if(aside&&!aside.dataset.libScrollBound){aside.dataset.libScrollBound=1;
    let ticking=false;
    aside.addEventListener('scroll',()=>{ if(ticking)return; ticking=true;
      requestAnimationFrame(()=>{ticking=false;
        const bottom=aside.getBoundingClientRect().bottom+600;
        document.querySelectorAll('[data-sentinel]').forEach(n=>{
          if(n.getBoundingClientRect().top<bottom)
            libLoadMore(n.dataset.sentinel,true); }); }); },
      {passive:true}); }
}
function renderLibrary(reset){
  if(reset)Object.keys(libShownMap).forEach(k=>delete libShownMap[k]);
  const q=libQuery(), filtering=Boolean(q)||libFavOnly;
  const groups=LIB_SECTIONS.map(sec=>({sec,items:libSectionItems(sec)}))
    .filter(g=>!filtering||g.items.length>0);
  const coreTotal=LIB_SECTIONS.filter(s=>s.kind==='core')
    .reduce((a,s)=>a+s.items.length,0);
  const matchCore=groups.filter(g=>g.sec.kind==='core')
    .reduce((a,g)=>a+g.items.length,0);
  $('libCount').innerHTML=filtering
    ? `<strong>${fmtN(matchCore)}</strong> of ${fmtN(coreTotal)} elements match`+
      (q?` “${esc(q)}”`:'')+(libFavOnly?' · favourites only':'')+
      ` — matching categories are open below (collections repeat matches).`
    : `<strong>📌 ${esc(BOSS_ESSENTIAL_LABEL)} (${fmtN(BOSS_ESSENTIAL_ITEMS.length)})</strong> pinned first — repeat-use kit from 81 boss elevations. `+
      `<strong>${fmtN(coreTotal)} elements</strong> in ${CATEGORIES.length} core categories `+
      `(${CATEGORIES.map(c=>{const s=LIB_SECTIONS.find(x=>x.label===c);
        return esc(c)+' '+fmtN(s.items.length);}).join(' · ')})`+
      ` + ${COLLECTIONS.length} new-category collections below. Tap a category to open it.`;
  const favBtn=$('favOnlyBtn');
  if(favBtn){favBtn.classList.toggle('on',libFavOnly);
    favBtn.setAttribute('aria-pressed',String(libFavOnly));
    $('favCount').textContent=fmtN(S.favs.length);}
  const expandBtn=$('expandAllBtn');
  if(expandBtn){
    const allOpen=LIB_SECTIONS.every(s=>libExpanded.has(s.key));
    expandBtn.textContent=allOpen?'Collapse':'Expand';
    expandBtn.style.display=filtering?'none':'';
  }
  let html='', dividerDone=false;
  for(const {sec,items} of groups){
    if(sec.kind==='collection'&&!dividerDone){dividerDone=true;
      html+=`<div class="lib-divider">New categories — collections<small>Approved additions. Elements here also appear in a core category above, so counts overlap — core categories above add up to 5,000.</small></div>`;}
    const open=filtering||libExpanded.has(sec.key);
    const isEss=sec.kind==='essentials';
    const shown=open?(isEss?items.length
      :Math.min(items.length,libShownMap[sec.key]||(filtering?24:LIB_PAGE))):0;
    if(open)libShownMap[sec.key]=shown;
    let body='';
    if(open&&isEss){
      const keep=new Set(items.map(e=>e.id));
      body=`<p class="lib-ess-note">Pinned collection from the G+1–G+4 boss PDF analysis (81 elevation images) — the elements you will use on almost every elevation, grouped by role. These also live in their core categories below, so counts overlap; core categories still add up to 5,000.</p>`+
        BOSS_ESSENTIAL_GROUPS.map(([group])=>{
          const gItems=items.filter(e=>keep.has(e.id)&&BOSS_ESSENTIAL_META[e.id]?.group===group);
          return gItems.length?`<div class="lib-subhead">${esc(group)}<span>${gItems.length}</span></div>
            <div class="lib-grid" data-lib-grid="${sec.key}" data-ess-group="${esc(group)}">${
              gItems.map(e=>libCard(e,sec.key)).join('')}</div>`:'';
        }).join('')+
        `<div data-lib-foot="${sec.key}">${libFooter(sec,items,shown)}</div>`;
    }else if(open){
      body=`<div class="lib-grid" data-lib-grid="${sec.key}">${
          items.slice(0,shown).map(e=>libCard(e,sec.key)).join('')||
          '<p class="hint">No elements match.</p>'}</div>
        <div data-lib-foot="${sec.key}">${libFooter(sec,items,shown)}</div>`;
    }
    html+=`<div class="lib-cat ${sec.kind}">
      <button class="lib-cat-head" data-cat-toggle="${sec.key}" aria-expanded="${open}">
        <span class="lib-chev">${open?'▾':'▸'}</span>
        <span class="lib-cat-label">${isEss?'📌 ':''}${esc(sec.label)}</span>
        <span class="lib-cat-count">${filtering&&items.length!==sec.items.length
          ?fmtN(items.length)+' / '+fmtN(sec.items.length):fmtN(sec.items.length)}</span>
      </button>
      ${body}
    </div>`;
  }
  $('libList').innerHTML=html||`<p class="hint">No elements match “${esc(q)}”.</p>`;
  $('libList').querySelectorAll('[data-cat-toggle]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.catToggle;
    if(libExpanded.has(k))libExpanded.delete(k);else libExpanded.add(k);
    renderLibrary(); });
  bindLibCards($('libList')); bindLibFoot($('libList')); observeLibSentinels();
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

/* v1.0 — 15 NEW presets built from the 100-element catalogue */
const PV10=[
{name:'V1 Courtyard Modern — 30 ft G+2',plot:30,floors:2,items:[
 ['sloped-tile-roof',9,5.2,22,2.6,36,'#a85f36','#7a4a2c'],['pergola-balcony',8,8.2,11,6.4,48,'#a9744f','#f2ecdd'],
 ['arched-keystone-window',20.5,8.4,4.6,6,18,'#e8dcc2','#c3d5da'],['terracotta-baguette',26,8.2,5.5,6.4,12,'#b56545','#c3d5da'],
 ['planter-edge-balcony',8,15.2,11,4.6,40,'#f2ecdd','#6f9163'],['jaali-block-wall',20.5,15.2,5.5,5.2,10,'#e8dcc2','#6f9163'],
 ['diamond-lattice-window',27,15.4,4.5,5,12,'#8a5a33','#c3d5da'],['floating-slab-brow',7.4,20.6,25.6,1,36,'#333338','#8a6a4a'],
 ['double-leaf-carved-door',9,22,6.5,6.4,20,'#8a5a33','#c9a86a'],['shuttered-casement',17,22.4,5.5,5.6,16,'#7a8a6a','#e8dcc2'],
 ['bench-planter',23.5,25.4,8,2.8,24,'#cbb99b','#6f9163'],['wall-lantern-pair',17,21.2,5.5,1.6,12,'#3a3a3e','#ffe2ae']]},
{name:'V2 Glass Villa — 40 ft G+2',plot:40,floors:2,items:[
 ['skylight-ridge',10,5.4,20,2.4,24,'#3a3a3e','#c3d5da'],['double-height-void',7,8.4,8,12.6,54,'#f2ecdd','#c3d5da'],
 ['picture-window-frame',16.2,8.6,9,6,24,'#2e2e33','#c3d5da'],['curved-glass-balcony',26,8.6,8.5,5.6,42,'#f2ecdd','#c9d9dc'],
 ['aluminium-louvre-cladding',16.2,15.2,9,5.6,12,'#8a9296','#3a3a3e'],['corner-balcony-wrap',26,15,8.5,5.8,44,'#f2ecdd','#3a3a3e'],
 ['cantilever-beam-band',6.6,21.4,28,2.2,54,'#4a4a4e','#a9744f'],['sliding-glass-entry',9,23.8,9,4.8,16,'#3a3a3e','#c3d5da'],
 ['fluted-stone-panels',19.5,23.8,6,4.8,8,'#d3c3a5','#8a7a63'],['house-number-totem',27,22.6,2.8,6,16,'#2e2e33','#ff2e88'],
 ['cable-rail-system',16.2,14.2,9,1.6,10,'#3a3a3e','#c9d9dc']]},
{name:'V3 Compact Brick — 23 ft G+1',plot:23,floors:1,items:[
 ['sloped-tile-roof',10,6,20,3,36,'#a85f36','#7a4a2c'],['herringbone-brick',9,9.6,8,7.4,6,'#a85f36','#7a4a2c'],
 ['juliet-balcony',18.2,9.6,6.5,7,18,'#3a3a3e','#c3d5da'],['porthole-cluster',25.5,9.8,5.5,5.5,12,'#3a3a3e','#c3d5da'],
 ['floating-slab-brow',8.4,17.4,23.6,1,36,'#4a4238','#9a6a42'],['arched-timber-door',10,18.8,5,9.4,22,'#7a4a2c','#e8dcc2'],
 ['vent-block-window',16.4,19.4,6.5,5.4,8,'#d8cbb2','#6f9163'],['mosaic-tile-band',23.6,19.4,7.5,3.6,6,'#7fa8ba','#e8dcc2'],
 ['mailbox-niche',23.8,23.6,5,4.4,14,'#e8dcc2','#a9744f'],['low-hedge-compound',8.6,26.8,23,2.2,18,'#6f9163','#e8dcc2']]},
{name:'V4 Arcade Residence — 35 ft G+2',plot:35,floors:2,items:[
 ['parapet-cap-light-slot',8,5.6,24,1.7,6,'#f6f0e2','#e8c48a'],['arch-arcade-bay',8,7.8,13,7.4,42,'#f2ecdd','#a9744f'],
 ['stacked-box-balcony',22.2,7.8,9.5,7.4,48,'#e8dcc2','#a9744f'],['timber-batten-wall',8,15.8,7,6.6,10,'#a9744f','#3a3a3e'],
 ['french-rail-balcony',16,15.8,7,6.6,20,'#2e2e33','#c3d5da'],['oriel-window-box',24.2,15.8,6.5,6.4,42,'#a9744f','#c3d5da'],
 ['floating-slab-brow',7.4,22.8,25.6,1,36,'#333338','#8a6a4a'],['recessed-porch-door',9,24,8.5,4.6,48,'#f2ecdd','#8a5a33'],
 ['board-formed-concrete',19,24,6.5,4.6,8,'#b9bcc0','#6e7276'],['name-plate-monolith',27,23.2,3.4,5.4,18,'#3a3a3e','#c9a86a']]},
{name:'V5 Solar Terrace — 30 ft G+3',plot:30,floors:3,items:[
 ['solar-panel-array',8,5.2,13,3.2,18,'#2e4a66','#7fa8ba'],['roof-garden-deck',22,5.2,10,3.4,30,'#a9744f','#6f9163'],
 ['deep-shade-balcony',8,9,12,6.2,60,'#e8dcc2','#8a5a33'],['slit-window-fins',21.2,9.2,5,6,14,'#3a3a3e','#c3d5da'],
 ['corten-perforated',27,9.2,5.5,6.2,10,'#9a5a36','#c3d5da'],['bridge-balcony',8,15.8,13,4.4,36,'#3a3a3e','#c9d9dc'],
 ['clerestory-band',22.2,16,10.5,2,10,'#3a3a3e','#d8e6ea'],['exposed-frame-grid',22.2,18.6,10.5,5.4,20,'#3a3a3e','#e8dcc2'],
 ['floating-slab-brow',7.4,24.4,25.6,.9,36,'#333338','#8a6a4a'],['sidelight-entry-combo',9,25.6,9.5,3.2,20,'#3a3a3e','#c3d5da'],
 ['rain-chain-feature',27.5,20.6,3.2,7.6,10,'#6e7276','#7fa8ba']]},
{name:'V6 Gatehouse Front — 25 ft G+1',plot:25,floors:1,items:[
 ['gate-canopy-light',8,7,11,3.4,36,'#3a3a3e','#ffe2ae'],['bay-window-hood',20.5,7.4,9.5,6,30,'#f2ecdd','#a9744f'],
 ['laser-cut-gate',8,11,13,6.8,10,'#4a4a4e','#c9a86a'],['arched-pedestrian-gate',22,11.4,5.5,7.6,18,'#3a3a3e','#c9a86a'],
 ['compound-wall-piers',7.6,18.6,25,4.6,20,'#e8dcc2','#a9744f'],['fluted-panel-door',10,23.6,5,4.9,14,'#4a4a4e','#c9a86a'],
 ['picture-window-frame',16.5,23.8,8,4.6,24,'#2e2e33','#c3d5da'],['bench-planter',25.2,25.8,7,2.6,24,'#cbb99b','#6f9163'],
 ['wall-lantern-pair',16.5,22.6,6,1.5,12,'#3a3a3e','#ffe2ae']]},
{name:'V7 Frame House — 32 ft G+2',plot:32,floors:2,items:[
 ['exposed-frame-grid',8,6,12,9,20,'#3a3a3e','#e8dcc2'],['diagonal-brace-frame',21.2,6,10.5,9,24,'#3a3a3e','#c3d5da'],
 ['planter-edge-balcony',8,15.6,12,4.8,40,'#f2ecdd','#6f9163'],['timber-hand-rail',21.2,15.8,10.5,2.2,12,'#a9744f','#3a3a3e'],
 ['clerestory-band',21.2,18.6,10.5,2,10,'#3a3a3e','#d8e6ea'],['floating-slab-brow',7.4,21,25.6,1,36,'#333338','#8a6a4a'],
 ['barn-slider-door',9,22.4,8.5,6.1,18,'#a9744f','#3a3a3e'],['fluted-stone-panels',19,22.4,6,6.1,8,'#d3c3a5','#8a7a63'],
 ['house-number-totem',26.4,22.2,2.8,6.3,16,'#2e2e33','#ff2e88'],['solar-panel-array',14,3.4,12,2.4,18,'#2e4a66','#7fa8ba']]},
{name:'V8 Heritage Revival — 28 ft G+2',plot:28,floors:2,items:[
 ['sloped-tile-roof',9,5.2,22,2.8,36,'#8a4a2c','#5a3a24'],['arched-keystone-window',8.5,8.6,4.8,6.4,18,'#e8dcc2','#c3d5da'],
 ['french-rail-balcony',14.2,8.6,7,6.4,20,'#2e2e33','#c3d5da'],['arched-keystone-window',22.4,8.6,4.8,6.4,18,'#e8dcc2','#c3d5da'],
 ['stone-balustrade',8,15.6,24,2.2,16,'#e8dcc2','#c9b393'],['herringbone-brick',8,18.4,7,5.6,6,'#a85f36','#7a4a2c'],
 ['shuttered-casement',16,18.4,6.5,5.6,16,'#7a8a6a','#e8dcc2'],['jaali-block-wall',23.6,18.4,7,5.6,10,'#e8dcc2','#6f9163'],
 ['double-leaf-carved-door',14.5,24.4,7,4.2,20,'#8a5a33','#c9a86a'],['wall-lantern-pair',8.5,24.6,6,1.8,12,'#3a3a3e','#ffe2ae'],
 ['bench-planter',23,25.8,8.5,2.7,24,'#cbb99b','#6f9163']]},
{name:'V9 Pilotis Studio — 36 ft G+3',plot:36,floors:3,items:[
 ['water-tank-screen',26,4.6,6.5,4.6,24,'#e8dcc2','#6e7276'],['stacked-box-balcony',7,6.2,10,8.6,48,'#e8dcc2','#a9744f'],
 ['buttress-fin-wall',18.2,6.2,9,8.6,42,'#e8dcc2','#8a5a33'],['stair-core-tower',28.4,9.8,5,12.8,36,'#d8cbb2','#3a3a3e'],
 ['curved-glass-balcony',7,15.4,11,5.4,42,'#f2ecdd','#c9d9dc'],['mesh-panel-rail',19.2,15.6,8.5,2.2,10,'#6e7276','#c3d5da'],
 ['clerestory-band',19.2,18.4,8.5,2,10,'#3a3a3e','#d8e6ea'],['pilotis-column-row',7,21.4,20.5,7.1,36,'#e8dcc2','#3a3a3e'],
 ['sliding-glass-entry',10,24.6,9,3.9,16,'#3a3a3e','#c3d5da']]},
{name:'V10 Screen House — 27 ft G+2',plot:27,floors:2,items:[
 ['terracotta-baguette',8,6.2,8,9,12,'#b56545','#c3d5da'],['kinetic-fin-wall',17,6.2,7,7,16,'#a9744f','#c3d5da'],
 ['mashrabiya-geometric-screen',25.2,6.2,7,9,12,'#8a5a33','#c3d5da'],['planter-edge-balcony',17,13.8,7,4.2,40,'#f2ecdd','#6f9163'],
 ['jaali-block-wall',8,15.8,8,6.2,10,'#e8dcc2','#6f9163'],['diamond-lattice-window',25.2,15.8,6,6,12,'#8a5a33','#c3d5da'],
 ['floating-slab-brow',7.4,22.4,25.6,.9,36,'#333338','#8a6a4a'],['louvered-entry-door',10,23.7,5.5,4.8,16,'#6e6252','#c3d5da'],
 ['vent-block-window',17,23.9,6.5,4.4,8,'#d8cbb2','#6f9163'],['outdoor-shower-screen',25,23.4,5,5.1,24,'#a9744f','#7fa8ba']]},
{name:'V11 Corner Plot — 34 ft G+2',plot:34,floors:2,items:[
 ['corner-wrap-window',24,6.4,8.5,8,14,'#3a3a3e','#c3d5da'],['corner-balcony-wrap',8,6.4,11,6,44,'#f2ecdd','#3a3a3e'],
 ['glass-waterfall-corner',20.2,6.4,3.2,11,24,'#7fa8ba','#3a3a3e'],['pergola-balcony',8,13.2,11,6.4,48,'#a9744f','#f2ecdd'],
 ['corten-perforated',24,15.2,8.5,6.4,10,'#9a5a36','#c3d5da'],['floating-slab-brow',7.4,22,25.6,1,36,'#333338','#8a6a4a'],
 ['sidelight-entry-combo',9,23.4,10,5.1,20,'#3a3a3e','#c3d5da'],['mosaic-tile-band',20.5,23.6,11,3.4,6,'#7fa8ba','#e8dcc2'],
 ['name-plate-monolith',28.6,23,3.2,5.5,18,'#3a3a3e','#c9a86a']]},
{name:'V12 Minimal Slab — 24 ft G+1',plot:24,floors:1,items:[
 ['cantilever-beam-band',8,7.4,24,2.6,54,'#4a4a4e','#a9744f'],['picture-window-frame',8.5,10.6,10,6.4,24,'#2e2e33','#c3d5da'],
 ['board-formed-concrete',19.8,10.6,11,6.4,8,'#b9bcc0','#6e7276'],['cable-rail-system',8.5,17.6,22,2,10,'#3a3a3e','#c9d9dc'],
 ['floating-slab-brow',7.6,20.2,24.8,1,36,'#333338','#8a6a4a'],['fluted-panel-door',10,21.6,5.5,7,14,'#4a4a4e','#c9a86a'],
 ['slit-window-fins',17,21.8,5.5,6.6,14,'#3a3a3e','#c3d5da'],['bench-planter',23.6,25.6,8,2.9,24,'#cbb99b','#6f9163'],
 ['house-number-totem',28.6,22.4,2.6,6.1,16,'#2e2e33','#ff2e88']]},
{name:'V13 Terrace Living — 31 ft G+3',plot:31,floors:3,items:[
 ['terrace-shade-sail',8,5,12,4,30,'#f2ecdd','#ff2e88'],['roof-garden-deck',21.2,5.2,11,3.8,30,'#a9744f','#6f9163'],
 ['terraced-step-balcony',8,9.6,11,5.6,54,'#f2ecdd','#6f9163'],['wave-ribbon-balcony',20.2,9.8,12,4.2,42,'#f2ecdd','#9a6a42'],
 ['deep-shade-balcony',8,15.8,11,6,60,'#e8dcc2','#8a5a33'],['oriel-window-box',20.2,14.8,6.5,6.4,42,'#a9744f','#c3d5da'],
 ['perforated-metal-rail',27.4,15.2,5.5,2.2,10,'#4a4a4e','#c9a86a'],['floating-slab-brow',7.4,22.2,25.6,.9,36,'#333338','#8a6a4a'],
 ['recessed-porch-door',9,23.5,8.5,5,48,'#f2ecdd','#8a5a33'],['timber-batten-wall',19,23.5,7,5,10,'#a9744f','#3a3a3e'],
 ['rain-chain-feature',27.6,21.4,3.4,7.1,10,'#6e7276','#7fa8ba']]},
{name:'V14 Compound Villa — 38 ft G+2',plot:38,floors:2,items:[
 ['sculpted-wave-parapet',7,5.4,26,2.2,10,'#f2ecdd','#e8c48a'],['origami-fold-facade',7,8.2,8,7,18,'#e8dcc2','#a85f36'],
 ['curved-glass-balcony',16.2,8.2,10,5.8,42,'#f2ecdd','#c9d9dc'],['sun-path-louvre-fan',27.4,8.2,7,5.6,14,'#a9744f','#c3d5da'],
 ['sliding-slat-gate',7,16.2,14,6,14,'#a9744f','#3a3a3e'],['compound-wall-piers',22.2,17.4,12,4.8,20,'#e8dcc2','#a9744f'],
 ['double-leaf-carved-door',9,22.8,7,5.7,20,'#8a5a33','#c9a86a'],['bay-window-hood',17.5,23,9,5.4,30,'#f2ecdd','#a9744f'],
 ['gate-canopy-light',27.4,22.4,8,3.2,36,'#3a3a3e','#ffe2ae'],['low-hedge-compound',17.5,27,17,1.9,18,'#6f9163','#e8dcc2']]},
{name:'V15 Signature Mix — 40 ft G+3',plot:40,floors:3,items:[
 ['cantilevered-cube-room',7,5.8,8,6.2,60,'#3a3a3e','#c3d5da'],['spiral-stair-tower',28.6,5.8,5.4,13.4,36,'#e8dcc2','#3a3a3e'],
 ['kinetic-fin-wall',16.2,5.8,7,6.6,16,'#a9744f','#c3d5da'],['floating-ring-window',24.2,6.2,4,4,20,'#3a3a3e','#c3d5da'],
 ['wave-ribbon-balcony',7,12.8,12,4.2,42,'#f2ecdd','#9a6a42'],['courtyard-void-frame',20.2,13.2,6,8.8,66,'#f2ecdd','#6f9163'],
 ['moon-gate-portal',7,17.8,6.5,6.2,30,'#b06a3e','#f2ecdd'],['tree-trunk-column-porch',14.2,18.4,7.5,5.6,48,'#7a5a3d','#6f9163'],
 ['zigzag-brick-weave',27.4,20,6.5,6.4,6,'#b06a3e','#7a4a2c'],['sculpted-wave-parapet',7,24.6,20,2.4,10,'#f2ecdd','#e8c48a'],
 ['vertical-bar-rail',7,27.2,20,1.7,10,'#2e2e33','#c9a86a']]},
];


/* v1.1 — Boss Grammar presets (G+1..G+4 analysis: grammar, not copies) */
const PV11=[
{name:'Boss G+1 Hero Box — 30 ft',plot:30,floors:1,items:[
 ['parapet-cap-light-slot',7.6,5.4,24.8,1.6,6,'#f6f0e2','#c9a86a'],
 ['twin-arched-balcony-void',18.2,7.4,13.4,9.4,54,'#f2ecdd','#8a5a33'],
 ['picture-window-frame',8,7.8,7.4,6,24,'#7a2e35','#c3d5da'],
 ['x-groove-column',15.8,7.4,2,9.4,14,'#f2ecdd','#7a2e35'],
 ['x-updown-wall-washer',8.2,14.1,7,2.7,8,'#3a3a3e','#ffe2ae'],
 ['hanging-planter-spill',18.6,16.5,12.6,2.3,20,'#e8dcc2','#6f9163'],
 ['floating-slab-brow',7.2,19.3,25.6,1,36,'#333338','#8a6a4a'],
 ['sliding-slat-gate',8,20.7,12,7.5,14,'#a9744f','#3a3a3e'],
 ['pivot-entry-portal',21,20.7,5.2,7.5,18,'#8a5a33','#333338'],
 ['stepped-reveal-window',27.2,21.2,4,5,14,'#efe9da','#8a5f3d']]},
{name:'Boss G+2 Stacked — 30 ft',plot:30,floors:2,items:[
 ['parapet-cap-light-slot',7.6,5.3,24.8,1.5,6,'#f6f0e2','#c9a86a'],
 ['portal-recess-bay',8,7.2,13,7.6,42,'#24406e','#9a6a42'],
 ['picture-window-frame',22.4,7.6,8.6,5.6,24,'#f2ecdd','#c3d5da'],
 ['circular-cutout-column',21.2,7.2,1.9,14.6,18,'#e8dcc2','#24406e'],
 ['tray-balcony',8,15.2,13,6.4,42,'#f2ecdd','#9a6a42'],
 ['stepped-reveal-window',23.6,14.6,3.4,5.6,14,'#efe9da','#8a5f3d'],
 ['x-updown-wall-washer',27.6,14.4,3.6,5.8,8,'#3a3a3e','#ffe2ae'],
 ['hanging-planter-spill',8.4,21.2,12.2,2,20,'#e8dcc2','#6f9163'],
 ['floating-slab-brow',7.2,23.4,25.6,.9,36,'#333338','#8a6a4a'],
 ['roller-shutter-bay',8,24.6,10.5,3.9,16,'#9aa0a6','#24406e'],
 ['sliding-slat-gate',19.6,24.6,11.4,3.9,14,'#a9744f','#3a3a3e']]},
{name:'Boss G+3 Rental Repeat — 32 ft',plot:32,floors:3,items:[
 ['parapet-cap-light-slot',7.2,5.3,25.6,1.4,6,'#f6f0e2','#c9a86a'],
 ['twin-arched-balcony-void',7.6,7,13.4,5.2,54,'#f2ecdd','#8a5a33'],
 ['picture-window-frame',22.4,7.2,7.6,4.6,24,'#7a8a6a','#c3d5da'],
 ['twin-arched-balcony-void',7.6,12.6,13.4,5.2,54,'#e8e4d2','#7a8a6a'],
 ['picture-window-frame',22.4,12.8,7.6,4.6,24,'#f2ecdd','#c3d5da'],
 ['twin-arched-balcony-void',7.6,18.2,13.4,5.2,54,'#f2ecdd','#8a5a33'],
 ['picture-window-frame',22.4,18.4,7.6,4.6,24,'#7a8a6a','#c3d5da'],
 ['checkerboard-corner-panel',30.6,7,2.4,16.4,10,'#f2ecdd','#5a6a72'],
 ['x-updown-wall-washer',21.8,22.9,8.4,1.6,8,'#3a3a3e','#ffe2ae'],
 ['roller-shutter-bay',7.6,24.2,11,4.3,16,'#9aa0a6','#3a3a3e'],
 ['roller-shutter-bay',19.4,24.2,11,4.3,16,'#8a9296','#7a8a6a']]},
{name:'Boss G+4 Alternating Frame — 36 ft',plot:36,floors:4,items:[
 ['parapet-cap-light-slot',6.8,5.3,26.4,1.3,6,'#f6f0e2','#c9a86a'],
 ['portal-recess-bay',7.2,6.9,12.6,4.4,42,'#f2ecdd','#9a6a42'],
 ['picture-window-frame',21.4,7.1,9.6,4,24,'#7a2e35','#c3d5da'],
 ['portal-recess-bay',7.2,11.6,12.6,4.4,42,'#7a2e35','#c3d5da'],
 ['picture-window-frame',21.4,11.8,9.6,4,24,'#f2ecdd','#c3d5da'],
 ['portal-recess-bay',7.2,16.3,12.6,4.4,42,'#f2ecdd','#9a6a42'],
 ['picture-window-frame',21.4,16.5,9.6,4,24,'#24406e','#c3d5da'],
 ['x-groove-column',20.1,6.9,1.8,14,14,'#f2ecdd','#7a2e35'],
 ['circular-cutout-column',31.6,6.9,1.7,14,18,'#e8dcc2','#24406e'],
 ['hanging-planter-spill',7.6,20.4,12,1.9,20,'#e8dcc2','#6f9163'],
 ['x-updown-wall-washer',21.8,20.6,8.6,1.8,8,'#3a3a3e','#ffe2ae'],
 ['roller-shutter-bay',7.2,22.9,8.2,5.6,16,'#9aa0a6','#3a3a3e'],
 ['roller-shutter-bay',16.2,22.9,8.2,5.6,16,'#8a9296','#7a2e35'],
 ['sliding-slat-gate',25.2,22.9,8,5.6,14,'#a9744f','#3a3a3e']]},
];

const BUILTIN_PRESETS=[
  {name:'Signature 15 — Dynamic Blocks',apply(){S.project={...defaultProject(),name:'Signature 15 — Dynamic Blocks',plot:40,floors:2,floorH:10.5,parapet:2.5,drawing:'S-01',detail:false};S.items=scalePreset(PRESET_D,5.6);
    S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}},
  {name:'Dimensioned 30 ft Sheet (all 15)',apply(){S.project={...defaultProject()};S.items=scalePreset(PRESET_A,10.7); S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}},
  {name:'Sepia 30 ft G+2 Sheet',apply(){S.project={...defaultProject(),name:'Modern 30 Ft Front Elevation',client:'RESIDENTIAL',plot:30,floors:2,floorH:10.5,parapet:2.5,wall:'#f0e8d6',drawing:'A-02',detail:false};S.items=scalePreset(PRESET_B,6.2);
    S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}},
  {name:'Brick Curved Sheet + Details',apply(){S.project={...defaultProject(),name:'No. 123 Residence',client:'NO. 123 RESIDENCE',plot:26,floors:2,floorH:10.5,parapet:2.5,wall:'#f2e8d2',drawing:'CIV-01',detail:true};S.items=scalePreset(PRESET_C,6.2);
    S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}},
  {name:'Compact — 23 ft G+1',apply(){ S.project={...defaultProject(),name:'Compact — 23 ft G+1',plot:23,floors:1};
    S.items=PRESET_A.filter((_,i)=>![1,3,6,9,14].includes(i)).map(a=>{const m=mk(a);m.x=20+(m.x-20)*0.78;m.w*=0.85;return m;}); }},
  ...PV10.map(pv=>({name:pv.name,apply(){S.project={...defaultProject(),name:pv.name,plot:pv.plot,floors:pv.floors,floorH:10.5,parapet:2.5,drawing:'V-01',detail:false};
    S.items=scalePreset(pv.items,5.2);S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}})),
  ...PV11.map(pv=>({name:pv.name,apply(){S.project={...defaultProject(),name:pv.name,plot:pv.plot,floors:pv.floors,floorH:10.5,parapet:2.5,wall:'#f4efe2',accent:'#3a3a3e',drawing:'B-01',detail:false};
    S.items=scalePreset(pv.items,5.2);S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true};}})),
];
let presetShown=40;
function applyGenerated(meta){ const b=buildGeneratedPreset(meta);
  S.project={...defaultProject(),name:'#'+String(meta.index+1).padStart(3,'0')+' G+'+b.floors+' '+meta.style+' '+meta.archetype+' · '+b.plot+' ft',plot:b.plot,floors:b.floors,floorH:10.5,parapet:2.5,
    wall:b.wall,accent:b.accent,drawing:'G-'+String(meta.index+1).padStart(3,'0'),detail:false};
  S.items=scalePreset(b.items,5.2);
  S.view={...S.view,mode:'technical',bg:'sheet',dims:true,labels:false,leaders:true}; }
/* Proper-preset guarantee: no empty/sparse curated preset. If a curated
   composition has <15 elements, fill with lighting/green/signage life. */
function enrichPreset(){
  const {bw,bx,top}=building(), pal={base:S.project.wall||'#f2ecdd',warm:'#a9744f',dark:'#3a3a3e'};
  const fillers=[
    ['hanging-planter-spill',bx+.6,GROUND-2.0,bw*.42,1.5,pal.base,'#6f9163'],
    ['x-updown-wall-washer',bx+bw*.62,GROUND-7.2,bw*.26,3.4,pal.dark,'#ffe2ae'],
    ['house-number-totem',bx+bw-2.2,GROUND-3.6,1.8,3.6,pal.dark,pal.warm],
    ['planter-lip-cascading-green',bx+bw*.08,top+2.2,bw*.5,1.1,pal.base,'#6f8560'],
    ['wall-lantern-pair',bx+bw*.30,GROUND-5.6,bw*.34,1.3,pal.dark,'#ffe2ae'],
    ['bench-planter',bx+bw*.55,GROUND-1.7,bw*.36,1.6,'#cbb99b','#6f9163'],
    ['low-hedge-compound',bx+.3,GROUND-1.15,bw*.55,1.15,'#6f9163',pal.base],
    ['name-plate-monolith',bx+1.0,GROUND-4.4,2.4,4.4,pal.dark,'#c9a86a'],
    ['hanging-planter-spill',bx+bw*.52,top+2.0,bw*.4,1.4,pal.base,'#6f9163'],
  ];
  let i=0;
  while(S.items.length<15&&i<fillers.length){
    const a=fillers[i++];
    if(S.items.some(it=>it.type===a[0]&&Math.abs(it.x-a[1])<1&&Math.abs(it.y-a[2])<1))continue;
    S.items.push(mk([a[0],a[1],a[2],a[3],a[4],byId[a[0]]?.depth||12,a[5],a[6]]));
  }
}
function renderPresets(reset){
  if(reset)presetShown=40;
  const q=($('presetSearch')?.value||'').toLowerCase();
  const fl=$('presetFloors')?.value||'', wd=$('presetWidth')?.value||'';
  const curated=BUILTIN_PRESETS.map((p,i)=>({p,i})).filter(({p})=>!q||p.name.toLowerCase().includes(q));
  const gen=GEN_PRESETS.filter(m=>{
    if(fl&&m.floors!==+fl)return false;
    if(wd){const[a,b]=wd.split('-').map(Number);if(m.plot<a||m.plot>b)return false;}
    if(q&&!m.name.toLowerCase().includes(q))return false;
    return true;});
  const genPage=gen.slice(0,presetShown);
  if($('presetCount'))$('presetCount').textContent=
    curated.length+' curated + '+gen.length+' generated match · showing '+genPage.length+' generated';
  $('presetList').innerHTML=
    (curated.length?'<div class="cat">Curated · 24</div>':'')+
    curated.map(({p,i})=>`<button class="preset-item" data-preset="${i}"><span>${p.name}</span></button>`).join('')
    +(genPage.length?'<div class="cat">Generated · 500 (seeded, editable)</div>':'')+
    genPage.map(m=>`<button class="preset-item" data-genpreset="${m.index}"><span>${m.name}</span></button>`).join('')
    +(gen.length>genPage.length?`<button class="preset-item" id="presetMore"><span>Show more generated (${gen.length-genPage.length} remaining)</span></button>`:'')
    +S.customPresets.map((p,i)=>`<div class="preset-item"><span data-cpreset="${i}" style="cursor:pointer">★ ${esc(p.name)}</span>
      <button class="mini" data-delpreset="${i}">✕</button></div>`).join('');
  const more=$('presetMore');if(more)more.onclick=()=>{presetShown+=80;renderPresets();};
  $('presetList').querySelectorAll('[data-preset]').forEach(n=>n.onclick=()=>{pushHistory();
    BUILTIN_PRESETS[+n.dataset.preset].apply();enrichPreset();selected.clear();syncProjectInputs();render();window.__closeSheets?.();});
  $('presetList').querySelectorAll('[data-genpreset]').forEach(n=>n.onclick=()=>{pushHistory();
    const m=GEN_PRESETS[+n.dataset.genpreset];applyGenerated(m);selected.clear();syncProjectInputs();render();
    status('Generated preset loaded: '+m.name+' — fully editable.');window.__closeSheets?.();});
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

/* ---------- v1.1 Colourway Variants (boss sales method) ---------- */
const COLOURWAYS=[
 {name:'Sage / Cream',base:'#f2ecdd',base2:'#dfe4d2',warm:'#a9744f',bold:'#7a8a6a',dark:'#3a3f3a'},
 {name:'Maroon / Cream',base:'#f6efe0',base2:'#ead9c2',warm:'#8a5a33',bold:'#7a2e35',dark:'#3a2e2e'},
 {name:'Navy / White',base:'#ffffff',base2:'#dbe4ee',warm:'#a9744f',bold:'#24406e',dark:'#232a36'},
 {name:'Terracotta / Wood',base:'#f4e8d4',base2:'#e6cdb0',warm:'#8a5a33',bold:'#b56545',dark:'#4a3628'},
 {name:'Pink / Maroon',base:'#fdeef2',base2:'#f6d3dd',warm:'#9a5a4a',bold:'#c94f7c',dark:'#5a2e3e'},
 {name:'Blue / Gold',base:'#f2ecdd',base2:'#d9e2ec',warm:'#c9a86a',bold:'#2e5a8a',dark:'#26303c'},
];
function cwRole(hex){
  const m=/^#([0-9a-f]{6})$/i.exec(String(hex||'')); if(!m) return 'bold';
  const [r,g,b]=[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)/255);
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),lum=(mx+mn)/2,sat=mx===mn?0:(mx-mn)/(1-Math.abs(2*lum-1)||1);
  let hue=0; if(mx!==mn){const d=mx-mn;
    hue=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4; hue*=60; if(hue<0)hue+=360;}
  if(b>r+.10&&lum>.52&&sat<.45) return 'glass';       // glazing stays glass
  if(hue>65&&hue<175&&sat>.16&&lum<.72) return 'green'; // planting stays green
  if(lum>.76) return 'base';
  if(sat<.14) return lum<.34?'dark':(lum>.62?'base':'dark');
  if(hue<48||hue>332) return 'warm';
  return 'bold';
}
function cwMap(hex,pal,slot){
  const role=cwRole(hex);
  if(role==='glass') return '#b9d2da';
  if(role==='green') return '#6f9163';
  if(role==='base') return slot===2?pal.base2:pal.base;
  return pal[role];
}
const cwItems=pal=>S.items.map(it=>({...it,c1:cwMap(it.c1,pal,1),c2:cwMap(it.c2,pal,2)}));
function variantInner(pal,prefix){
  const keep={items:S.items,project:S.project,view:S.view,mp:measurePts};
  S.items=cwItems(pal);
  S.project={...S.project,wall:pal.base,accent:pal.bold};
  S.view={...S.view,zoom:1,panX:0,panY:0,grid:false,measure:false,dims:false,labels:false,leaders:false};
  measurePts=[];
  try{
    const els=S.items.map(it=>{ if(it.hidden) return ''; const e=byId[it.type]; if(!e) return '';
      const pp={...it,id:prefix+'el'+it.uid,depth:S.view.depthOff?0:Math.round(it.depth*S.view.depthScale/100)};
      const cx=it.x+it.w/2, cy=it.y+it.h/2;
      const copies=Array.from({length:Math.max(1,it.arrayN||1)},(_,k)=>
        k===0?e.draw(pp):`<g transform="translate(${f(k*(it.w+0.5))} 0)" opacity="0.92">${e.draw({...pp,id:pp.id+'a'+k})}</g>`).join('');
      return `<g opacity="${it.opacity??1}" transform="translate(${f(cx)} ${f(cy)}) rotate(${it.rot||0}) scale(${it.flipX||1} ${it.flipY||1}) translate(${f(-cx)} ${f(-cy)})">${copies}</g>`; }).join('');
    let inner=host()+els; if(S.view.depthOff)inner=flattenSvg(inner);
    inner=inner.replace(/id="([^"]+)"/g,(m,id)=>id.startsWith(prefix)?m:`id="${prefix}${id}"`)
               .replace(/url\(#([^)]+)\)/g,(m,id)=>id.startsWith(prefix)?m:`url(#${prefix}${id})`);
    return inner;
  } finally { S.items=keep.items; S.project=keep.project; S.view=keep.view; measurePts=keep.mp; }
}
function applyColourway(pal){
  pushHistory();
  S.items=cwItems(pal);
  S.project={...S.project,wall:pal.base,accent:pal.bold};
  $('colourwayModal').hidden=true;
  syncProjectInputs(); render();
  status('Colourway applied: '+pal.name+' — same design, new colours. Undo brings the old colours back.');
}
function openColourways(){
  $('cwGrid').innerHTML=COLOURWAYS.map((pal,i)=>
    `<button class="cw-card" data-cw="${i}" title="Tap to apply ${pal.name}">
       <svg viewBox="0 0 40 34" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${pal.name}">${variantInner(pal,'cw'+i+'-')}</svg>
       <span class="cw-name">${pal.name}</span><span class="cw-apply">Tap to apply</span></button>`).join('');
  $('cwGrid').querySelectorAll('[data-cw]').forEach(n=>n.onclick=()=>applyColourway(COLOURWAYS[+n.dataset.cw]));
  $('colourwayModal').hidden=false;
  status('Colourways: same elevation, 6 boss-style colourways — tap one to apply it.');
}
function colourwaySheetSvg(){
  const cw=800,ch=680,labelH=64,W=cw*3,H=(ch+labelH)*2+90;
  let cells='';
  COLOURWAYS.forEach((pal,i)=>{ const cx=(i%3)*cw, cy=90+Math.floor(i/3)*(ch+labelH);
    cells+=`<svg x="${cx}" y="${cy}" width="${cw}" height="${ch}" viewBox="0 0 40 34">${variantInner(pal,'sheet'+i+'-')}</svg>`
      +`<rect x="${cx}" y="${cy+ch}" width="${cw}" height="${labelH}" fill="#111116"/>`
      +`<text x="${cx+cw/2}" y="${cy+ch+42}" text-anchor="middle" font-family="Inter,sans-serif" font-size="30" font-weight="800" fill="#ffffff">${i+1}. ${pal.name}</text>`; });
  return {W,H,str:`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    +`<rect width="${W}" height="${H}" fill="#f8f2e1"/>`
    +`<text x="${W/2}" y="58" text-anchor="middle" font-family="Inter,sans-serif" font-size="40" font-weight="800" fill="#111116">PopFacade Colourways — ${esc(S.project.name)}</text>`
    +cells+'</svg>'};
}
function exportColourwaySheet(kind){
  const {W,H,str}=colourwaySheetSvg(), img=new Image();
  img.onload=()=>{ const c=document.createElement('canvas'); c.width=W; c.height=H;
    c.getContext('2d').drawImage(img,0,0,W,H);
    if(kind==='pdf') download(new Blob([pdfFromCanvas(c,1191,Math.round(1191*H/W))],{type:'application/pdf'}),'popfacade-colourways.pdf');
    else c.toBlob(b=>download(b,'popfacade-colourways.png'),'image/png');
    status('Colourway sheet exported ('+kind.toUpperCase()+') — all 6 variants on one sheet.'); };
  img.onerror=()=>status('Colourway sheet export failed in this browser — try PNG.');
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str);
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
function pdfFromCanvas(c,W,H){ const jpg=c.toDataURL('image/jpeg',0.92), bin=atob(jpg.split(',')[1]);
  let pdf=`%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n`;
  pdf+=`3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</Im 4 0 R>>>>/Contents 5 0 R>>endobj\n`;
  pdf+=`4 0 obj<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bin.length}>>stream\n`;
  const head=new TextEncoder().encode(pdf), tail=new TextEncoder().encode(
    `\nendstream endobj\n5 0 obj<</Length 44>>stream\nq ${W} 0 0 ${H} 0 0 cm /Im Do Q\nendstream endobj\ntrailer<</Root 1 0 R>>\n%%EOF`);
  const bytes=new Uint8Array(head.length+bin.length+tail.length);
  bytes.set(head); for(let i=0;i<bin.length;i++) bytes[head.length+i]=bin.charCodeAt(i); bytes.set(tail,head.length+bin.length);
  return bytes; }
function exportPdf(){ exportPng(c=>download(new Blob([pdfFromCanvas(c,1191,1012)],{type:'application/pdf'}),'popfacade-elevation.pdf')); }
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
  $('pWall').value=p.wall;$('pAccent').value=p.accent; if($('pDrawing'))$('pDrawing').value=p.drawing||'A-01'; if($('pScale'))$('pScale').value=p.scale||'1:100'; if($('pSheetTitle'))$('pSheetTitle').value=p.sheetTitle||'FRONT ELEVATION';
  $('bgSel').value=S.view.bg;$('modeSel').value=S.view.mode;$('boqRate').value=S.boqRate;
  $('sunTime').value=S.view.sun;$('shadowAmt').value=S.view.shadow;$('depthScale').value=S.view.depthScale;
  syncSunLabels(); }
function syncSunLabels(){ const t=S.view.sun,h=Math.floor(t),m=Math.round((t-h)*60);
  $('sunVal').textContent=`${h>12?h-12:h}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
  $('shadowVal').textContent=S.view.shadow+'%'; $('depthVal').textContent=S.view.depthScale+'%'; }
const proj=(id,key,num)=>{ $(id).addEventListener('input',e=>{ S.project[key]=num?+e.target.value:e.target.value; render(); }); };
proj('pName','name');proj('pClient','client');proj('pPlot','plot',1);proj('pFacing','facing');
proj('pFloors','floors',1);proj('pFloorH','floorH',1);proj('pParapet','parapet',1);proj('pPlinth','plinth',1);
proj('pWall','wall');proj('pAccent','accent'); if($('pDrawing'))proj('pDrawing','drawing'); if($('pScale'))proj('pScale','scale'); if($('pSheetTitle'))proj('pSheetTitle','sheetTitle');
$('addFloorBtn').onclick=()=>{pushHistory();S.project.floors=Math.min(4,S.project.floors+1);syncProjectInputs();render();};
$('removeFloorBtn').onclick=()=>{pushHistory();S.project.floors=Math.max(0,S.project.floors-1);syncProjectInputs();render();};
/* v2.2 left-panel tabs + library controls (Facade Studio organisation) */
{ let libSearchT=null;
  $('libSearch').addEventListener('input',()=>{clearTimeout(libSearchT);
    libSearchT=setTimeout(()=>renderLibrary(true),120);});
  $('favOnlyBtn').onclick=()=>{libFavOnly=!libFavOnly;renderLibrary(true);};
  $('expandAllBtn').onclick=()=>{
    const allOpen=LIB_SECTIONS.every(s=>libExpanded.has(s.key));
    libExpanded.clear();
    if(!allOpen)LIB_SECTIONS.forEach(s=>libExpanded.add(s.key));
    renderLibrary(); };
  const setLeftTab=name=>{
    document.querySelectorAll('[data-left-tab-btn]').forEach(b=>
      b.classList.toggle('on',b.dataset.leftTabBtn===name));
    document.querySelectorAll('[data-left-tab-panel]').forEach(sec=>
      sec.hidden=sec.dataset.leftTabPanel!==name);
    $('left').scrollTop=0; };
  document.querySelectorAll('[data-left-tab-btn]').forEach(b=>
    b.onclick=()=>setLeftTab(b.dataset.leftTabBtn));
  window.__setLeftTab=setLeftTab; setLeftTab('elements'); }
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
$('resetBtn').onclick=()=>{pushHistory();BUILTIN_PRESETS[0].apply();enrichPreset();selected.clear();syncProjectInputs();render();};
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
$('colourwayBtn').onclick=openColourways;
$('depthBtn').onclick=()=>{S.view.depthOff=!S.view.depthOff;render();
  status(S.view.depthOff?'Depth Off — flat pure 2D (exports too). Tap Depth: Off to bring the 3D look back.'
    :'Depth On — 3D look inside the 2D is back.');};
$('cwClose').onclick=()=>$('colourwayModal').hidden=true;
$('cwPng').onclick=()=>exportColourwaySheet('png');
$('cwPdf').onclick=()=>exportColourwaySheet('pdf');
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
  ['Proof preset',()=>{pushHistory();BUILTIN_PRESETS[0].apply();enrichPreset();syncProjectInputs();render();}],
  ['Colourway variants',openColourways],['Toggle Depth On/Off',()=>$('depthBtn').click()],['Export colourway sheet PNG',()=>exportColourwaySheet('png')],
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
  if(e.key==='Escape'){$('cmdModal').hidden=true;$('colourwayModal').hidden=true;selected.clear();render();return;}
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
window.__PF={ELEMENTS,byId,CATEGORIES,GEN_PRESETS,buildGeneratedPreset,applyGenerated,COLLECTIONS,LIB_SECTIONS,BOSS_ESSENTIAL_ITEMS,BOSS_ESSENTIAL_META,BOSS_ESSENTIAL_GROUPS,libExpanded,libLoadMore,renderLibrary,
  getState:()=>S,select:i=>{selected=new Set([i]);render();}};
const _qp=new URLSearchParams(location.search).get('preset');
if(_qp!==null && BUILTIN_PRESETS[+_qp]){ BUILTIN_PRESETS[+_qp].apply();enrichPreset(); selected.clear(); syncProjectInputs(); render(); }

/* ---------- v1.2 iPad: bottom sheets + pinch zoom + SW ---------- */
(function(){
  const close=()=>{document.body.classList.remove('show-left','show-right');
    $('sheetBackdrop').hidden=true;
    $('libToggle')?.setAttribute('aria-expanded','false');
    $('inspToggle')?.setAttribute('aria-expanded','false');};
  window.__closeSheets=close;
  const open=side=>{const was=document.body.classList.contains('show-'+side);close();
    if(!was){document.body.classList.add('show-'+side);$('sheetBackdrop').hidden=false;
      $(side==='left'?'libToggle':'inspToggle')?.setAttribute('aria-expanded','true');}};
  $('libToggle')?.addEventListener('click',()=>open('left'));
  $('inspToggle')?.addEventListener('click',()=>open('right'));
  $('sheetBackdrop')?.addEventListener('click',close);
  document.querySelectorAll('[data-close-sheet]').forEach(b=>b.addEventListener('click',close));
  addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  /* pinch zoom on the stage container (survives SVG re-renders) */
  const stage=$('stage'), pts=new Map(); let startDist=0,startZoom=1;
  stage.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){pinchActive=true;const [a,b]=[...pts.values()];
      startDist=Math.hypot(a.x-b.x,a.y-b.y)||1;startZoom=S.view.zoom;}});
  stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2&&pinchActive){const [a,b]=[...pts.values()];
      const d=Math.hypot(a.x-b.x,a.y-b.y)||1;
      S.view.zoom=Math.min(4,Math.max(.5,startZoom*d/startDist));render();}});
  const end=e=>{pts.delete(e.pointerId);if(pts.size<2)pinchActive=false;};
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js?v=2.2').catch(()=>{});}
})();
