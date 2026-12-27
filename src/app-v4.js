/* PopFacade v4.0 — simple clean redesign in the Casa Bosques de la Huerta language.
   Exactly 200 elements, exactly 10 presets. Watercolour cubic volumes, muted palette. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- 200 elements ---------- */
const CATS=[
 ['Windows',36],['Doors',24],['Gates & Garage',24],['Cladding & Panels',40],
 ['Roof & Parapet',20],['Boundary & Planters',28],['Extras',28]];
const EL=[];
function add(cat,name,kind,w,h,v={}){EL.push({id:'e'+(EL.length+1),cat,name,kind,w,h,v});}
/* Windows 36 */
[['Tall Narrow',3,9,'tall'],['Tall Narrow Pair',5,9,'pair'],['Wide Horizontal',9,4,'wide'],['Square Picture',5,5,'square'],
 ['Full Height Glass',6,10,'full'],['Slit Vertical',1.6,9,'slit'],['Slit Pair',3.4,9,'slitpair'],['Corner Wrap',7,8,'corner'],
 ['Grid Four',6,7,'grid'],['Grid Six',8,7,'grid6'],['Low Ribbon',10,2.6,'ribbon'],['High Ribbon',10,2.2,'ribbon'],
 ['Twin Casement',6,6,'pair'],['Single Casement',3.4,6,'tall'],['Fixed Pane',4,7,'fixed'],['Frosted Bath',3,4,'frost'],
 ['Vent Square',2,2,'vent'],['Vent Pair',4.4,2,'ventpair'],['Stair Slit Tall',2,11,'slit'],['Balcony Door Glass',5,9,'full'],
 ['Sliding Wide',10,8,'slide'],['Sliding Narrow',6,8,'slide'],['Picture Wide',11,6,'wide'],['Picture Tall',5,10,'fixed'],
 ['Black Frame Tall',3.6,9.5,'tall'],['Black Frame Wide',9,5,'wide'],['White Frame Tall',3.6,9.5,'white'],['White Frame Wide',9,5,'whitewide'],
 ['Timber Frame Tall',3.6,9.5,'timber'],['Deep Reveal',5,8,'reveal'],['Flush Glass',7,8,'flush'],['Strip Window',12,3,'ribbon'],
 ['Clerestory',8,2,'ribbon'],['Floor Band Glass',12,7,'band'],['Asymmetric Pair',7,8,'asym'],['Minimal Frame',6,8,'fixed']
].forEach(a=>add('Windows',a[0]+' Window','win',a[1],a[2],{t:a[3]}));
/* Doors 24 */
[['Charcoal Pivot',4.5,9,'pivot'],['Charcoal Panel',4,9,'panel'],['Timber Slat',4,9,'timber'],['Timber Plain',4,9,'wood'],
 ['Glass Pivot',4.5,9,'glass'],['Double Charcoal',7,9,'double'],['Double Timber',7,9,'doubletimber'],['Recessed Dark',5,9.5,'recess'],
 ['Flush Minimal',4,9,'flush'],['Vertical Groove',4,9,'groove'],['Horizontal Groove',4,9,'hgroove'],['Stone Surround',5.5,9.5,'stone'],
 ['Concrete Surround',5.5,9.5,'conc'],['Beige Frame',4.6,9.2,'beige'],['Black Frame Glass',4.6,9.2,'glass'],['Side Light Left',6,9,'sideL'],
 ['Side Light Right',6,9,'sideR'],['Side Lights Both',7.5,9,'sideB'],['Transom Top',4.5,10.5,'transom'],['Tall Minimal',4,10.5,'flush'],
 ['Garage Pedestrian',3.6,8,'panel'],['Garden Door',4,8.5,'glass'],['Service Door',3.4,8,'groove'],['Entrance Portal',8,10.5,'portal']
].forEach(a=>add('Doors',a[0]+' Door','door',a[1],a[2],{t:a[3]}));
/* Gates & Garage 24 */
[['Charcoal Sectional',16,9,'sectional'],['Charcoal Sectional Windows',16,9,'secwin'],['Timber Sectional',16,9,'sectimber'],
 ['Grey Sectional',16,9,'secgrey'],['Double Garage',20,9,'secwin'],['Single Garage',10,9,'sectional'],['Slat Gate Charcoal',12,7,'slatH'],
 ['Slat Gate Timber',12,7,'slatTimber'],['Vertical Bar Gate',12,7,'bars'],['Solid Gate Grey',12,7,'solid'],['Solid Gate Beige',12,7,'solidbeige'],
 ['Pedestrian Slat',4,7,'pedslat'],['Pedestrian Solid',4,7,'pedsolid'],['Stone Pillar Pair',3,8,'pillars'],['Concrete Pillar',1.8,8,'pillar'],
 ['Charcoal Pillar',1.8,8,'pillardark'],['Gate Canopy Slab',14,1.2,'canopy'],['Roller Shutter Grey',12,9,'shutter'],['Roller Shutter Charcoal',12,9,'shutterdark'],
 ['Garage Glass Band',16,9,'secglass'],['Courtyard Gate',10,7.5,'slatH'],['Side Gate Timber',5,7,'pedslat'],['Boundary Gate Wide',16,7,'bars'],['Minimal Frame Gate',12,7,'frame']
].forEach(a=>add('Gates & Garage',a[0],'gate',a[1],a[2],{t:a[3]}));
/* Cladding & Panels 40 */
[['Timber Slat Horizontal',14,9,'timberH'],['Timber Slat Vertical',10,10,'timberV'],['Timber Panel Plain',12,9,'timberP'],
 ['Light Timber Slat',14,9,'timberL'],['Dark Timber Slat',14,9,'timberD'],['Stacked Stone Grey',14,8,'stone'],['Stacked Stone Beige',14,8,'stoneB'],
 ['Stone Panel Large',12,9,'stoneL'],['Concrete Smooth',12,9,'conc'],['Concrete Board Formed',12,9,'board'],['Concrete Panel Joints',12,9,'concJ'],
 ['Off White Render',12,9,'white'],['Warm Beige Render',12,9,'beige'],['Greige Render',12,9,'greige'],['Charcoal Panel',12,9,'charcoal'],
 ['Graphite Panel',12,9,'graphite'],['Glass Curtain',12,9,'glass'],['Frosted Glass Panel',12,9,'frost'],['Metal Panel Grey',12,9,'metal'],
 ['Metal Panel Bronze',12,9,'bronze'],['Brick Pale',12,9,'brick'],['Brick Grey',12,9,'brickgrey'],['Terracotta Tile',12,9,'terra'],
 ['Slat Screen Timber',10,10,'screen'],['Slat Screen Charcoal',10,10,'screendark'],['Perforated Screen',10,10,'perf'],['Jaali Minimal',8,9,'jaali'],
 ['Vertical Fin Concrete',10,10,'fins'],['Horizontal Band Timber',16,3,'bandtimber'],['Horizontal Band Stone',16,3,'bandstone'],
 ['Horizontal Band Charcoal',16,2.4,'banddark'],['Accent Strip Timber',2.4,11,'strip'],['Accent Strip Stone',2.4,11,'stripstone'],
 ['Accent Strip Charcoal',2,11,'stripdark'],['Corner Stone Wrap',8,10,'cornerstone'],['Corner Timber Wrap',8,10,'cornertimber'],
 ['Plinth Stone',16,2,'plinth'],['Plinth Charcoal',16,2,'plinthdark'],['Texture Wash Grey',12,9,'wash'],['Texture Wash Beige',12,9,'washbeige']
].forEach(a=>add('Cladding & Panels',a[0],'panel',a[1],a[2],{t:a[3]}));
/* Roof & Parapet 20 */
[['Flat Parapet Slab',18,2.2,'parapet'],['Thin Roof Slab',18,1.2,'thin'],['Deep Fascia Band',18,2.8,'fascia'],['Concrete Cap',18,1,'cap'],
 ['Charcoal Cap',18,1,'capdark'],['Timber Soffit Slab',16,1.6,'soffit'],['Floating Canopy',10,1,'canopy'],['Entrance Canopy Dark',8,1,'canopydark'],
 ['Entrance Canopy Concrete',8,1.2,'canopyconc'],['Pergola Timber',12,1.4,'pergola'],['Pergola Charcoal',12,1.4,'pergoladark'],
 ['Terrace Rail Glass',14,3.4,'railglass'],['Terrace Rail Bars',14,3.4,'railbars'],['Balcony Slab Thin',12,1,'balcslab'],['Balcony Glass Rail',12,3.6,'railglass'],
 ['Stair Head Block',7,4,'stairhead'],['Roof Volume Small',9,5,'roofvol'],['Skylight Band',8,1.4,'skylight'],['Chimney Block',2.4,5,'chimney'],['Parapet Shadow Gap',18,2.6,'shadowgap']
].forEach(a=>add('Roof & Parapet',a[0],'roof',a[1],a[2],{t:a[3]}));
/* Boundary & Planters 28 */
[['Stacked Stone Wall',20,6,'stonewall'],['Stone Wall Low',20,4,'stonewall'],['Concrete Boundary Wall',20,6,'concwall'],['Beige Boundary Wall',20,6,'beigewall'],
 ['Charcoal Boundary Wall',20,6,'darkwall'],['White Boundary Wall',20,6,'whitewall'],['Planter Long Concrete',18,2.4,'planter'],['Planter Long Stone',18,2.4,'planterstone'],
 ['Planter Shrubs',14,3.4,'shrubs'],['Shrub Row',16,2.6,'shrubrow'],['Hedge Low',16,2.2,'hedge'],['Tree Canopy Large',10,13,'tree'],
 ['Tree Canopy Small',7,10,'tree'],['Tree Behind Roof',12,9,'treeback'],['Palm Minimal',7,12,'palm'],['Grass Strip',18,1.4,'grass'],
 ['Pavement Slab',24,2,'pavement'],['Driveway Concrete',18,2.4,'drive'],['Entrance Steps',8,1.6,'steps'],['Step Stone Wide',10,1.4,'steps'],
 ['Garden Wall Seat',12,2,'seat'],['Water Feature Slab',8,3,'water'],['Bollard Lights Row',14,2,'bollards'],['Planter Cube',3,3,'cube'],
 ['Planter Cube Pair',7,3,'cubepair'],['Rock Garden Strip',16,2,'rocks'],['Fence Slat Timber',18,5,'fence'],['Fence Slat Charcoal',18,5,'fencedark']
].forEach(a=>add('Boundary & Planters',a[0],'bound',a[1],a[2],{t:a[3]}));
/* Extras 28 */
[['Wall Washer Up Down',1.6,3,'washer'],['Wall Light Slim',1.2,2.6,'light'],['Soffit Downlights',10,1,'downlights'],['Nameplate Brass',4,1.6,'namebrass'],
 ['Nameplate Stone',4,1.6,'namestone'],['House Number Minimal',2.4,2.4,'number'],['Column Concrete',2,11,'column'],['Column Charcoal',2,11,'columndark'],
 ['Column Timber Clad',2.4,11,'columntimber'],['Fin Screen Slim',3,11,'fin'],['Vent Louvre',4,3,'louvre'],['AC Screen Panel',6,4,'acscreen'],
 ['Meter Box Panel',3,4,'meter'],['Shadow Gap Vertical',1,11,'gap'],['Shadow Gap Horizontal',14,0.8,'gapH'],['Rain Chain',1,10,'chain'],
 ['Downpipe Slim',0.8,11,'pipe'],['Balcony Planter Rail',10,2,'balcplanter'],['Window Box Planter',7,1.8,'winbox'],['Bench Concrete',7,2,'bench'],
 ['Car Silhouette',15,5,'car'],['Person Scale',2,6,'person'],['Bicycle Minimal',6,4,'bike'],['Lamp Post',2,10,'lamp'],
 ['Signage Panel',7,2,'sign'],['CCTV Dome',1.6,1.6,'cctv'],['Letter Box',2.4,3,'letterbox'],['Pergola Shadow Strip',12,2,'pergshadow']
].forEach(a=>add('Extras',a[0],'extra',a[1],a[2],{t:a[3]}));

console.assert(EL.length===200,'elements '+EL.length);
const byId=id=>EL.find(e=>e.id===id);
const byName=n=>EL.find(e=>e.name===n);

/* ---------- palettes (muted) ---------- */
const PALETTES=[
 {name:'Casa Original',main:'#e8e6e1',beige:'#d8cfc0',grey:'#b9bcbe',timber:'#c08a5e',dark:'#3a3d40',stone:'#8d9299'},
 {name:'Stone & Timber',main:'#ece9e2',beige:'#cfc4ae',grey:'#a9adb0',timber:'#a9764f',dark:'#33373b',stone:'#7e858d'},
 {name:'Concrete Calm',main:'#e3e4e2',beige:'#d5d0c6',grey:'#9ea3a6',timber:'#b98a63',dark:'#2f3337',stone:'#878d93'},
 {name:'Warm Beige',main:'#f0ebe1',beige:'#dcc7a8',grey:'#bcb6aa',timber:'#c19168',dark:'#45403a',stone:'#9a958a'},
 {name:'Charcoal Contrast',main:'#e9eaea',beige:'#c9c9c4',grey:'#8f959a',timber:'#b07d55',dark:'#232629',stone:'#767d84'},
 {name:'Soft Greige',main:'#eae7e0',beige:'#d3c9b8',grey:'#b2aca0',timber:'#bd9068',dark:'#3d3a36',stone:'#8f8a80'}];
let PAL=PALETTES[0];
const INK='#3c4043', GLASS='#dfe7ea', GLASS2='#c3d0d6';

/* ---------- element drawing (unit box w x h, origin top-left) ---------- */
function lines(x,y,w,h,n,vert,col,op=.35){let s='';for(let i=1;i<n;i++){const p=i/n;
 s+=vert?`<line x1="${x+w*p}" y1="${y}" x2="${x+w*p}" y2="${y+h}" stroke="${col}" stroke-width=".07" opacity="${op}"/>`
        :`<line x1="${x}" y1="${y+h*p}" x2="${x+w}" y2="${y+h*p}" stroke="${col}" stroke-width=".07" opacity="${op}"/>`;}return s;}
function stoneTex(x,y,w,h,base){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`;
 const rows=Math.max(3,Math.round(h/0.85));
 for(let r=0;r<rows;r++){const yy=y+h*r/rows,hh=h/rows;let xx=x-((r%2)*1.1);
  while(xx<x+w){const ww=1.6+((r*7+Math.round(xx*3))%3)*0.55;
   s+=`<rect x="${Math.max(x,xx)}" y="${yy+.05}" width="${Math.min(ww,x+w-Math.max(x,xx))}" height="${hh-.1}" fill="${['#9aa0a6','#878e96','#a8adb2','#7d848d'][(r+Math.round(xx))%4]}" opacity=".75"/>`;xx+=ww+.12;}}
 return s+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width=".09"/>`;}
function timberTex(x,y,w,h,base,vert){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`;
 const n=vert?Math.round(w/.55):Math.round(h/.55);
 for(let i=0;i<n;i++){const p=i/n;s+=vert
  ?`<rect x="${x+w*p}" y="${y}" width="${w/n*.55}" height="${h}" fill="#000" opacity="${.05+(i%3)*.04}"/>`
  :`<rect x="${x}" y="${y+h*p}" width="${w}" height="${h/n*.5}" fill="#7a4f30" opacity="${.10+(i%3)*.06}"/>`;}
 return s+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width=".09"/>`;}
function glassPane(x,y,w,h){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GLASS}"/>
 <polygon points="${x},${y+h} ${x+w*.55},${y} ${x+w},${y} ${x+w*.35},${y+h}" fill="#fff" opacity=".45"/>
 <polygon points="${x+w*.15},${y+h} ${x+w*.75},${y} ${x+w*.9},${y} ${x+w*.3},${y+h}" fill="${GLASS2}" opacity=".5"/>`;}
function shrubs(x,y,w,h){let s='';const n=Math.max(3,Math.round(w/2.2));
 for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n,r=Math.min(h*.88,w/n*.72);
  s+=`<circle cx="${cx}" cy="${y+h-r*.55}" r="${r}" fill="${['#6f7f63','#7d8c6e','#5d6e55','#8a9678'][i%4]}" opacity=".92"/>
      <circle cx="${cx-r*.3}" cy="${y+h-r*.95}" r="${r*.55}" fill="#93a184" opacity=".8"/>`;}return s;}
function treeDraw(x,y,w,h,back){const cx=x+w/2;let s=back?'':`<path d="M${cx} ${y+h} L${cx-.18} ${y+h*.45} M${cx} ${y+h*.62} L${cx-w*.22} ${y+h*.34} M${cx} ${y+h*.58} L${cx+w*.24} ${y+h*.3}" stroke="#5a5148" stroke-width=".28" fill="none"/>`;
 const blobs=[[.5,.3,.34],[.28,.42,.26],[.72,.4,.27],[.42,.16,.24],[.64,.18,.22],[.5,.48,.28]];
 blobs.forEach((b,i)=>{s+=`<circle cx="${x+w*b[0]}" cy="${y+h*b[1]}" r="${w*b[2]*.62}" fill="${['#71806a','#7f8f74','#62735c','#8b9a80'][i%4]}" opacity=".9"/>`;});
 return s;}

function drawEl(e,w,h){
 const t=e.v.t||'';let s='';
 const frame=t.includes('white')?'#f4f4f2':t==='timber'?'#a9764f':INK;
 if(e.kind==='win'){
  s+=`<rect width="${w}" height="${h}" fill="${frame}"/>`+glassPane(.22,.22,w-.44,h-.44);
  if(['pair','grid','grid6','slide','asym','ventpair','slitpair'].includes(t))s+=`<line x1="${w/2}" y1=".2" x2="${w/2}" y2="${h-.2}" stroke="${frame}" stroke-width=".16"/>`;
  if(['grid','grid6','pair','asym','tall','white','timber'].includes(t))s+=`<line x1=".2" y1="${h*.42}" x2="${w-.2}" y2="${h*.42}" stroke="${frame}" stroke-width=".14"/>`;
  if(t==='grid6')s+=`<line x1="${w/3}" y1=".2" x2="${w/3}" y2="${h-.2}" stroke="${frame}" stroke-width=".12"/><line x1="${2*w/3}" y1=".2" x2="${2*w/3}" y2="${h-.2}" stroke="${frame}" stroke-width=".12"/>`;
  if(t==='corner')s+=`<polygon points="${w*.72},0 ${w},0 ${w},${h} ${w*.72},${h}" fill="#000" opacity=".14"/><line x1="${w*.72}" y1="0" x2="${w*.72}" y2="${h}" stroke="${frame}" stroke-width=".18"/>`;
  if(t==='reveal')s+=`<rect width="${w}" height="${h}" fill="none" stroke="#000" stroke-width=".5" opacity=".18"/>`;
  if(t==='frost')s+=`<rect x=".22" y=".22" width="${w-.44}" height="${h-.44}" fill="#eef1ee" opacity=".75"/>`;
  if(t==='band')s+=lines(0,0,w,h,4,true,frame,.8);
  s+=`<rect x="-.12" y="${h}" width="${w+.24}" height=".22" fill="#c9c9c6" stroke="${INK}" stroke-width=".06"/>`;
 } else if(e.kind==='door'){
  const fill=t.includes('timber')||t==='wood'?PAL.timber:t==='glass'||t.startsWith('side')||t==='transom'?GLASS:PAL.dark;
  if(t==='portal'||t==='stone'||t==='conc'||t==='beige')s+=`<rect width="${w}" height="${h}" fill="${t==='stone'?PAL.stone:t==='beige'?PAL.beige:'#cfcfcb'}"/>`;
  const dx=t==='portal'?w*.22:0,dw=t==='portal'?w*.56:w;
  s+=`<rect x="${dx}" y="${t==='portal'?h*.12:0}" width="${dw}" height="${t==='portal'?h*.88:h}" fill="${fill}" stroke="${INK}" stroke-width=".09"/>`;
  if(fill===PAL.timber)s+=lines(dx,0,dw,h,7,t!=='hgroove','#7a4f30',.4);
  if(t==='groove')s+=lines(0,0,w,h,6,true,'#000',.35);
  if(t==='hgroove')s+=lines(0,0,w,h,7,false,'#000',.35);
  if(t.startsWith('double'))s+=`<line x1="${w/2}" y1="0" x2="${w/2}" y2="${h}" stroke="${INK}" stroke-width=".14"/>`;
  if(t.startsWith('side')){s+=glassPane(t==='sideR'?w*.72:.15,.3,w*.16,h-.6);if(t==='sideB')s+=glassPane(w*.72,.3,w*.16,h-.6);}
  if(t==='transom')s+=glassPane(.2,.2,w-.4,h*.16);
  if(fill===GLASS)s+=`<polygon points="0,${h} ${w*.6},0 ${w},0 ${w*.3},${h}" fill="#fff" opacity=".4"/>`;
  s+=`<line x1="${dx+dw-.55}" y1="${h*.42}" x2="${dx+dw-.55}" y2="${h*.62}" stroke="#d8d8d4" stroke-width=".16"/>`;
  if(t==='recess')s+=`<rect width="${w}" height="${h}" fill="none" stroke="#000" stroke-width=".7" opacity=".22"/>`;
 } else if(e.kind==='gate'){
  if(t.startsWith('sec')||t.startsWith('shutter')){
   const fill=t==='sectimber'?PAL.timber:t==='secgrey'||t==='shutter'?'#7c8085':PAL.dark;
   s+=`<rect width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".1"/>`+lines(0,0,w,h,t.startsWith('shutter')?12:5,false,'#000',.4);
   if(t==='secwin')for(let i=0;i<5;i++)s+=`<rect x="${w*.06}" y="${h*(.08+i*.185)}" width="${w*.13}" height="${h*.11}" fill="#eef1f0" stroke="${INK}" stroke-width=".07"/>`;
   if(t==='secglass')s+=glassPane(w*.06,h*.1,w*.88,h*.24);
   if(fill===PAL.timber)s+=lines(0,0,w,h,14,false,'#7a4f30',.35);
  } else if(t.includes('pillar')){
   const fill=t==='pillardark'?PAL.dark:'#d9d5cc';
   if(t==='pillars')s+=`<rect width="${w*.36}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".08"/><rect x="${w*.64}" width="${w*.36}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".08"/>`;
   else s+=`<rect width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".08"/>`;
   s+=`<rect x="-.15" y="-.3" width="${w+.3}" height=".35" fill="#bdbdb8" stroke="${INK}" stroke-width=".06"/>`;
  } else if(t==='canopy'){s+=`<rect width="${w}" height="${h}" fill="${PAL.dark}"/><rect y="${h}" width="${w}" height=".5" fill="#000" opacity=".18"/>`;
  } else {
   const fill=t.includes('timber')||t==='pedslat'?PAL.timber:t==='solidbeige'?PAL.beige:t==='solid'||t==='pedsolid'?'#8b8f93':PAL.dark;
   s+=`<rect width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".09"/>`;
   if(t==='bars'||t==='frame')s+=lines(0,0,w,h,Math.round(w/1.1),true,'#e8e8e4',.55);
   else s+=lines(0,0,w,h,Math.round(h/.9),false,'#000',.35);
  }
 } else if(e.kind==='panel'){
  if(t.startsWith('timber')||t==='screen'||t==='bandtimber'||t==='strip'||t==='cornertimber')
   s=timberTex(0,0,w,h,t==='timberL'?'#d2a67c':t==='timberD'?'#96683f':PAL.timber,t==='timberV'||t==='screen'||t==='strip');
  else if(t.startsWith('stone')||t==='bandstone'||t==='stripstone'||t==='cornerstone'||t==='plinth')s=stoneTex(0,0,w,h,PAL.stone);
  else if(t==='glass'||t==='frost'){s=`<rect width="${w}" height="${h}" fill="${INK}"/>`+glassPane(.2,.2,w-.4,h-.4)+lines(0,0,w,h,4,true,INK,.8);
   if(t==='frost')s+=`<rect width="${w}" height="${h}" fill="#eef1ee" opacity=".55"/>`;}
  else{
   const fills={conc:'#c7c9c7',board:'#bfc1bf',concJ:'#cdd0cc',white:'#f1efe9',beige:PAL.beige,greige:'#d6cfc2',charcoal:PAL.dark,graphite:'#4a4e52',
    metal:'#9aa0a4',bronze:'#a58a6d',brick:'#c4a48e',brickgrey:'#a9a49c',terra:'#b98a72',screendark:PAL.dark,perf:'#8f959a',jaali:'#d8d2c4',
    fins:'#c9cbc8',banddark:PAL.dark,stripdark:PAL.dark,plinthdark:PAL.dark,wash:'#c4c7c5',washbeige:'#d9d0bf'};
   s=`<rect width="${w}" height="${h}" fill="${fills[t]||'#d8d8d4'}" stroke="${INK}" stroke-width=".09"/>`;
   if(t==='board'||t==='screendark'||t==='fins')s+=lines(0,0,w,h,Math.round(w/.8),true,'#000',.22);
   if(t==='concJ')s+=lines(0,0,w,h,3,true,'#000',.18)+lines(0,0,w,h,3,false,'#000',.18);
   if(t==='brick'||t==='brickgrey')s+=lines(0,0,w,h,Math.round(h/.7),false,'#000',.18);
   if(t==='perf'||t==='jaali'){for(let i=0;i<Math.round(w/1.2);i++)for(let j=0;j<Math.round(h/1.2);j++)
     s+=`<rect x="${.5+i*1.2}" y="${.5+j*1.2}" width=".55" height=".55" fill="#000" opacity=".22"/>`;}
   if(t.startsWith('wash'))s+=`<ellipse cx="${w*.35}" cy="${h*.4}" rx="${w*.42}" ry="${h*.36}" fill="#fff" opacity=".28"/><ellipse cx="${w*.72}" cy="${h*.68}" rx="${w*.36}" ry="${h*.3}" fill="#8b9094" opacity=".2"/>`;
  }
  if(t.startsWith('corner'))s+=`<polygon points="${w*.74},0 ${w},0 ${w},${h} ${w*.74},${h}" fill="#000" opacity=".13"/>`;
 } else if(e.kind==='roof'){
  if(t.includes('rail')){s=`<rect y="${h-.25}" width="${w}" height=".25" fill="#bdbdb8"/>`;
   s+=t==='railglass'?`<rect width="${w}" height="${h-.25}" fill="${GLASS}" opacity=".65" stroke="${INK}" stroke-width=".08"/>`+lines(0,0,w,h,5,true,INK,.7)
                    :lines(0,0,w,h,Math.round(w/1),true,INK,.75)+`<rect width="${w}" height=".18" fill="${INK}"/>`;}
  else if(t.startsWith('pergola')){const c=t==='pergoladark'?PAL.dark:PAL.timber;
   for(let i=0;i<Math.round(w/1.3);i++)s+=`<rect x="${i*1.3}" width=".55" height="${h}" fill="${c}"/>`;
   s+=`<rect y="${h}" width="${w}" height="1.6" fill="#000" opacity=".1"/>`;}
  else if(t==='stairhead'||t==='roofvol'||t==='chimney')s=`<rect width="${w}" height="${h}" fill="${PAL.main}" stroke="${INK}" stroke-width=".09"/><rect x="-.2" y="-.35" width="${w+.4}" height=".4" fill="${PAL.grey}" stroke="${INK}" stroke-width=".07"/>`;
  else if(t==='skylight')s=`<rect width="${w}" height="${h}" fill="${GLASS}" stroke="${INK}" stroke-width=".09"/>`+lines(0,0,w,h,4,true,INK,.7);
  else{const fill=t==='capdark'||t==='canopydark'?PAL.dark:t==='soffit'?PAL.timber:t==='fascia'?PAL.grey:'#c6c8c6';
   s=`<rect width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width=".09"/>
      <rect y="${h}" width="${w}" height="${Math.min(1.1,h*.7)}" fill="#000" opacity=".16"/>`;
   if(t==='shadowgap')s+=`<rect y="${h*.72}" width="${w}" height=".3" fill="#2c2f32"/>`;
   if(t==='soffit')s+=lines(0,0,w,h,10,true,'#7a4f30',.35);}
 } else if(e.kind==='bound'){
  if(t.includes('wall')){s=t==='stonewall'?stoneTex(0,0,w,h,PAL.stone)
    :`<rect width="${w}" height="${h}" fill="${{concwall:'#c9cbc8',beigewall:PAL.beige,darkwall:PAL.dark,whitewall:'#f0eee8'}[t]}" stroke="${INK}" stroke-width=".09"/>`;
   s+=`<rect x="-.2" y="-.35" width="${w+.4}" height=".4" fill="#d4d4cf" stroke="${INK}" stroke-width=".06"/>`;}
  else if(t.startsWith('planter')||t==='shrubs'||t==='cube'||t==='cubepair'){
   s=shrubs(0,0,w,h*.72)+`<rect y="${h*.62}" width="${w}" height="${h*.38}" fill="${t==='planterstone'?PAL.stone:'#e3e1db'}" stroke="${INK}" stroke-width=".08"/>`;}
  else if(t==='shrubrow'||t==='hedge')s=shrubs(0,0,w,h)+`<rect y="${h-.3}" width="${w}" height=".3" fill="#d8d5cd"/>`;
  else if(t==='tree'||t==='treeback')s=treeDraw(0,0,w,h,t==='treeback');
  else if(t==='palm'){const cx=w/2;s=`<path d="M${cx} ${h} Q${cx+.6} ${h*.5} ${cx} ${h*.22}" stroke="#7a6a55" stroke-width=".4" fill="none"/>`;
   for(let i=0;i<7;i++){const a=Math.PI*(.08+i*.14);s+=`<path d="M${cx} ${h*.22} Q${cx+Math.cos(a)*w*.42} ${h*.22-Math.sin(a)*h*.2} ${cx+Math.cos(a)*w*.52} ${h*.3-Math.sin(a)*h*.08}" stroke="#71806a" stroke-width=".3" fill="none"/>`;}}
  else if(t==='grass')s=`<rect width="${w}" height="${h}" fill="#93a184"/>`+lines(0,0,w,h,Math.round(w/1.4),true,'#6f7f63',.5);
  else if(t==='pavement'||t==='drive')s=`<rect width="${w}" height="${h}" fill="#d9d9d6"/>`+lines(0,0,w,h,Math.round(w/4),true,'#9a9a96',.7)+`<line x1="0" y1=".15" x2="${w}" y2=".15" stroke="${INK}" stroke-width=".1"/>`;
  else if(t==='steps')s=`<rect y="${h*.55}" width="${w}" height="${h*.45}" fill="#c9c9c4" stroke="${INK}" stroke-width=".07"/><rect x="${w*.12}" y="${h*.18}" width="${w*.76}" height="${h*.4}" fill="#d8d8d2" stroke="${INK}" stroke-width=".07"/>`;
  else if(t==='fence'||t==='fencedark'){const c=t==='fence'?PAL.timber:PAL.dark;
   for(let i=0;i<Math.round(w/1.1);i++)s+=`<rect x="${i*1.1}" width=".65" height="${h}" fill="${c}"/>`;}
  else if(t==='bollards'){for(let i=0;i<5;i++){const x=w*(i+.5)/5;s+=`<rect x="${x-.3}" y="${h*.25}" width=".6" height="${h*.75}" fill="${PAL.dark}"/><circle cx="${x}" cy="${h*.32}" r=".28" fill="#f2d492"/>`;}}
  else if(t==='water')s=`<rect width="${w}" height="${h}" fill="#b9c8cc" stroke="${INK}" stroke-width=".08"/><path d="M0 ${h*.4} Q${w*.25} ${h*.25} ${w*.5} ${h*.4} T${w} ${h*.4}" stroke="#fff" fill="none" stroke-width=".14" opacity=".8"/>`;
  else if(t==='rocks'){for(let i=0;i<Math.round(w/2);i++)s+=`<ellipse cx="${1+i*2}" cy="${h*.65}" rx="1.05" ry="${h*.38}" fill="${['#a8adb2','#8d9299','#b9bcbe'][i%3]}"/>`;s+=shrubs(0,0,w,h*.7);}
  else s=`<rect width="${w}" height="${h}" fill="#d8d5cd" stroke="${INK}" stroke-width=".08"/>`;
 } else { /* extras */
  if(t==='washer'||t==='light')s=`<rect x="${w*.3}" width="${w*.4}" height="${h}" fill="${PAL.dark}"/><polygon class="depth-only" points="${w*.5},${h*.15} 0,${-h*.5} ${w},${-h*.5}" fill="#f2d492" opacity=".35"/><polygon class="depth-only" points="${w*.5},${h*.85} 0,${h*1.5} ${w},${h*1.5}" fill="#f2d492" opacity=".3"/>`;
  else if(t==='downlights'){s=`<rect width="${w}" height=".35" fill="${PAL.dark}"/>`;for(let i=0;i<5;i++){const x=w*(i+.5)/5;s+=`<circle cx="${x}" cy=".55" r=".3" fill="#f2d492"/><polygon class="depth-only" points="${x},.7 ${x-1.1},${h} ${x+1.1},${h}" fill="#f2d492" opacity=".22"/>`;}}
  else if(t.startsWith('name')||t==='sign'||t==='number')s=`<rect width="${w}" height="${h}" fill="${t==='namebrass'?'#b08d57':t==='namestone'?PAL.stone:PAL.dark}"/><text x="${w/2}" y="${h*.68}" text-anchor="middle" font-size="${Math.min(1.1,h*.55)}" fill="#fff" font-family="Georgia,serif" letter-spacing=".15">${t==='number'?'27':'RESIDENCE'}</text>`;
  else if(t.startsWith('column'))s=`<rect width="${w}" height="${h}" fill="${t==='columndark'?PAL.dark:t==='columntimber'?PAL.timber:'#d5d5d0'}" stroke="${INK}" stroke-width=".08"/>`+(t==='columntimber'?lines(0,0,w,h,4,true,'#7a4f30',.4):'');
  else if(t==='fin')s=lines(0,0,w,h,4,true,PAL.dark,.9)+`<rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width=".08"/>`;
  else if(t==='louvre'||t==='acscreen')s=`<rect width="${w}" height="${h}" fill="#9aa0a4" stroke="${INK}" stroke-width=".08"/>`+lines(0,0,w,h,Math.round(h/.6),false,'#000',.4);
  else if(t==='car')s=`<path d="M${w*.05} ${h*.78} L${w*.14} ${h*.45} Q${w*.3} ${h*.18} ${w*.52} ${h*.16} L${w*.78} ${h*.2} Q${w*.94} ${h*.34} ${w*.97} ${h*.78} Z" fill="#6b7075" opacity=".9"/><rect x="${w*.3}" y="${h*.24}" width="${w*.4}" height="${h*.24}" fill="${GLASS}"/><circle cx="${w*.24}" cy="${h*.8}" r="${h*.17}" fill="#2c2f32"/><circle cx="${w*.78}" cy="${h*.8}" r="${h*.17}" fill="#2c2f32"/>`;
  else if(t==='person')s=`<circle cx="${w/2}" cy="${h*.1}" r="${w*.3}" fill="#8a7a68"/><path d="M${w/2} ${h*.2} L${w/2} ${h*.58} M${w/2} ${h*.58} L${w*.2} ${h} M${w/2} ${h*.58} L${w*.8} ${h} M${w/2} ${h*.32} L${w*.12} ${h*.55} M${w/2} ${h*.32} L${w*.88} ${h*.55}" stroke="#4a4e52" stroke-width=".3" fill="none"/>`;
  else if(t==='lamp')s=`<line x1="${w/2}" y1="${h*.18}" x2="${w/2}" y2="${h}" stroke="${PAL.dark}" stroke-width=".3"/><circle cx="${w/2}" cy="${h*.12}" r="${w*.34}" fill="#f2d492" stroke="${INK}" stroke-width=".08"/>`;
  else if(t==='balcplanter'||t==='winbox')s=shrubs(0,0,w,h*.8)+`<rect y="${h*.62}" width="${w}" height="${h*.38}" fill="${PAL.dark}"/>`;
  else if(t==='bench')s=`<rect width="${w}" height="${h*.3}" fill="#c9c9c4" stroke="${INK}" stroke-width=".07"/><rect x="${w*.1}" y="${h*.3}" width="${w*.14}" height="${h*.7}" fill="#a9a9a4"/><rect x="${w*.76}" y="${h*.3}" width="${w*.14}" height="${h*.7}" fill="#a9a9a4"/>`;
  else if(t==='bike')s=`<circle cx="${w*.22}" cy="${h*.72}" r="${h*.26}" fill="none" stroke="${INK}" stroke-width=".16"/><circle cx="${w*.78}" cy="${h*.72}" r="${h*.26}" fill="none" stroke="${INK}" stroke-width=".16"/><path d="M${w*.22} ${h*.72} L${w*.48} ${h*.34} L${w*.78} ${h*.72} L${w*.4} ${h*.72} Z" fill="none" stroke="${INK}" stroke-width=".16"/>`;
  else s=`<rect width="${w}" height="${h}" fill="${t==='gap'||t==='gapH'?'#2c2f32':'#c9c9c4'}" stroke="${INK}" stroke-width=".07"/>`;
 }
 return s;
}

/* ---------- 10 presets ---------- */
function preset(name,desc,volumes,items){return{name,desc,volumes,
 items:items.map(a=>{const e=byName(a[0]);if(!e)console.error('missing',a[0]);
  return{el:e.id,x:a[1],y:a[2],w:a[3]||e.w,h:a[4]||e.h};})};}
const PRESETS=[
preset('01 · Casa Bosques — Pin Match','G+1 · timber centre · charcoal garage · stone wall',
 [{x:36,y:30,w:15,h:38,r:'beige'},{x:51,y:26,w:12,h:42,r:'grey'},{x:63,y:17,w:49,h:51,r:'main'}],
 [['Tree Canopy Large',10,26,15,28],['Tree Behind Roof',82,1,32,18],
  ['Stacked Stone Wall',5,52,31,11],['Planter Shrubs',5,58.5,31,5.5],
  ['Full Height Glass Window',39,34,9,19],['Tall Narrow Window',54,32,5,13],
  ['Flat Parapet Slab',62,15,51,3.4],['Timber Slat Horizontal',76,22,24,19],
  ['Tall Narrow Pair Window',66,22,7,19],['Tall Narrow Pair Window',102,22,7,19],
  ['Horizontal Band Charcoal',63,42,49,2.2],['Charcoal Sectional Windows',66,47,43,19],
  ['Recessed Dark Door',52,47,10,19],['Entrance Canopy Dark',50,45,14,1.4],
  ['Concrete Pillar',34,52,2.4,14],['Pavement Slab',2,68,116,3]]),
preset('02 · Timber Cube G+1','G+1 · no garage · garden front',
 [{x:28,y:24,w:52,h:44,r:'main'},{x:80,y:32,w:18,h:36,r:'beige'}],
 [['Tree Canopy Large',6,20,13,24],['Flat Parapet Slab',27,21.6,54,3],
  ['Timber Slat Horizontal',44,28,24,17],['Tall Narrow Window',33,28,6,17],['Tall Narrow Window',71,28,6,17],
  ['Charcoal Pivot Door',50,48,8,18],['Wide Horizontal Window',33,52,13,8],['Wide Horizontal Window',63,52,13,8],
  ['Full Height Glass Window',84,38,10,18],['Stacked Stone Wall',84,58,24,8],['Planter Shrubs',28,63,50,4.4],['Pavement Slab',2,68,116,3]]),
preset('03 · Stone & Glass G+2','G+2 · stone base · glass band',
 [{x:30,y:12,w:56,h:56,r:'main'},{x:86,y:22,w:16,h:46,r:'grey'}],
 [['Tree Behind Roof',78,2,26,15],['Flat Parapet Slab',29,9.6,58,3],
  ['Floor Band Glass Window',36,16,44,13],['Horizontal Band Charcoal',30,30,56,2],
  ['Timber Slat Vertical',38,34,14,15],['Tall Narrow Pair Window',58,34,8,15],['Tall Narrow Pair Window',72,34,8,15],
  ['Stacked Stone Grey',30,51,56,17],['Recessed Dark Door',52,52,9,16],['Slit Vertical Window',90,28,3,16],
  ['Charcoal Sectional',88,52,14,16],['Planter Long Concrete',30,65,56,3],['Pavement Slab',2,68,116,3]]),
preset('04 · Narrow Plot 25 ft','G+2 · 25 ft · vertical timber strip',
 [{x:44,y:10,w:32,h:58,r:'main'}],
 [['Tree Canopy Small',26,24,10,20],['Flat Parapet Slab',43,7.6,34,3],
  ['Accent Strip Timber',70,13,4,34],['Tall Narrow Pair Window',49,15,9,16],['Wide Horizontal Window',49,34,16,8],
  ['Tall Narrow Window',49,45,6,12],['Charcoal Panel Door',60,50,7,18],['Entrance Canopy Dark',58,48,12,1.3],
  ['Stacked Stone Wall',12,56,30,10],['Planter Shrubs',12,63,30,4],['Pavement Slab',2,68,116,3]]),
preset('05 · Wide Villa 50 ft','G+1 · wide · double garage',
 [{x:14,y:26,w:44,h:42,r:'beige'},{x:58,y:20,w:52,h:48,r:'main'}],
 [['Tree Canopy Large',96,8,14,22],['Flat Parapet Slab',57,17.6,54,3.2],['Thin Roof Slab',13,23.8,46,2.4],
  ['Timber Slat Horizontal',72,25,26,17],['Tall Narrow Window',63,25,6,17],['Tall Narrow Window',101,25,6,17],
  ['Full Height Glass Window',20,32,12,20],['Wide Horizontal Window',36,34,16,9],
  ['Double Garage',62,47,46,19],['Double Timber Door',30,49,11,17],['Planter Shrubs',14,63,44,4.4],['Pavement Slab',2,68,116,3]]),
preset('06 · Concrete Minimal G+3','G+3 · concrete · slit windows',
 [{x:34,y:4,w:52,h:64,r:'grey'},{x:86,y:16,w:16,h:52,r:'main'}],
 [['Flat Parapet Slab',33,1.8,54,2.8],['Concrete Panel Joints',38,8,20,16],['Slit Pair Window',64,8,7,16],
  ['Wide Horizontal Window',40,28,18,8],['Timber Slat Horizontal',64,27,18,12],
  ['Tall Narrow Pair Window',40,42,9,14],['Tall Narrow Pair Window',56,42,9,14],['Slit Vertical Window',74,42,3.4,14],
  ['Charcoal Sectional Windows',38,58,30,10],['Recessed Dark Door',72,56,8,12],['Slit Vertical Window',91,22,3.4,20],
  ['Planter Long Concrete',34,65.5,52,2.6],['Pavement Slab',2,68,116,3]]),
preset('07 · Beige Courtyard G+1','G+1 · beige · courtyard gate',
 [{x:40,y:24,w:46,h:44,r:'beige'},{x:86,y:32,w:16,h:36,r:'main'}],
 [['Tree Canopy Large',14,14,15,28],['Flat Parapet Slab',39,21.6,48,3],
  ['Stacked Stone Beige',46,28,20,16],['Tall Narrow Window',71,28,6,16],['Tall Narrow Window',80,28,5,16],
  ['Side Lights Both Door',56,48,12,18],['Wide Horizontal Window',42,52,12,8],['Full Height Glass Window',89,38,10,18],
  ['Slat Gate Timber',8,54,24,13],['Stone Pillar Pair',6,52,4,15],['Planter Shrubs',40,63,46,4.4],['Pavement Slab',2,68,116,3]]),
preset('08 · Charcoal Contrast G+2','G+2 · charcoal panels · timber accent',
 [{x:28,y:14,w:58,h:54,r:'main'}],
 [['Tree Behind Roof',72,2,26,15],['Deep Fascia Band',27,11.4,60,3.4],
  ['Charcoal Panel',34,18,22,16],['Timber Slat Horizontal',60,18,20,16],
  ['Floor Band Glass Window',34,37,46,12],['Horizontal Band Timber',28,50,58,2.4],
  ['Charcoal Sectional Windows',34,54,32,14],['Timber Slat Door',72,52,8,16],['Wall Washer Up Down',68,54,2,4],
  ['Stacked Stone Wall',88,56,22,10],['Planter Shrubs',88,63,22,4],['Pavement Slab',2,68,116,3]]),
preset('09 · Rental Repeat G+3','G+3 · repeat floors · shutters ground',
 [{x:26,y:4,w:68,h:64,r:'main'}],
 [['Flat Parapet Slab',25,1.8,70,2.8],
  ['Timber Slat Horizontal',56,8,20,12],['Tall Narrow Window',34,8,7,12],['Tall Narrow Window',81,8,7,12],
  ['Timber Slat Horizontal',56,23,20,12],['Tall Narrow Window',34,23,7,12],['Tall Narrow Window',81,23,7,12],
  ['Timber Slat Horizontal',56,38,20,12],['Tall Narrow Window',34,38,7,12],['Tall Narrow Window',81,38,7,12],
  ['Roller Shutter Grey',32,54,24,14],['Roller Shutter Charcoal',60,54,24,14],['Charcoal Panel Door',87,54,6,14],
  ['Pavement Slab',2,68,116,3]]),
preset('10 · Garden House G+1','G+1 · glass · pergola · planters',
 [{x:32,y:26,w:48,h:42,r:'main'},{x:80,y:34,w:18,h:34,r:'beige'}],
 [['Tree Canopy Large',8,16,14,26],['Tree Canopy Small',98,20,11,20],
  ['Timber Soffit Slab',31,23.4,50,2.8],['Sliding Wide Window',38,30,26,17],['Timber Slat Vertical',68,30,9,17],
  ['Glass Pivot Door',48,50,8,16],['Wide Horizontal Window',34,53,12,8],['Wide Horizontal Window',60,53,12,8],
  ['Pergola Timber',80,30,18,2],['Full Height Glass Window',84,38,11,18],
  ['Planter Shrubs',32,63,48,4.4],['Grass Strip',80,65,28,2.6],['Pavement Slab',2,68,116,3]])
];

/* ---------- state ---------- */
let uid=1, state=null, sel=null, undoStack=[], redoStack=[];
function loadPreset(i){const p=PRESETS[i];
 state={preset:i,name:p.name,volumes:JSON.parse(JSON.stringify(p.volumes)),
  items:p.items.map(a=>({uid:uid++,...a,flip:false})),pal:0,depth:true};
 sel=null;save();render();}
function save(){try{localStorage.setItem('popfacade-v4',JSON.stringify(state));$('#saveState').textContent='Autosaved';}catch(e){}}
function snapshot(){undoStack.push(JSON.stringify(state));if(undoStack.length>60)undoStack.shift();redoStack=[];}

/* ---------- scene SVG ---------- */
function sceneSVG(forExport){
 const pal=PALETTES[state.pal];PAL=pal;
 let s=`<svg id="scene" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elevation">`;
 s+=`<defs><filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>`;
 s+=`<rect width="120" height="80" fill="#fbfaf7"/>`;
 /* watercolour grey washes */
 s+=`<g opacity=".5" filter="url(#soft)"><ellipse cx="58" cy="18" rx="34" ry="13" fill="#c9ccce"/>
     <ellipse cx="24" cy="34" rx="17" ry="11" fill="#d4d6d7"/><ellipse cx="98" cy="26" rx="18" ry="10" fill="#cfd2d0"/>
     <ellipse cx="58" cy="74" rx="52" ry="6" fill="#c6c9cb"/></g>`;
 s+=`<g fill="#9aa0a4" opacity=".5">${[[16,44],[20,47],[104,40],[12,40],[108,46]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r=".55"/>`).join('')}</g>`;
 /* trees behind volumes */
 state.items.filter(it=>{const e=byId(it.el);return e&&e.kind==='bound'&&/tree/.test(e.v.t||'');})
  .forEach(it=>{const e=byId(it.el);s+=`<g class="el" data-uid="${it.uid}" transform="translate(${it.x} ${it.y})">${drawEl(e,it.w,it.h)}</g>`;});
 /* volumes */
 state.volumes.forEach(v=>{const fill={main:pal.main,beige:pal.beige,grey:pal.grey}[v.r]||pal.main;
  s+=`<rect x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" fill="${fill}" stroke="${INK}" stroke-width=".14"/>`;
  if(state.depth)s+=`<polygon points="${v.x+v.w},${v.y} ${v.x+v.w+2.2},${v.y-1.6} ${v.x+v.w+2.2},${v.y+v.h-1.6} ${v.x+v.w},${v.y+v.h}" fill="#000" opacity=".10"/>`;});
 /* items */
 state.items.forEach(it=>{const e=byId(it.el);if(!e||(e.kind==='bound'&&/tree/.test(e.v.t||'')))return;
  s+=`<g class="el${sel===it.uid&&!forExport?' sel':''}" data-uid="${it.uid}" transform="translate(${it.x} ${it.y})${it.flip?` translate(${it.w} 0) scale(-1 1)`:''}">`;
  if(state.depth&&['win','door','gate','panel','roof'].includes(e.kind))s+=`<rect class="depth-only" x=".7" y=".9" width="${it.w}" height="${it.h}" fill="#3c4043" opacity=".13"/>`;
  s+=drawEl(e,it.w,it.h);
  if(sel===it.uid&&!forExport)s+=`<rect class="sel-frame" x="-.6" y="-.6" width="${it.w+1.2}" height="${it.h+1.2}"/>
   <g class="grip" data-grip="se"><circle cx="${it.w+.6}" cy="${it.h+.6}" r="2.6" fill="transparent"/><circle cx="${it.w+.6}" cy="${it.h+.6}" r="1.05" fill="#fff" stroke="#1D4ED8" stroke-width=".28"/></g>`;
  s+=`</g>`;});
 s+=`<line x1="0" y1="68" x2="120" y2="68" stroke="${INK}" stroke-width=".16"/>`;
 if(!state.depth)s=s.replace(/class="depth-only"[^>]*>/g,m=>m.replace('/>',' opacity="0"/>'));
 return s+'</svg>';
}
function render(){$('#stage').innerHTML=sceneSVG(false);
 $('#stageTitle').textContent=state.name;
 $('#depthBtn').textContent='Depth: '+(state.depth?'On':'Off');
 $('#depthBtn').classList.toggle('on',state.depth);
 renderLayers();renderInspector();bindStage();}

/* ---------- library / presets / layers / inspector ---------- */
function thumb(e){PAL=PALETTES[state?state.pal:0];
 const vb=`-1 -1 ${e.w+2} ${e.h+2}`;
 return `<svg class="lib-thumb" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><rect x="-1" y="-1" width="${e.w+2}" height="${e.h+2}" fill="#fbfaf7"/>${drawEl(e,e.w,e.h)}</svg>`;}
function renderLibrary(filter=''){
 const q=filter.trim().toLowerCase();let html='',shown=0;
 CATS.forEach(([cat,count])=>{const items=EL.filter(e=>e.cat===cat&&(!q||e.name.toLowerCase().includes(q)));
  if(!items.length)return;shown+=items.length;
  html+=`<div class="lib-cat"><button class="lib-cat-head" data-cat="${esc(cat)}"><span class="lib-chev">▾</span><span class="lib-cat-label">${esc(cat)}</span><span class="lib-cat-count">${count}</span></button>
   <div class="lib-grid" data-grid="${esc(cat)}">`+
   items.map(e=>`<div class="lib-card"><button class="lib-item" data-add="${e.id}" title="Add ${esc(e.name)}">${thumb(e)}<span class="lib-name">${esc(e.name)}</span><span class="lib-size">${e.w} × ${e.h} ft</span></button></div>`).join('')+
   `</div></div>`;});
 $('#libList').innerHTML=html||'<p class="hint">No elements match.</p>';
 $('#libCount').textContent=`Showing ${shown} of 200 elements · simple clean library`;
 $$('#libList [data-add]').forEach(b=>b.onclick=()=>addElement(b.dataset.add));
 $$('#libList .lib-cat-head').forEach(b=>b.onclick=()=>{const g=$(`[data-grid="${CSS.escape(b.dataset.cat)}"]`);
  g.hidden=!g.hidden;b.querySelector('.lib-chev').textContent=g.hidden?'▸':'▾';});}
function renderPresets(){
 $('#presetList').innerHTML=PRESETS.map((p,i)=>`<button class="preset-item" data-preset="${i}"><span><strong>${esc(p.name)}</strong><br><small>${esc(p.desc)}</small></span></button>`).join('');
 $$('#presetList [data-preset]').forEach(b=>b.onclick=()=>{snapshot();loadPreset(+b.dataset.preset);closeSheets();});}
function renderLayers(){
 $('#layerList').innerHTML=[...state.items].reverse().map(it=>{const e=byId(it.el);
  return `<button class="layer-item${sel===it.uid?' sel':''}" data-layer="${it.uid}"><span>${esc(e?e.name:it.el)}</span></button>`;}).join('')||'<p class="hint">No elements yet.</p>';
 $$('#layerList [data-layer]').forEach(b=>b.onclick=()=>{sel=+b.dataset.layer;render();});}
function cur(){return state.items.find(i=>i.uid===sel);}
function renderInspector(){const it=cur(),box=$('#inspBody');
 if(!it){box.innerHTML='<p class="hint">Tap an element on the elevation, or add one from Elements · 200. Drag to move, drag the blue grip to resize.</p>';return;}
 const e=byId(it.el);
 box.innerHTML=`<div class="insp-name">${esc(e.name)}</div><div class="insp-cat">${esc(e.cat)}</div>
  <label>Width ft <span class="val">${it.w.toFixed(1)}</span><input id="insW" type="range" min="1" max="60" step="0.5" value="${it.w}"></label>
  <label>Height ft <span class="val">${it.h.toFixed(1)}</span><input id="insH" type="range" min="0.8" max="40" step="0.5" value="${it.h}"></label>
  <div class="row"><button id="flipBtn">⇋ Flip</button><button id="dupBtn">Duplicate</button></div>
  <div class="row"><button id="frontBtn">Bring front</button><button id="delBtn">Delete</button></div>`;
 $('#insW').oninput=ev=>{it.w=+ev.target.value;save();render();};
 $('#insH').oninput=ev=>{it.h=+ev.target.value;save();render();};
 $('#flipBtn').onclick=()=>{snapshot();it.flip=!it.flip;save();render();};
 $('#dupBtn').onclick=()=>{snapshot();const c={...it,uid:uid++,x:it.x+2,y:it.y+2};state.items.push(c);sel=c.uid;save();render();};
 $('#frontBtn').onclick=()=>{snapshot();state.items=state.items.filter(i=>i!==it);state.items.push(it);save();render();};
 $('#delBtn').onclick=()=>{snapshot();state.items=state.items.filter(i=>i!==it);sel=null;save();render();};}
function addElement(id){const e=byId(id);snapshot();
 const it={uid:uid++,el:id,x:52-e.w/2,y:44-e.h/2,w:e.w,h:e.h,flip:false};
 state.items.push(it);sel=it.uid;save();render();closeSheets();}

/* ---------- drag + grip ---------- */
function svgPoint(ev){const svg=$('#scene'),r=svg.getBoundingClientRect();
 return{x:(ev.clientX-r.left)/r.width*120,y:(ev.clientY-r.top)/r.height*80};}
function bindStage(){const svg=$('#scene');if(!svg)return;
 svg.addEventListener('pointerdown',ev=>{
  const grip=ev.target.closest('[data-grip]'),g=ev.target.closest('g.el');
  if(!g){sel=null;render();return;}
  const it=state.items.find(i=>i.uid===+g.dataset.uid);if(!it)return;
  sel=it.uid;snapshot();const p0=svgPoint(ev),o={...it};
  const move=e2=>{const p=svgPoint(e2);
   if(grip){it.w=Math.max(1,o.w+(p.x-p0.x));it.h=Math.max(.8,o.h+(p.y-p0.y));}
   else{it.x=o.x+(p.x-p0.x);it.y=o.y+(p.y-p0.y);}
   $('#stage').innerHTML=sceneSVG(false);bindStage();};
  const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);save();render();};
  addEventListener('pointermove',move);addEventListener('pointerup',up);render();});}

/* ---------- sheets / tabs ---------- */
function closeSheets(){document.body.classList.remove('show-left','show-right');$('#sheetBackdrop').hidden=true;}
function openSheet(side){closeSheets();document.body.classList.add(side);$('#sheetBackdrop').hidden=false;}

/* ---------- colourways / export ---------- */
function openColourways(){const keep=state.pal;
 $('#cwGrid').innerHTML=PALETTES.map((p,i)=>{state.pal=i;
  return `<button class="cw-card" data-cw="${i}">${sceneSVG(true)}<span class="cw-name">${esc(p.name)}</span><span class="cw-apply">Tap to apply</span></button>`;}).join('');
 state.pal=keep;$('#colourwayModal').hidden=false;
 $$('#cwGrid [data-cw]').forEach(b=>b.onclick=()=>{snapshot();state.pal=+b.dataset.cw;
  $('#colourwayModal').hidden=true;save();render();});}
function exportPNG(){const svg=sceneSVG(true).replace('<svg ','<svg width="1920" height="1280" ');
 const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=1920;c.height=1280;
  c.getContext('2d').drawImage(img,0,0,1920,1280);
  const a=document.createElement('a');a.download='popfacade-v4-elevation.png';a.href=c.toDataURL('image/png');a.click();};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}

/* ---------- init ---------- */
function init(){
 let restored=null;try{restored=JSON.parse(localStorage.getItem('popfacade-v4'));}catch(e){}
 if(restored&&restored.items&&restored.volumes){state=restored;uid=Math.max(1,...state.items.map(i=>i.uid+1));}
 else loadPreset(0);
 renderPresets();renderLibrary();render();
 $('#libSearch').oninput=e=>renderLibrary(e.target.value);
 $$('#leftTabs button').forEach(b=>b.onclick=()=>{
  $$('#leftTabs button').forEach(x=>x.classList.toggle('on',x===b));
  $$('[data-left-tab-panel]').forEach(p=>p.hidden=p.dataset.leftTabPanel!==b.dataset.leftTabBtn);});
 $('#libToggle').onclick=()=>openSheet('show-left');
 $('#inspToggle').onclick=()=>openSheet('show-right');
 $('#sheetBackdrop').onclick=closeSheets;
 $$('[data-close-sheet]').forEach(b=>b.onclick=closeSheets);
 $('#depthBtn').onclick=()=>{snapshot();state.depth=!state.depth;save();render();};
 $('#colourwayBtn').onclick=openColourways;
 $('#cwClose').onclick=()=>{$('#colourwayModal').hidden=true;render();};
 $('#pngBtn').onclick=exportPNG;
 $('#undoBtn').onclick=()=>{if(!undoStack.length)return;redoStack.push(JSON.stringify(state));
  state=JSON.parse(undoStack.pop());sel=null;save();render();};
 $('#redoBtn').onclick=()=>{if(!redoStack.length)return;undoStack.push(JSON.stringify(state));
  state=JSON.parse(redoStack.pop());sel=null;save();render();};
 $('#blankBtn').onclick=()=>{snapshot();state={preset:-1,name:'Blank elevation',
  volumes:[{x:34,y:22,w:52,h:46,r:'main'}],items:[],pal:0,depth:true};sel=null;save();render();closeSheets();};
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z')$('#undoBtn').click();
  if((e.key==='Delete'||e.key==='Backspace')&&cur()&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))$('#delBtn')?.click();});
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js?v=4.0').catch(()=>{});
 window.__pop={EL,PRESETS,get state(){return state},loadPreset};
}
document.addEventListener('DOMContentLoaded',init);
