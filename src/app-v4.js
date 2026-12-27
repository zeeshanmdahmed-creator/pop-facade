/* PopFacade v4.5 — simple clean redesign in the Casa Bosques de la Huerta language.
   Exactly 200 elements, exactly 10 presets. Hand-watercolour engine v5: ink bleed, wash pooling, paper grain, splatter. */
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
 {name:'Casa Original',main:'#e0dfdd',beige:'#cdc5b7',grey:'#bcbcbb',timber:'#b3855e',dark:'#4c4f4e',stone:'#77828c'},
 {name:'Stone & Timber',main:'#ece9e2',beige:'#cfc4ae',grey:'#a9adb0',timber:'#ac8464',dark:'#33373b',stone:'#7e858d'},
 {name:'Concrete Calm',main:'#e3e4e2',beige:'#d5d0c6',grey:'#9ea3a6',timber:'#b98a63',dark:'#2f3337',stone:'#878d93'},
 {name:'Warm Beige',main:'#f0ebe1',beige:'#dcc7a8',grey:'#bcb6aa',timber:'#c19168',dark:'#45403a',stone:'#9a958a'},
 {name:'Charcoal Contrast',main:'#e9eaea',beige:'#c9c9c4',grey:'#8f959a',timber:'#b07d55',dark:'#232629',stone:'#767d84'},
 {name:'Soft Greige',main:'#eae7e0',beige:'#d3c9b8',grey:'#b2aca0',timber:'#bd9068',dark:'#3d3a36',stone:'#8f8a80'}];
let PAL=PALETTES[0];
const INK='#1e2226', GLASS='#e8ecec', GLASS2='#c9d2d4';
let CLIP=0, CLIPSEQ=0, DETAIL=1, DEPTH=true, COL=null, FOL=null;
function shade(hex,k){const n=parseInt(String(hex).replace('#',''),16);if(isNaN(n))return hex;
 let r=n>>16&255,g=n>>8&255,b=n&255;const t=k>0?255:0,a=Math.abs(k);
 r=Math.round(r+(t-r)*a);g=Math.round(g+(t-g)*a);b=Math.round(b+(t-b)*a);
 return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');}
function lum(hex){const n=parseInt(String(hex).replace('#',''),16);return isNaN(n)?.5:((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255;}
/* seeded rng so every render is identical */
function rng(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const f2=n=>Math.round(n*100)/100;
function blobPath(cx,cy,rx,ry,seed,irr=.32){const R=rng(seed),n=14;let pts=[];
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=1-irr/2+R()*irr;
  pts.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k]);}
 let d=`M${f2((pts[0][0]+pts[n-1][0])/2)} ${f2((pts[0][1]+pts[n-1][1])/2)}`;
 for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n];
  d+=` Q${f2(p[0])} ${f2(p[1])} ${f2((p[0]+q[0])/2)} ${f2((p[1]+q[1])/2)}`;}
 return d+'Z';}
/* translucent watercolour wash blobs inside a box */
function washIn(x,y,w,h,cols,op,seed,n=5){const R=rng(seed);let s='';
 for(let i=0;i<n;i++){const cx=x+w*(.08+R()*.84),cy=y+h*(.08+R()*.84),rx=w*(.2+R()*.34),ry=h*(.18+R()*.36),col=cols[i%cols.length];
  /* pooling: darker rim lobe, mid wash, pale centre — wet-on-wet */
  s+=`<path d="${blobPath(cx,cy,rx,ry,seed+i*17,.62)}" fill="${col}" opacity="${f2(op*(0.75+R()*0.8))}"/>`
   +`<path d="${blobPath(cx+(R()-.5)*rx*.5,cy+(R()-.5)*ry*.5,rx*.68,ry*.68,seed+i*29,.66)}" fill="${col}" opacity="${f2(op*(0.55+R()*0.7))}"/>`
   +`<path d="${blobPath(cx+(R()-.5)*rx*.4,cy+(R()-.5)*ry*.4,rx*.36,ry*.36,seed+i*41,.7)}" fill="#ffffff" opacity="${f2(op*(0.35+R()*0.5))}"/>`;
  for(let k=0;k<4;k++){const a=R()*6.28;s+=`<path d="${blobPath(cx+Math.cos(a)*rx*.92,cy+Math.sin(a)*ry*.92,rx*(.12+R()*.18),ry*(.12+R()*.18),seed+i*53+k*7,.7)}" fill="${col}" opacity="${f2(op*(0.5+R()*0.7))}"/>`;}}
 return s;}
/* pigment pooling along inside edges + drips + dry-brush gaps */
function poolEdges(x,y,w,h,base,seed,dark=false){const R=rng(seed);let s='';
 const pc=dark?'#101214':shade(base,-.38);const pm=dark?.45:1;
 s+=`<rect x="${x}" y="${y}" width="${w}" height="${f2(Math.min(1.1,h*.1))}" fill="${pc}" opacity="${.16*pm}"/>`
  +`<rect x="${x}" y="${f2(y+h-Math.min(1.5,h*.14))}" width="${w}" height="${f2(Math.min(1.5,h*.14))}" fill="${pc}" opacity="${.3*pm}"/>`
  +`<rect x="${x}" y="${y}" width="${f2(Math.min(.9,w*.07))}" height="${h}" fill="${pc}" opacity="${.2*pm}"/>`
  +`<rect x="${f2(x+w-Math.min(.9,w*.07))}" y="${y}" width="${f2(Math.min(.9,w*.07))}" height="${h}" fill="${pc}" opacity="${.24*pm}"/>`;
 for(let i=0;i<(DETAIL?7:2);i++){const dx=x+w*R();s+=`<path d="M${f2(dx)} ${y} q${f2((R()-.5)*.8)} ${f2(h*(.3+R()*.4))} ${f2((R()-.5)*1.1)} ${f2(h*(.55+R()*.45))}" stroke="${pc}" stroke-width="${f2(.14+R()*.3)}" fill="none" opacity="${f2(.09+R()*.18)}" stroke-linecap="round"/>`;}
 for(let i=0;i<(DETAIL?6:2);i++){const dy=y+h*R();s+=`<path d="M${x} ${f2(dy)} q${f2(w*.35)} ${f2((R()-.5)*.9)} ${f2(w*(.6+R()*.4))} ${f2((R()-.5)*1.2)}" stroke="#ffffff" stroke-width="${f2(.12+R()*.26)}" fill="none" opacity="${f2(.06+R()*.12)}" stroke-linecap="round"/>`;}
 return s;}
function speckle(x,y,w,h,seed,n,col,op=.16){const R=rng(seed);let s='';
 for(let i=0;i<n;i++){const cx=x+R()*w,cy=y+R()*h,r=.05+R()*.17;
  s+=`<path d="${blobPath(cx,cy,r,r*(.55+R()*.7),seed+i*3,.75)}" fill="${col}" opacity="${f2(op*(0.45+R()*1.15))}"/>`;}
 return s;}
/* hand-inked rectangle: slight wobble on every edge */
function inkRect(x,y,w,h,fill,sw=.13,seed=7,extra=''){const R=rng(seed),j=()=> (R()-.5)*.22;
 const seg=(x1,y1,x2,y2)=>{const mx=(x1+x2)/2+j(),my=(y1+y2)/2+j();return `Q${f2(mx)} ${f2(my)} ${f2(x2+j())} ${f2(y2+j())}`;};
 const d=`M${f2(x+j())} ${f2(y+j())} ${seg(x,y,x+w,y)} ${seg(x+w,y,x+w,y+h)} ${seg(x+w,y+h,x,y+h)} ${seg(x,y+h,x,y)}Z`;
 /* ink bleed halo, main hand stroke, dry second pass */
 return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${f2(sw*2.6)}" stroke-linejoin="round" opacity=".16"/>`
  +`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" opacity=".92" ${extra}/>`
  +`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${f2(sw*.45)}" stroke-linejoin="round" opacity=".4" transform="translate(.07 .05)"/>`;}
function clipBox(x,y,w,h){const id='c'+CLIPSEQ+'_'+(++CLIP);
 return{id,open:`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`};}
function lines(x,y,w,h,n,vert,col,op=.35,sw=.07){const R=rng(1000+n*7+(vert?3:5));let s='';for(let i=1;i<n;i++){const p=i/n,j=()=>(R()-.5)*.24;
 s+=vert?`<path d="M${f2(x+w*p+j())} ${y} q${j()} ${f2(h*.35)} ${j()} ${f2(h*.68)} t${j()} ${f2(h*.32)}" stroke="${col}" stroke-width="${sw}" fill="none" opacity="${op}" stroke-linecap="round"/>`
        :`<path d="M${x} ${f2(y+h*p+j())} q${f2(w*.35)} ${j()} ${f2(w*.68)} ${j()} t${f2(w*.32)} ${j()}" stroke="${col}" stroke-width="${sw}" fill="none" opacity="${op}" stroke-linecap="round"/>`;}return s;}

/* ---- stacked stone: individual blue-grey stones, dark mortar ---- */
function stoneTex(x,y,w,h,base,seed=31){base=(COL&&COL.main)||base||PAL.stone;const R=rng(seed),c=clipBox(x,y,w,h);
 let s=c.open+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(base,-.48)}"/>`;
 const cols=[.34,.08,.52,-.06,.62,.16,-.2,.42,0].map(k=>shade(base,k));
 const rh=Math.max(.34,Math.min(.72,h/13));let yy=y;
 while(yy<y+h-.1){let xx=x-R()*1.4;const hh=Math.min(rh*(0.85+R()*.35),y+h-yy);
  while(xx<x+w){const ww=.3+R()*1.5;
   const jj=()=>(R()-.5)*.16,sc=cols[(R()*cols.length)|0];
   s+=`<path d="M${f2(xx+.05+jj())} ${f2(yy+.05+jj())} L${f2(xx+ww*.5+jj())} ${f2(yy+.02+jj())} L${f2(xx+ww-.05+jj())} ${f2(yy+.07+jj())} L${f2(xx+ww-.03+jj())} ${f2(yy+hh-.05+jj())} L${f2(xx+ww*.45+jj())} ${f2(yy+hh-.02+jj())} L${f2(xx+.04+jj())} ${f2(yy+hh-.08+jj())}Z" fill="${sc}"/>`
     +`<path d="${blobPath(xx+ww*(.25+R()*.4),yy+hh*.34,ww*.3,hh*.24,seed+((xx*10+yy)|0),.6)}" fill="#fff" opacity="${f2(.05+R()*.13)}"/>`
     +`<path d="${blobPath(xx+ww*(.4+R()*.4),yy+hh*.78,ww*.34,hh*.2,seed+99+((xx*7+yy)|0),.6)}" fill="#2e3a42" opacity="${f2(.12+R()*.22)}"/>`;
   xx+=ww;}
  yy+=hh;}
 s+=washIn(x,y,w,h,['#5d6d78','#c3c9ca','#46545e','#8fa0a8'],.16,seed+3,7)+speckle(x,y,w,h,seed+9,DETAIL?150:26,'#394047',.24)+speckle(x,y,w,h,seed+19,DETAIL?70:12,'#eef2f2',.2)+poolEdges(x,y,w,h,base,seed+23);
 return s+'</g>'+inkRect(x,y,w,h,'none',.13,seed);}
/* ---- timber: warm horizontal planks, grain, knots ---- */
function timberTex(x,y,w,h,base,vert,seed=47){base=(COL&&COL.main)||base||PAL.timber;const R=rng(seed),c=clipBox(x,y,w,h);
 const cols=[.14,0,.26,-.14,.06,.38,-.08,.18].map(k=>shade(base,k));
 let s=c.open+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(base,-.3)}"/>`;
 if(vert){const pw=Math.max(.7,Math.min(1.15,w/9));let xx=x;
  while(xx<x+w-.05){const ww=Math.min(pw*(0.85+R()*.3),x+w-xx);
   s+=`<rect x="${f2(xx)}" y="${y}" width="${f2(ww)}" height="${h}" fill="${cols[(R()*cols.length)|0]}"/>`;
   for(let g=0;g<3;g++){const gx=xx+ww*(.2+R()*.6);
    s+=`<path d="M${f2(gx)} ${y} q${f2((R()-.5)*.5)} ${f2(h*.33)} ${f2((R()-.5)*.4)} ${f2(h*.66)} t${f2((R()-.5)*.4)} ${f2(h*.34)}" stroke="${shade(base,-.42)}" stroke-width=".07" fill="none" opacity=".55"/>`;}
   s+=`<line x1="${f2(xx)}" y1="${y}" x2="${f2(xx)}" y2="${y+h}" stroke="${shade(base,-.42)}" stroke-width=".09" opacity=".75"/>`;xx+=ww;}
 }else{const ph=Math.max(.55,Math.min(1.05,h/18));let yy=y;
  while(yy<y+h-.05){const hh=Math.min(ph*(0.85+R()*.3),y+h-yy);
   s+=`<rect x="${x}" y="${f2(yy)}" width="${w}" height="${f2(hh)}" fill="${cols[(R()*cols.length)|0]}"/>`;
   for(let g=0;g<(DETAIL?8:3);g++){const gy=yy+hh*(.18+R()*.64);
    s+=`<path d="M${x} ${f2(gy)} q${f2(w*.3)} ${f2((R()-.5)*.35)} ${f2(w*.55)} ${f2((R()-.5)*.25)} t${f2(w*.45)} ${f2((R()-.5)*.3)}" stroke="${R()>.5?'#6e3f1e':'#eebd8d'}" stroke-width=".055" fill="none" opacity="${f2(.25+R()*.3)}"/>`;}
   if(R()>.62)s+=`<ellipse cx="${f2(x+w*(.12+R()*.76))}" cy="${f2(yy+hh/2)}" rx="${f2(.22+R()*.3)}" ry="${f2(hh*.2)}" fill="none" stroke="#7d4f2c" stroke-width=".07" opacity=".55"/>`;
   s+=`<line x1="${x}" y1="${f2(yy)}" x2="${x+w}" y2="${f2(yy)}" stroke="${shade(base,-.42)}" stroke-width=".09" opacity=".8"/>`
     +`<line x1="${x}" y1="${f2(yy+.1)}" x2="${x+w}" y2="${f2(yy+.1)}" stroke="#f0d2ac" stroke-width=".05" opacity=".5"/>`;yy+=hh;}
 }
 s+=washIn(x,y,w,h,[shade(base,-.34),shade(base,.5),shade(base,-.12),'#7a4a26'],.13,seed+5,8)+speckle(x,y,w,h,seed+15,DETAIL?90:16,'#5d3a1e',.18)+poolEdges(x,y,w,h,base,seed+25)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" opacity=".04"/>`
   +`<rect x="${x}" y="${y}" width="${f2(Math.min(1.6,w*.09))}" height="${h}" fill="#4a3420" opacity=".22"}/>`
   +`<rect x="${x}" y="${y}" width="${w}" height="${f2(Math.min(1.2,h*.07))}" fill="#3a2413" opacity=".25"/>`;
 return s+'</g>'+inkRect(x,y,w,h,'none',.13,seed+1);}
/* ---- washed render / concrete / charcoal surfaces ---- */
function surface(x,y,w,h,base,seed=61,dark=false,role='main'){
 if(COL&&COL[role]){base=COL[role];dark=lum(base)<.42;}
 const c=clipBox(x,y,w,h);
 let s=c.open+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${base}"/>`
  +washIn(x,y,w,h,dark?[shade(base,-.22),shade(base,.14),shade(base,-.1),shade(base,.05)]:['#ffffff',shade(base,-.2),shade(base,.22),shade(base,-.32)],dark?.07:.16,seed,dark?4:9)
  +speckle(x,y,w,h,seed+4,DETAIL?80:16,dark?'#101215':'#6d7378',dark?.26:.18)
  +speckle(x,y,w,h,seed+14,DETAIL?60:10,'#ffffff',dark?.12:.2)
  +poolEdges(x,y,w,h,base,seed+24,dark);
 const R=rng(seed+8);
 for(let i=0;i<(DETAIL?5:2);i++){const sx=x+w*R();
  s+=`<rect x="${f2(sx)}" y="${y}" width="${f2(.3+R()*.9)}" height="${h}" fill="${dark?'#000':'#8b9094'}" opacity="${f2(.03+R()*.05)}"/>`;}
 s+=`<rect x="${x}" y="${y+h-Math.min(1.4,h*.12)}" width="${w}" height="${f2(Math.min(1.4,h*.12))}" fill="#1e2226" opacity=".18"/>`;
 return s+'</g>'+inkRect(x,y,w,h,'none',.13,seed+2);}
/* ---- glass: pale wash, diagonal shade like the pin ---- */
function glassPane(x,y,w,h,seed=71,diag=true){const gb=(COL&&COL.glass)||'#f4f4ef';
 const c=clipBox(x,y,w,h);let s=c.open
 +`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${gb}"/>`
 +washIn(x,y,w,h,[shade(gb,-.24),'#ffffff',shade(gb,-.42),shade(gb,.12)],.42,seed,6)+speckle(x,y,w,h,seed+6,DETAIL?40:8,'#7d8a8c',.14);
 if(diag)s+=`<polygon points="${f2(x+w*.18)},${y} ${x+w},${y} ${x+w},${y+h} ${f2(x+w*.62)},${y+h}" fill="${shade(gb,-.55)}" opacity=".4"/>`
  +`<polygon points="${x},${y+h} ${f2(x+w*.34)},${y} ${f2(x+w*.52)},${y} ${f2(x+w*.14)},${y+h}" fill="#fff" opacity=".5"/>`;
 return s+'</g>';}
/* ---- leafy shrubs / trees: hundreds of small leaves, never circles ---- */
const GREENS=['#5f7260','#71836b','#87957f','#4c5f4e','#93a48a','#667a63','#7d8f76','#576b55','#a3b198','#6b7f6d'];
function leafCluster(cx,cy,rx,ry,seed,n,base=true,szMul=1){const R=rng(seed);let s='';
 const greens=FOL?[-.25,-.1,.05,-.35,.18,-.18,.3,-.28,.42,-.05].map(k=>shade(FOL,k)):GREENS;
 if(base){s+=`<path d="${blobPath(cx,cy,rx,ry,seed+2,.58)}" fill="#667a63" opacity=".4"/>`
  +`<path d="${blobPath(cx-rx*.12,cy+ry*.18,rx*.72,ry*.72,seed+12,.62)}" fill="#3f5040" opacity=".38"/>`
  +`<path d="${blobPath(cx+rx*.16,cy-ry*.2,rx*.58,ry*.58,seed+22,.62)}" fill="#93a48a" opacity=".38"/>`;}
 for(let i=0;i<n;i++){const a=R()*Math.PI*2,k=Math.sqrt(R());
  const lx=cx+Math.cos(a)*rx*k*(0.72+R()*.62),ly=cy+Math.sin(a)*ry*k*(0.72+R()*.62),sz=(.13+R()*.42)*szMul;
  const tone=k<.45&&R()>.45?greens[3+(R()*3|0)]:greens[(R()*greens.length)|0];
  s+=`<path d="${blobPath(lx,ly,sz,sz*(.5+R()*.75),seed+i*3,.78)}" fill="${tone}" opacity="${f2(.5+R()*.5)}"/>`;
  if(R()>.9)s+=`<path d="${blobPath(lx,ly,sz*1.5,sz,seed+i*7,.7)}" fill="#fbfaf6" opacity=".5"/>`;
  if(R()>.72)s+=`<path d="M${f2(lx)} ${f2(ly)} q${f2((R()-.5)*.7)} ${f2(-.25-R()*.4)} ${f2((R()-.5)*1)} ${f2(-.5-R()*.6)}" stroke="#46523f" stroke-width=".06" fill="none" opacity=".45"/>`;}
 for(let i=0;i<n/22;i++){const a=R()*Math.PI*2,k=Math.sqrt(R());
  s+=`<circle cx="${f2(cx+Math.cos(a)*rx*k)}" cy="${f2(cy+Math.sin(a)*ry*k-ry*.15)}" r="${f2(.1+R()*.2)}" fill="${['#b9c29a','#9dab84','#d3d6b4'][i%3]}" opacity=".55"/>`;}
 return s;}
function shrubs(x,y,w,h,seed=83){const R=rng(seed);let s='';const keepF=FOL;if(!COL)FOL='#5f7052';
 const n=Math.max(3,Math.round(w/4.2));
 for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n+(R()-.5)*1.6,rx=w/n*(.42+R()*.45),ry=h*(.26+R()*.55),cy=y+h-ry+(R()-.5)*h*.12;
  s+=leafCluster(cx,cy,rx,ry,seed+i*23,DETAIL?420:52,true,1.7);
  if(i%3===1)s+=`<path d="${blobPath(cx,cy+ry*.25,rx*.62,ry*.55,seed+300+i*17,.45)}" fill="#9aa653" opacity=".62"/>`;
  if(i%4===2)s+=`<path d="${blobPath(cx+rx*.2,cy,rx*.5,ry*.5,seed+500+i*17,.45)}" fill="#33452f" opacity=".58"/>`;}
 FOL=keepF;return s;}
function treeDraw(x,y,w,h,back,seed=97){const R=rng(seed),cx=x+w/2;let s='';
 /* pin tree: muted grey-green watercolour mass, broken silhouette,
    visible branching trunk, never a dotted oval / lollipop */
 const blobs=back
  ?[[.1,.66,.11,.28],[.26,.38,.13,.44],[.42,.6,.13,.32],[.58,.22,.14,.52],[.74,.44,.14,.4],[.9,.3,.12,.44],[.98,.64,.08,.28],[.2,.8,.13,.2],[.52,.82,.15,.18],[.84,.8,.13,.2],[.38,.7,.13,.26],[.68,.68,.13,.26]]
  :[[.56,.03,.1,.08],[.34,.1,.14,.11],[.68,.14,.13,.1],[.2,.24,.15,.13],[.48,.26,.18,.14],[.8,.32,.11,.12],[.14,.44,.13,.14],[.42,.46,.19,.15],[.74,.5,.13,.13],[.24,.64,.15,.13],[.56,.66,.17,.13],[.38,.82,.13,.11],[.62,.84,.12,.1],[.5,.38,.18,.16]];
 /* soft wash underlay so foliage reads painted, not dotted */
 blobs.forEach((b,i)=>{s+=`<path d="${blobPath(x+w*b[0],y+h*b[1],w*b[2]*.92,h*b[3]*.92,seed+400+i*19,.66)}" fill="${['#7d8f76','#93a48a','#667a63','#a3b198'][i%4]}" opacity=".42"/>`;});
 blobs.forEach((b,i)=>{s+=leafCluster(x+w*b[0],y+h*b[1],w*b[2],h*b[3],seed+i*31,DETAIL?(back?300:280):44,true,2.0);});
 /* trunk + branches drawn over foliage, like the pin */
 const tx=cx+(back?-w*.06:0),ty=y+h;
 if(!back)s+=`<path d="M${f2(tx-.6)} ${ty} q.5 ${f2(-h*.24)} .42 ${f2(-h*.42)} l.28 ${f2(-h*.2)} .34 ${f2(h*.2)} q.2 ${f2(h*.2)} .46 ${f2(h*.42)} Z" fill="#4a4d45" opacity=".66"/>`;
 for(let i=0;i<9;i++){const bx=tx+(R()-.5)*w*.14,by=y+h*(.52+R()*.34),dir=R()>.42?1:-1;
  s+=`<path d="M${f2(bx)} ${f2(by)} q${f2(dir*w*(.1+R()*.14))} ${f2(-h*(.1+R()*.12))} ${f2(dir*w*(.2+R()*.22))} ${f2(-h*(.2+R()*.24))}" stroke="#454a42" stroke-width="${f2(.07+R()*.1)}" fill="none" opacity=".5"/>`;}
 return s;}

/* ---- true depth helpers: side/top faces, recessed reveals ---- */
function sideTop(w,h,d=1.1,side='#5d646b',top='#e6e3da'){if(!DEPTH)return'';
 return `<polygon class="depth-only" points="${w},0 ${f2(w+d)},${f2(-d*.68)} ${f2(w+d)},${f2(h-d*.68)} ${w},${h}" fill="${side}" opacity=".82"/>`
 +`<polygon class="depth-only" points="0,0 ${f2(d)},${f2(-d*.68)} ${f2(w+d)},${f2(-d*.68)} ${w},0" fill="${top}" opacity=".92"/>`;}
function reveal(w,h,d=.55){if(!DEPTH)return'';
 return `<polygon class="depth-only" points="0,0 ${w},0 ${f2(w-d)},${d} ${d},${d}" fill="#101418" opacity=".42"/>`
 +`<polygon class="depth-only" points="0,0 ${d},${d} ${d},${f2(h-d)} 0,${h}" fill="#101418" opacity=".3"/>`
 +`<polygon class="depth-only" points="${w},0 ${w},${h} ${f2(w-d)},${f2(h-d)} ${f2(w-d)},${d}" fill="#ffffff" opacity=".16"/>`
 +`<polygon class="depth-only" points="0,${h} ${d},${f2(h-d)} ${f2(w-d)},${f2(h-d)} ${w},${h}" fill="#ffffff" opacity=".2"/>`;}
function castShadow(w,h,dx=1.1,dy=1.5,op=.26){if(!DEPTH)return'';
 return `<polygon class="depth-only" points="${dx},${dy} ${f2(w+dx)},${dy} ${f2(w+dx*.4)},${f2(h+dy)} ${f2(dx*.4)},${f2(h+dy)}" fill="#14181c" opacity="${op}"/>`;}
function drawEl(e,w,h,colors){
 const t=e.v.t||'';let s='';const seed=100+EL.indexOf(e)*13;
 COL=colors&&Object.keys(colors).length?colors:null;
 FOL=COL?((e.kind==='bound'&&/planter|shrubs|shrubrow|hedge|cube/.test(t))?COL.accent:COL.main)||null:null;
 const ACC=(COL&&COL.accent)||null, FRM=(COL&&COL.frame)||null;
 const frame=FRM||(t.includes('white')?'#f2f1ec':t==='timber'?'#8a5a36':INK);
 if(e.kind==='win'){
  /* pin-style asymmetric panes for tall windows */
  if(t==='full'){/* pin tall glass: pale top-left triangle, sharp diagonal
     shadow over right/bottom, faint tree reflection lower-left */
   const gb=(COL&&COL.glass)||'#eef0ec';
   s+=inkRect(0,0,w,h,frame,.2,seed)
   +`<rect x=".28" y=".28" width="${f2(w-.56)}" height="${f2(h-.56)}" fill="${gb}"/>`
   +washIn(.28,.28,w-.56,h-.56,['#ffffff',shade(gb,-.14),shade(gb,-.28)],.3,seed+1,3)
   +`<polygon points="${f2(w*.44)},.28 ${f2(w-.28)},.28 ${f2(w-.28)},${f2(h-.28)} .28,${f2(h-.28)} .28,${f2(h*.54)}" fill="${ACC||'#5f6a66'}" opacity=".4"/>`
   +`<polygon points="${f2(w*.44)},.28 ${f2(w*.58)},.28 .28,${f2(h*.62)} .28,${f2(h*.54)}" fill="#ffffff" opacity=".34"/>`
   +`<g opacity=".34">${leafCluster(w*.24,h*.46,w*.17,h*.1,seed+21,DETAIL?90:20,false,.8)}</g>`
   +`<rect x=".28" y=".28" width="${f2(w-.56)}" height="${f2(h-.56)}" fill="none" stroke="${frame}" stroke-width=".16"/>`;}
  else if(['tall','pair','white','timber','asym'].includes(t)){
   s+=inkRect(0,0,w,h,frame,.14,seed);
   const ix=.3,iw=w-.6,topH=h*.52;
   s+=`<rect x="${ix}" y=".3" width="${f2(iw*.62)}" height="${f2(topH-.3)}" fill="#e5e4e5"/>`
     +`<rect x="${f2(ix+iw*.66)}" y=".3" width="${f2(iw*.34-.3)}" height="${f2(topH-.3)}" fill="${ACC||'#dedede'}"/>`
     +`<rect x="${f2(ix+iw*.66)}" y=".3" width="${f2(iw*.1)}" height="${f2(topH-.3)}" fill="#5a646a" opacity=".55"/>`
     +`<rect x="${ix}" y="${f2(topH+.18)}" width="${f2(iw)}" height="${f2(h-topH-.48)}" fill="#e2e1e1"/>`
     +`<polygon points="${f2(ix+iw*.3)},${f2(topH+.18)} ${f2(ix+iw)},${f2(topH+.18)} ${f2(ix+iw)},${f2(h-.3)} ${f2(ix+iw*.68)},${f2(h-.3)}" fill="#9aa4a6" opacity=".34"/>`
     +`<rect x="${ix}" y="${f2(topH-.06)}" width="${f2(iw)}" height=".3" fill="${frame}"/>`
     +`<rect x="${f2(ix+iw*.62)}" y=".3" width=".24" height="${f2(topH-.3)}" fill="${frame}"/>`;
   if(t==='asym')s+=`<rect x="${ix}" y="${f2(h*.78)}" width="${f2(iw)}" height=".22" fill="${frame}"/>`;
  }else{
   s+=inkRect(0,0,w,h,frame,.14,seed)+glassPane(.3,.3,w-.6,h-.6,seed+1);
   if(t==='grid')s+=`<rect x=".3" y=".3" width="${f2(w-.6)}" height="${f2(h-.6)}" fill="#e5e4e5" opacity=".62"/>`
    +`<polygon points="${f2(w*.52)},.3 ${f2(w-.3)},.3 ${f2(w-.3)},${f2(h-.3)} ${f2(w*.72)},${f2(h-.3)}" fill="#aeb8ba" opacity=".22"/>`;
   if(['grid','grid6','slide','ventpair','slitpair'].includes(t))s+=`<rect x="${f2(w/2-.09)}" y=".25" width=".18" height="${f2(h-.5)}" fill="${frame}"/>`;
   if(t==='grid')s+=`<rect x=".25" y="${f2(h*.7)}" width="${f2(w-.5)}" height=".18" fill="${frame}"/>`;
   if(t==='grid6')s+=`<rect x="${f2(w/2-.09)}" y=".25" width=".18" height="${f2(h-.5)}" fill="${frame}"/><rect x=".25" y="${f2(h*.42)}" width="${f2(w-.5)}" height=".22" fill="${frame}"/>`;
   if(t==='grid6')s+=`<rect x="${f2(w/3-.09)}" y=".25" width=".18" height="${f2(h-.5)}" fill="${frame}"/><rect x="${f2(2*w/3-.09)}" y=".25" width=".18" height="${f2(h-.5)}" fill="${frame}"/>`;
   if(t==='corner')s+=`<polygon points="${f2(w*.72)},0 ${w},0 ${w},${h} ${f2(w*.72)},${h}" fill="#33373b" opacity=".22"/><line x1="${f2(w*.72)}" y1="0" x2="${f2(w*.72)}" y2="${h}" stroke="${frame}" stroke-width=".24"/>`;
   if(t==='reveal')s+=`<rect width="${w}" height="${h}" fill="none" stroke="#22252a" stroke-width=".7" opacity=".28"/>`;
   if(t==='frost')s+=`<rect x=".3" y=".3" width="${f2(w-.6)}" height="${f2(h-.6)}" fill="#eef1ee" opacity=".72"/>`;
   if(t==='band')s+=lines(0,0,w,h,4,true,frame,.9,.2);
   if(t==='ribbon')s+=lines(0,0,w,h,Math.max(2,Math.round(w/4)),true,frame,.85,.18);
  }
  s+=reveal(w,h,.72);
  s+=inkRect(-.18,h,w+.36,.3,ACC||'#d8d6cf',.09,seed+5);
  if(DEPTH)s+=`<polygon class="depth-only" points="${f2(-.18)},${f2(h+.3)} ${f2(w+.18)},${f2(h+.3)} ${f2(w+.75)},${f2(h+.72)} ${f2(.35)},${f2(h+.72)}" fill="#a9a69d" opacity=".9"/>`
   +`<rect class="depth-only" x=".3" y="${f2(h+.72)}" width="${f2(w+.2)}" height=".55" fill="#14181c" opacity=".22"/>`;
 } else if(e.kind==='door'){
  if(t==='portal'||t==='stone'||t==='conc'||t==='beige')
   s+=t==='stone'?stoneTex(0,0,w,h,PAL.stone,seed):surface(0,0,w,h,t==='beige'?PAL.beige:'#cfcfc9',seed);
  const dx=t==='portal'?w*.24:0,dw=t==='portal'?w*.52:w,dy=t==='portal'?h*.14:0,dh=h-dy;
  if(t.includes('timber')||t==='wood')s+=timberTex(dx,dy,dw,dh,PAL.timber,t!=='hgroove',seed);
  else if(t==='glass'||t.startsWith('side')||t==='transom')
   s+=inkRect(dx,dy,dw,dh,INK,.14,seed)+glassPane(dx+.3,dy+.3,dw-.6,dh-.6,seed+1);
  else{ /* charcoal door, asymmetric panels like pin entrance */
   s+=surface(dx,dy,dw,dh,PAL.dark,seed,true);
   s+=`<rect x="${f2(dx)}" y="${f2(dy+dh*.2)}" width="${f2(dw)}" height=".16" fill="#191b1e" opacity=".8"/>`
     +`<rect x="${f2(dx+dw*.56)}" y="${f2(dy+dh*.2)}" width=".14" height="${f2(dh*.8)}" fill="#191b1e" opacity=".7"/>`
     +`<rect x="${f2(dx+dw*.08)}" y="${f2(dy+dh*.28)}" width="${f2(dw*.4)}" height="${f2(dh*.62)}" fill="#fff" opacity=".05"/>`;
   if(t==='groove')s+=lines(dx,dy,dw,dh,6,true,'#101215',.5,.1);
   if(t==='hgroove')s+=lines(dx,dy,dw,dh,7,false,'#101215',.5,.1);
  }
  if(t.startsWith('double'))s+=`<rect x="${f2(w/2-.09)}" y="0" width=".18" height="${h}" fill="${INK}"/>`;
  if(t.startsWith('side')){s+=glassPane(t==='sideR'?w*.74:.18,.35,w*.15,h-.7,seed+3,false);
   if(t==='sideB')s+=glassPane(w*.74,.35,w*.15,h-.7,seed+4,false);}
  if(t==='transom')s+=glassPane(.25,.25,w-.5,h*.15,seed+3,false);
  s+=`<line x1="${f2(dx+dw-.6)}" y1="${f2(dy+dh*.44)}" x2="${f2(dx+dw-.6)}" y2="${f2(dy+dh*.64)}" stroke="${ACC||'#cfd2d0'}" stroke-width=".17"/>`;
  if(DEPTH)s+=`<g transform="translate(${dx} ${dy})">${reveal(dw,dh,.65)}</g>`;
  if(DEPTH)s+=`<polygon class="depth-only" points="${f2(dx-.5)},${f2(dy+dh)} ${f2(dx+dw+.5)},${f2(dy+dh)} ${f2(dx+dw+1.15)},${f2(dy+dh+.65)} ${f2(dx+.15)},${f2(dy+dh+.65)}" fill="#c9c6bc" opacity=".95"/>`
   +`<rect class="depth-only" x="${f2(dx+.1)}" y="${f2(dy+dh+.65)}" width="${f2(dw+.9)}" height=".5" fill="#14181c" opacity=".2"/>`;
  if(t==='recess')s+=`<rect width="${w}" height="${h}" fill="none" stroke="#101215" stroke-width=".9" opacity=".3"/>`
   +`<rect width="${w}" height="${f2(h*.16)}" fill="#101215" opacity=".35"/>`;
 } else if(e.kind==='gate'){
  if(t.startsWith('sec')||t.startsWith('shutter')){
   if(t==='sectimber')s+=timberTex(0,0,w,h,PAL.timber,false,seed);
   else s+=surface(0,0,w,h,t==='secgrey'||t==='shutter'?'#8a8d8c':PAL.dark,seed,true);
   const panels=t.startsWith('shutter')?11:5;
   for(let i=1;i<panels;i++)s+=`<line x1="0" y1="${f2(h*i/panels)}" x2="${w}" y2="${f2(h*i/panels)}" stroke="#141619" stroke-width=".13" opacity=".85"/>`
    +`<line x1="0" y1="${f2(h*i/panels+.14)}" x2="${w}" y2="${f2(h*i/panels+.14)}" stroke="#fff" stroke-width=".05" opacity=".14"/>`;
   if(t==='secwin')for(let i=0;i<5;i++)
    s+=inkRect(w*.055,h*(.07+i*.19),w*.125,h*.115,ACC||'#f2f3f1',.09,seed+i)
      +`<rect x="${f2(w*.055)}" y="${f2(h*(.07+i*.19))}" width="${f2(w*.125)}" height="${f2(h*.05)}" fill="#c9d2d4" opacity=".7"/>`;
   if(t==='secglass')s+=inkRect(w*.06,h*.1,w*.88,h*.24,INK,.12,seed)+glassPane(w*.06+.25,h*.1+.25,w*.88-.5,h*.24-.5,seed+1,false);
   s+=reveal(w,h,.85);
   if(DEPTH)s+=`<rect class="depth-only" x="0" y="0" width="${w}" height="1.1" fill="#0d1013" opacity=".4"/>`;
  } else if(t.includes('pillar')){
   const fill=t==='pillardark'?'#45494d':'#ddd6c8';
   if(t==='pillars')s+=surface(0,0,w*.36,h,fill,seed,t==='pillardark')+surface(w*.64,0,w*.36,h,fill,seed+2,t==='pillardark');
   else s+=surface(0,0,w,h,fill,seed,t==='pillardark');
   s+=inkRect(-.18,-.34,w+.36,.4,'#c9c7bf',.09,seed+4);
  } else if(t==='canopy'){s+=surface(0,0,w,h,PAL.dark,seed,true)
   +`<rect y="${h}" width="${w}" height=".7" fill="#22252a" opacity=".28" class="depth-only"/>`;
  } else {
   if(t.includes('timber')||t==='pedslat')s+=timberTex(0,0,w,h,PAL.timber,false,seed);
   else s+=surface(0,0,w,h,t==='solidbeige'?PAL.beige:t==='solid'||t==='pedsolid'?'#8b8f93':'#43474b',seed,t!=='solidbeige');
   if(t==='bars'||t==='frame')s+=lines(0,0,w,h,Math.round(w/1.1),true,'#e8e8e4',.6,.14);
   else if(!t.includes('timber'))s+=lines(0,0,w,h,Math.round(h/.9),false,'#141619',.45,.1);
  }
 } else if(e.kind==='panel'){
  const panelDepth=sideTop(w,h,1.15);
  if(t.startsWith('timber')||t==='screen'||t==='bandtimber'||t==='strip'||t==='cornertimber')
   s=timberTex(0,0,w,h,PAL.timber,t==='timberV'||t==='screen'||t==='strip',seed);
  else if(t.startsWith('stone')||t==='bandstone'||t==='stripstone'||t==='cornerstone'||t==='plinth')
   s=stoneTex(0,0,w,h,PAL.stone,seed);
  else if(t==='glass'||t==='frost'){s=inkRect(0,0,w,h,INK,.14,seed)+glassPane(.3,.3,w-.6,h-.6,seed+1)+lines(0,0,w,h,4,true,INK,.9,.2);
   if(t==='frost')s+=`<rect width="${w}" height="${h}" fill="#eef1ee" opacity=".55"/>`;}
  else{
   const fills={conc:'#c7c9c6',board:'#bfc1bd',concJ:'#cdd0ca',white:'#f1efe8',beige:PAL.beige,greige:'#d6cfc0',charcoal:'#535452',graphite:'#5a5c5b',
    metal:'#9aa0a4',bronze:'#a58a6d',brick:'#c4a48e',brickgrey:'#a9a49a',terra:'#b98a72',screendark:'#43474b',perf:'#8f959a',jaali:'#d8d2c2',
    fins:'#c9cbc6',banddark:'#505455',stripdark:'#505455',plinthdark:'#505455',wash:'#c4c7c4',washbeige:'#d9d0bd'};
   const dark=['charcoal','graphite','screendark','banddark','stripdark','plinthdark'].includes(t);
   s=surface(0,0,w,h,fills[t]||'#d8d8d2',seed,dark);
   if(t==='board'||t==='screendark'||t==='fins')s+=lines(0,0,w,h,Math.round(w/.8),true,'#22252a',.3,.09);
   if(t==='concJ')s+=lines(0,0,w,h,3,true,'#555a5e',.35,.08)+lines(0,0,w,h,3,false,'#555a5e',.35,.08);
   if(t==='brick'||t==='brickgrey'){const R=rng(seed);for(let yy=.7;yy<h;yy+=.7)s+=`<line x1="0" y1="${f2(yy)}" x2="${w}" y2="${f2(yy)}" stroke="#6d6258" stroke-width=".07" opacity=".5"/>`;
    s+=speckle(0,0,w,h,seed+2,40,'#7d6a5c',.2);}
   if(t==='perf'||t==='jaali'){for(let i=0;i<Math.round(w/1.2);i++)for(let j=0;j<Math.round(h/1.2);j++)
     s+=`<rect x="${f2(.5+i*1.2)}" y="${f2(.5+j*1.2)}" width=".55" height=".55" fill="#33373b" opacity=".3"/>`;}
  }
  if(t.startsWith('corner'))s+=`<polygon points="${f2(w*.74)},0 ${w},0 ${w},${h} ${f2(w*.74)},${h}" fill="#22252a" opacity=".18" class="depth-only"/>`;
  s=panelDepth+s;
  if(DEPTH)s+=`<polygon class="depth-only" points="0,0 ${w},0 ${f2(w-.7)},.7 .7,.7" fill="#2a1c0e" opacity=".3"/>`
   +`<polygon class="depth-only" points="0,0 .7,.7 .7,${f2(h-.7)} 0,${h}" fill="#2a1c0e" opacity=".22"/>`
   +`<polygon class="depth-only" points="0,${h} .7,${f2(h-.7)} ${f2(w-.7)},${f2(h-.7)} ${w},${h}" fill="#fff2df" opacity=".35"/>`
   +`<rect class="depth-only" x=".35" y=".35" width="${f2(w-.7)}" height="${f2(h-.7)}" fill="none" stroke="${ACC||'#3a2a18'}" stroke-width=".16" opacity=".55"/>`;
 } else if(e.kind==='roof'){
  if(t.includes('rail')){s=inkRect(0,h-.3,w,.3,'#c9c7bf',.08,seed);
   s+=t==='railglass'?glassPane(.15,.1,w-.3,h-.45,seed,false)+lines(0,0,w,h,5,true,INK,.85,.16)+`<rect width="${w}" height=".2" fill="${INK}"/>`
                    :lines(0,0,w,h,Math.round(w/1),true,INK,.85,.13)+`<rect width="${w}" height=".2" fill="${INK}"/>`;}
  else if(t.startsWith('pergola')){const c=t==='pergoladark'?'#43474b':null;
   for(let i=0;i<Math.round(w/1.3);i++)s+=c?inkRect(i*1.3,0,.6,h,c,.08,seed+i):timberTex(i*1.3,0,.6,h,PAL.timber,true,seed+i);
   s+=`<rect y="${h}" width="${w}" height="1.8" fill="#33373b" opacity=".12" class="depth-only"/>`;}
  else if(t==='stairhead'||t==='roofvol'||t==='chimney')
   s=surface(0,0,w,h,PAL.main,seed)+surface(-.25,-.4,w+.5,.45,PAL.grey,seed+2);
  else if(t==='skylight')s=inkRect(0,0,w,h,INK,.12,seed)+glassPane(.25,.2,w-.5,h-.4,seed,false)+lines(0,0,w,h,4,true,INK,.85,.15);
  else{const fill=t==='capdark'||t==='canopydark'?'#505455':PAL.grey;
   s=t==='soffit'?timberTex(0,0,w,h,PAL.timber,true,seed):surface(0,0,w,h,fill,seed,t==='capdark'||t==='canopydark');
   s=sideTop(w,h,1.5,ACC?shade(ACC,-.25):'#4c545c',ACC||(t==='canopydark'||t==='capdark'?'#565d63':'#dcdad2'))+s;
   s+=`<rect x="-.1" y="-.22" width="${f2(w+.2)}" height=".16" fill="#e3e2dc" opacity=".85"/>`
     +`<rect class="depth-only" y="${h}" width="${w}" height="${f2(Math.min(1.7,h*.95))}" fill="#161a1e" opacity=".34"/>`;
   if(t==='shadowgap')s+=`<rect y="${f2(h*.7)}" width="${w}" height=".34" fill="#22252a"/>`;}
 } else if(e.kind==='bound'){
  if(t.includes('wall')){s=t==='stonewall'?stoneTex(0,0,w,h,PAL.stone,seed)
    :surface(0,0,w,h,{concwall:'#c9cbc6',beigewall:PAL.beige,darkwall:'#43474b',whitewall:'#f0eee6'}[t],seed,t==='darkwall');
   s+=inkRect(-.22,-.4,w+.44,.45,ACC||'#dcdad2',.09,seed+3);
   if(DEPTH)s+=`<polygon class="depth-only" points="-.22,-.4 ${f2(w+.22)},-.4 ${f2(w+1.35)},-1.15 ${f2(.9)},-1.15" fill="#e8e5dc" opacity=".95"/>`
    +`<polygon class="depth-only" points="${f2(w+.22)},-.4 ${f2(w+1.35)},-1.15 ${f2(w+1.35)},${f2(h-1.15)} ${f2(w+.22)},${h}" fill="#5d646b" opacity=".8"/>`
    +`<rect class="depth-only" x=".4" y="${f2(h-.9)}" width="${f2(w-.2)}" height=".9" fill="#14181c" opacity=".18"/>`; }
  else if(t.startsWith('planter')||t==='shrubs'||t==='cube'||t==='cubepair'){
   s=shrubs(0,0,w,h*.78,seed)
    +(t==='planterstone'?stoneTex(0,h*.6,w,h*.4,PAL.stone,seed+2):surface(0,h*.6,w,h*.4,'#e6e3da',seed+2,false,'main'));
   if(DEPTH)s+=`<polygon class="depth-only" points="0,${f2(h*.6)} ${w},${f2(h*.6)} ${f2(w+.85)},${f2(h*.6-.6)} ${f2(.85)},${f2(h*.6-.6)}" fill="#4a4238" opacity=".85"/>`
    +`<polygon class="depth-only" points="${w},${f2(h*.6)} ${f2(w+.85)},${f2(h*.6-.6)} ${f2(w+.85)},${f2(h-.6)} ${w},${h}" fill="#8f8c82" opacity=".85"/>`
    +`<rect class="depth-only" x="0" y="${f2(h-.75)}" width="${w}" height=".75" fill="#14181c" opacity=".2"/>`; }
  else if(t==='shrubrow'||t==='hedge')s=shrubs(0,0,w,h,seed)+inkRect(0,h-.32,w,.32,'#dcdad2',.08,seed+2);
  else if(t==='tree'||t==='treeback')s=treeDraw(0,0,w,h,t==='treeback',seed);
  else if(t==='palm'){const cx=w/2,R=rng(seed);
   s=`<path d="M${f2(cx-.2)} ${h} q.5 ${f2(-h*.45)} .1 ${f2(-h*.78)} M${f2(cx+.25)} ${h} q.3 ${f2(-h*.45)} -.05 ${f2(-h*.78)}" stroke="#6d5f4c" stroke-width=".3" fill="none"/>`;
   for(let i=0;i<9;i++){const a=Math.PI*(.05+i*.11);
    for(let k=0;k<14;k++){const tt=k/14,lx=cx+Math.cos(a)*w*.52*tt,ly=h*.22-Math.sin(a)*h*.2*tt+tt*tt*h*.14;
     s+=`<ellipse cx="${f2(lx)}" cy="${f2(ly)}" rx=".42" ry=".16" transform="rotate(${(R()*160)|0} ${f2(lx)} ${f2(ly)})" fill="${GREENS[(R()*GREENS.length)|0]}" opacity=".85"/>`;}}}
  else if(t==='grass'){s=surface(0,0,w,h,'#8a9678',seed);const R=rng(seed+2);
   for(let i=0;i<(DETAIL?90:24);i++){const gx=R()*w;s+=`<path d="M${f2(gx)} ${h} q${f2((R()-.5)*.5)} ${f2(-h*.6)} ${f2((R()-.5)*.7)} ${f2(-h*(.6+R()*.4))}" stroke="${GREENS[(R()*GREENS.length)|0]}" stroke-width=".09" fill="none" opacity=".8"/>`;}}
  else if(t==='pavement'||t==='drive'){s=surface(0,0,w,h,'#dcdad4',seed);
   for(let i=1;i<Math.round(w/7);i++)s+=`<line x1="${f2(w*i/Math.round(w/7))}" y1="${h}" x2="${f2(w*i/Math.round(w/7)+2.2)}" y2="0" stroke="#8b8f8c" stroke-width=".1" opacity=".8"/>`;
   s+=`<line x1="0" y1=".18" x2="${w}" y2=".18" stroke="${INK}" stroke-width=".14"/><line x1="0" y1="${f2(h-.15)}" x2="${w}" y2="${f2(h-.15)}" stroke="${INK}" stroke-width=".12"/>`;}
  else if(t==='steps')s=surface(0,h*.55,w,h*.45,'#c9c7bf',seed)+surface(w*.12,h*.16,w*.76,h*.42,'#dcdad2',seed+2);
  else if(t==='fence'||t==='fencedark'){for(let i=0;i<Math.round(w/1.1);i++)
   s+=t==='fence'?timberTex(i*1.1,0,.68,h,PAL.timber,true,seed+i):surface(i*1.1,0,.68,h,'#43474b',seed+i,true);}
  else if(t==='bollards'){for(let i=0;i<5;i++){const x=w*(i+.5)/5;
   s+=surface(x-.32,h*.25,.64,h*.75,'#43474b',seed+i,true)+`<circle cx="${f2(x)}" cy="${f2(h*.34)}" r=".27" fill="${ACC||'#f2d492'}"/>`;}}
  else if(t==='water')s=surface(0,0,w,h,'#b4c2c6',seed)
   +`<path d="M0 ${f2(h*.42)} Q${f2(w*.25)} ${f2(h*.24)} ${f2(w*.5)} ${f2(h*.42)} T${w} ${f2(h*.42)}" stroke="#fff" fill="none" stroke-width=".15" opacity=".85"/>`
   +washIn(0,0,w,h,['#7d929a','#e8eeee'],.3,seed+2,3);
  else if(t==='rocks'){const R=rng(seed);s=shrubs(0,0,w,h*.72,seed);
   for(let i=0;i<Math.round(w/2);i++)s+=`<path d="${blobPath(1+i*2,h*.68,1.05,h*.36,seed+i*7,.3)}" fill="${['#a4a9ad','#878e96','#b9bcba'][i%3]}" stroke="${INK}" stroke-width=".07"/>`;}
  else s=surface(0,0,w,h,'#dcd6c8',seed);
 } else { /* extras */
  if(t==='washer'||t==='light')s=surface(w*.3,0,w*.4,h,'#3a3e42',seed,true)
   +`<polygon class="depth-only" points="${f2(w*.5)},${f2(h*.14)} ${f2(-w*.4)},${f2(-h*.55)} ${f2(w*1.4)},${f2(-h*.55)}" fill="${ACC||'#f2d492'}" opacity=".3"/>`
   +`<polygon class="depth-only" points="${f2(w*.5)},${f2(h*.86)} ${f2(-w*.4)},${f2(h*1.55)} ${f2(w*1.4)},${f2(h*1.55)}" fill="${ACC||'#f2d492'}" opacity=".26"/>`;
  else if(t==='downlights'){s=surface(0,0,w,.38,'#3a3e42',seed,true);
   for(let i=0;i<5;i++){const x=w*(i+.5)/5;s+=`<circle cx="${f2(x)}" cy=".58" r=".3" fill="${ACC||'#f2d492'}"/><polygon class="depth-only" points="${f2(x)},.72 ${f2(x-1.15)},${h} ${f2(x+1.15)},${h}" fill="${ACC||'#f2d492'}" opacity=".2"/>`;}}
  else if(t.startsWith('name')||t==='sign'||t==='number')
   s=surface(0,0,w,h,t==='namebrass'?'#b08d57':t==='namestone'?PAL.stone:'#3a3e42',seed,t==='sign')
    +`<text x="${f2(w/2)}" y="${f2(h*.68)}" text-anchor="middle" font-size="${f2(Math.min(1.05,h*.52))}" fill="#fff" font-family="Georgia,serif" letter-spacing=".14">${t==='number'?'27':'RESIDENCE'}</text>`;
  else if(t.startsWith('column'))s=sideTop(w,h,.8)+(t==='columntimber'?timberTex(0,0,w,h,PAL.timber,true,seed)
   :surface(0,0,w,h,t==='columndark'?'#43474b':'#d5d3ca',seed,t==='columndark'));
  else if(t==='fin')s=lines(0,0,w,h,4,true,'#3a3e42',.95,.3)+inkRect(0,0,w,h,'none',.1,seed);
  else if(t==='louvre'||t==='acscreen')s=surface(0,0,w,h,'#9aa0a4',seed)+lines(0,0,w,h,Math.round(h/.6),false,'#33373b',.55,.12);
  else if(t==='car')s=`<path d="M${f2(w*.05)} ${f2(h*.78)} L${f2(w*.14)} ${f2(h*.45)} Q${f2(w*.3)} ${f2(h*.18)} ${f2(w*.52)} ${f2(h*.16)} L${f2(w*.78)} ${f2(h*.2)} Q${f2(w*.94)} ${f2(h*.34)} ${f2(w*.97)} ${f2(h*.78)} Z" fill="#64696e" stroke="${INK}" stroke-width=".12"/>`
   +glassPane(w*.3,h*.24,w*.4,h*.24,seed,false)
   +`<circle cx="${f2(w*.24)}" cy="${f2(h*.8)}" r="${f2(h*.17)}" fill="#22252a"/><circle cx="${f2(w*.78)}" cy="${f2(h*.8)}" r="${f2(h*.17)}" fill="#22252a"/>`;
  else if(t==='person')s=`<circle cx="${f2(w/2)}" cy="${f2(h*.1)}" r="${f2(w*.3)}" fill="#8a7a68"/><path d="M${f2(w/2)} ${f2(h*.2)} L${f2(w/2)} ${f2(h*.58)} M${f2(w/2)} ${f2(h*.58)} L${f2(w*.2)} ${h} M${f2(w/2)} ${f2(h*.58)} L${f2(w*.8)} ${h} M${f2(w/2)} ${f2(h*.32)} L${f2(w*.12)} ${f2(h*.55)} M${f2(w/2)} ${f2(h*.32)} L${f2(w*.88)} ${f2(h*.55)}" stroke="#43474b" stroke-width=".3" fill="none"/>`;
  else if(t==='lamp')s=`<line x1="${f2(w/2)}" y1="${f2(h*.18)}" x2="${f2(w/2)}" y2="${h}" stroke="#2e3134" stroke-width=".3"/><circle cx="${f2(w/2)}" cy="${f2(h*.12)}" r="${f2(w*.34)}" fill="${ACC||'#f2d492'}" stroke="${INK}" stroke-width=".09"/>`;
  else if(t==='balcplanter'||t==='winbox')s=shrubs(0,0,w,h*.82,seed)+surface(0,h*.62,w,h*.38,'#43474b',seed+2,true);
  else if(t==='bench')s=surface(0,0,w,h*.3,'#c9c7bf',seed)+surface(w*.1,h*.3,w*.14,h*.7,'#a9a79e',seed+2)+surface(w*.76,h*.3,w*.14,h*.7,'#a9a79e',seed+4);
  else if(t==='bike')s=`<circle cx="${f2(w*.22)}" cy="${f2(h*.72)}" r="${f2(h*.26)}" fill="none" stroke="${INK}" stroke-width=".16"/><circle cx="${f2(w*.78)}" cy="${f2(h*.72)}" r="${f2(h*.26)}" fill="none" stroke="${INK}" stroke-width=".16"/><path d="M${f2(w*.22)} ${f2(h*.72)} L${f2(w*.48)} ${f2(h*.34)} L${f2(w*.78)} ${f2(h*.72)} L${f2(w*.4)} ${f2(h*.72)} Z" fill="none" stroke="${INK}" stroke-width=".16"/>`;
  else s=surface(0,0,w,h,t==='gap'||t==='gapH'?'#3a3e42':'#c9c7bf',seed,t==='gap'||t==='gapH');
 }
 return s;
}

/* ---------- 10 presets ---------- */
function preset(name,desc,volumes,items){return{name,desc,volumes,
 items:items.map(a=>{const e=byName(a[0]);if(!e)console.error('missing',a[0]);
  return{el:e.id,x:a[1],y:a[2],w:a[3]||e.w,h:a[4]||e.h,...(a[5]?{colors:{...a[5]}}:{})};})};}
const PRESETS=[
preset('01 · Casa Bosques — Pin Match','G+1 · timber centre · charcoal garage · stone wall',
 /* measured from pin (% of square): main 56.5-93.5 x 24.8-68, timber 64-85.5,
    garage 59-91.8, stone 3.2-37, beige 27.5-41.5, bay 45.5-56.5.
    Mapped to scene: X=-4+1.28*px, Y=py-7 so % positions match overlay. */
 [{x:31.2,y:28.5,w:17.92,h:32.5,r:'beige'},{x:54.24,y:25.5,w:14.08,h:35.5,r:'grey'},{x:68.32,y:17.8,w:47.36,h:43.2,r:'main'}],
 [['Tree Canopy Large',10.08,22.5,21.12,22.5],['Tree Behind Roof',75.36,6,47.36,12],
  ['Full Height Glass Window',35.68,32,9.6,13],
  ['Texture Wash Grey',54.24,29,14.08,12.5,{main:'#bcbcbc',accent:'#a9a9a9'}],
  ['Horizontal Band Charcoal',54.24,25.5,14.08,3.5,{main:'#797e7e',accent:'#5f6666'}],
  ['Grid Four Window',58.72,32,8.32,9.5],
  ['Column Concrete',52.7,24,1.54,17.5,{main:'#d2d4d3'}],
  ['Stacked Stone Wall',0.1,45,43.26,8.5],['Planter Shrubs',0.1,52.5,43.26,8],
  ['Flat Parapet Slab',70.88,17.8,44.8,4.7],['Timber Slat Horizontal',77.92,22.8,27.52,17.7],
  ['Tall Narrow Window',70.88,22.8,6.4,17.7],['Tall Narrow Window',105.82,22.8,6.4,17.7],
  ['Horizontal Band Charcoal',70.88,40.8,44.8,2],['Charcoal Sectional Windows',71.52,44,41.98,16.8],
  ['Column Concrete',68.32,17.8,2.56,43.2,{main:'#adadad'}],
  ['Concrete Smooth',112.22,22.5,3.46,38.5,{main:'#adadad'}],
  ['Recessed Dark Door',48.22,43.5,18.82,15],['Entrance Canopy Dark',47.2,41.5,20.48,1.5],
  ['Concrete Pillar',43.36,42.8,4.48,18.2,{main:'#cdc5b7'}],['Concrete Pillar',-0.42,45,1.79,16]]),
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
function save(){try{localStorage.setItem('popfacade-v50',JSON.stringify(state));$('#saveState').textContent='Autosaved';}catch(e){}}
function snapshot(){undoStack.push(JSON.stringify(state));if(undoStack.length>60)undoStack.shift();redoStack=[];}

/* ---------- scene SVG ---------- */
function sceneSVG(forExport){
 const pal=PALETTES[state.pal];PAL=pal;CLIP=0;CLIPSEQ++;DETAIL=1;DEPTH=state.depth;
 let s=`<svg id="scene" class="${state.preset===0?'square':''}" ${state.preset===0?'preserveAspectRatio="none"':''} viewBox="-4 -7 128 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elevation">`;
 s+=`<defs>
  <filter id="inkw" x="-4%" y="-4%" width="108%" height="108%">
   <feTurbulence type="fractalNoise" baseFrequency="0.032 0.05" numOctaves="3" seed="7" result="n"/>
   <feDisplacementMap in="SourceGraphic" in2="n" scale="0.85" result="d1"/>
   <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="11" result="n2"/>
   <feDisplacementMap in="d1" in2="n2" scale="0.3"/></filter>
  <filter id="rough" x="-12%" y="-12%" width="124%" height="124%">
   <feTurbulence type="fractalNoise" baseFrequency="0.045 0.07" numOctaves="3" seed="19" result="n"/>
   <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
  <filter id="washblur" x="-30%" y="-30%" width="160%" height="160%">
   <feTurbulence type="fractalNoise" baseFrequency="0.03 0.055" numOctaves="3" seed="23" result="n"/>
   <feDisplacementMap in="SourceGraphic" in2="n" scale="4.6" result="d"/>
   <feGaussianBlur in="d" stdDeviation="2.1"/></filter>
  <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="3"/>
   <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.43  0 0 0 0 0.42  0 0 0 0.06 0"/></filter>
  <filter id="fibre"><feTurbulence type="turbulence" baseFrequency="0.012 0.55" numOctaves="2" seed="5"/>
   <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.48  0 0 0 0.035 0"/></filter>
 </defs>`;
 s+=`<rect x="-4" y="-7" width="128" height="100" fill="#fbfaf6"/><rect x="-4" y="-7" width="128" height="100" filter="url(#paper)"/><rect x="-4" y="-7" width="128" height="100" filter="url(#fibre)"/>`;
 /* grey watercolour washes behind the building + splatter, like the pin */
 s+=`<g filter="url(#washblur)">`
  +`<path d="${blobPath(56,14,28,10,11,.55)}" fill="#aeb5b8" opacity=".2"/>`
  +`<path d="${blobPath(42,13,19,8,23,.55)}" fill="#bcc2c3" opacity=".28"/>`
  +`<path d="${blobPath(78,15,17,8,37,.55)}" fill="#a7b0ac" opacity=".24"/>`
  +`<path d="${blobPath(14,32,10,8,41,.65)}" fill="#b4bcbd" opacity=".36"/>`
  +`<path d="${blobPath(103,30,13,9,53,.6)}" fill="#c0c6c3" opacity=".33"/>`
  +`<path d="${blobPath(24,47,10,6,67,.6)}" fill="#adb5b7" opacity=".4"/>`
  +`<path d="${blobPath(66,10,7,3.6,71,.6)}" fill="#9db3ad" opacity=".35"/>`+`<path d="${blobPath(38,24,15,8,79,.65)}" fill="#98a1a4" opacity=".36"/>`+`<path d="${blobPath(70,26,14,7,83,.65)}" fill="#b0b6b4" opacity=".4"/>`+`<path d="${blobPath(20,28,8,6,89,.65)}" fill="#c4c9c8" opacity=".42"/></g>`;
 {const R=rng(99);let sp='';for(let i=0;i<60;i++){const a=R()*Math.PI*2;sp+=`<path d="${blobPath(54+Math.cos(a)*(24+R()*16),16+Math.sin(a)*(8+R()*7),3+R()*7,2+R()*4,600+i*11,.65)}" fill="#b9bdbc" opacity="${f2(.09+R()*.18)}"/>`;}
  for(let i=0;i<180;i++){const left=R()>.35;
   const cx=left?2+R()*26:88+R()*30, cy=30+R()*34;
   sp+=`<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(.06+R()*.42)}" fill="#778087" opacity="${f2(.3+R()*.6)}"/>`;}
  s+=sp;}
 s+=`<g filter="url(#inkw)">`;
 /* trees behind volumes */
 state.items.filter(it=>{const e=byId(it.el);return e&&e.kind==='bound'&&/tree/.test(e.v.t||'');})
  .forEach(it=>{const e=byId(it.el);
   s+=`<g class="el" data-uid="${it.uid}" opacity=".88" transform="translate(${it.x} ${it.y})">${drawEl(e,it.w,it.h,it.colors)}</g>`;});
 /* pop: strong contact shadow so building lifts off paper */
 if(state.depth)s+=`<g class="depth-only"><path d="${blobPath(60,state.preset===0?61.2:69.2,52,2.6,901,.35)}" fill="#20262b" opacity=".34"/><path d="${blobPath(60,state.preset===0?60.4:68.4,44,1.7,917,.35)}" fill="#14181c" opacity=".3"/></g>`;
 /* volumes: washed render, shaded side face, ink edge */
 state.volumes.forEach((v,vi)=>{const fill={main:pal.main,beige:pal.beige,grey:pal.grey}[v.r]||pal.main;
  const pinZone=state.preset===0; /* pin: beige/bay are flat-front layered, fin+band give depth */
  if(state.depth&&!pinZone)s+=`<polygon class="depth-only" points="${v.x+v.w},${v.y} ${f2(v.x+v.w+3.4)},${f2(v.y-2.3)} ${f2(v.x+v.w+3.4)},${f2(v.y+v.h-2.3)} ${v.x+v.w},${v.y+v.h}" fill="#525a61" opacity=".88"/>`
   +`<polygon class="depth-only" points="${v.x},${v.y} ${f2(v.x+3.4)},${f2(v.y-2.3)} ${f2(v.x+v.w+3.4)},${f2(v.y-2.3)} ${v.x+v.w},${v.y}" fill="#e2dfd5" opacity=".95"/>`
   +`<polygon class="depth-only" points="${v.x+v.w},${v.y} ${f2(v.x+v.w+3.4)},${f2(v.y-2.3)} ${f2(v.x+v.w+3.4)},${f2(v.y+v.h-2.3)} ${v.x+v.w},${v.y+v.h}" fill="none" stroke="#1e2226" stroke-width=".12"/>`;
  s+=surface(v.x,v.y,v.w,v.h,fill,200+vi*17);
  s+=`<rect x="${v.x}" y="${v.y}" width="${f2(Math.min(2.2,v.w*.08))}" height="${v.h}" fill="#1e2226" opacity=".2"/>`;});
 /* items */
 state.items.forEach(it=>{const e=byId(it.el);if(!e||(e.kind==='bound'&&/tree/.test(e.v.t||'')))return;
  s+=`<g class="el${sel===it.uid&&!forExport?' sel':''}" data-uid="${it.uid}" transform="translate(${it.x} ${it.y})${it.flip?` translate(${it.w} 0) scale(-1 1)`:''}">`;
  if(state.depth&&['win','door','gate','panel','roof','bound','extra'].includes(e.kind))
   s+=castShadow(it.w,it.h,e.kind==='roof'?1.7:1.15,e.kind==='roof'?2.1:1.5,e.kind==='roof'?.3:.24);
  s+=drawEl(e,it.w,it.h,it.colors);
  s+=`</g>`;});
 /* diagonal sun shadows exactly like pin left-centre (Preset 01):
    across beige volume, central upper band, stone wall + shrubs */
 if(state.depth&&state.preset===0)s+=`<g class="depth-only">`
  +`<polygon points="42.1,28.5 49.1,28.5 49.1,45 35.7,45" fill="#4c554e" opacity=".42"/>`
  +`<polygon points="54.2,25.5 61,25.5 54.2,29" fill="#232b31" opacity=".36"/>`
  +`<polygon points="34.4,45 43.4,45 43.4,61 31.2,61" fill="#232b31" opacity=".38"/></g>`;
 /* pavement + ground ink line */
 const py0=state.preset===0?61:68,px0=state.preset===0?-3:5,pw0=state.preset===0?126:110;
 s+=`<rect x="${px0}" y="${py0}" width="${pw0}" height="5.2" fill="#c2c1bd"/>`
  +washIn(px0,py0,pw0,5.2,['#b9bcba','#ffffff','#9aa0a2'],.3,301,7);
 for(let i=0;i<7;i++){const jx=6+i*17;
  s+=`<line x1="${jx}" y1="${py0+5.2}" x2="${jx+4.6}" y2="${py0+.2}" stroke="#7d8280" stroke-width=".13" opacity=".85"/>`;}
 s+=`<rect x="${px0}" y="${py0+5.2}" width="${pw0}" height="1.7" fill="#a9a8a2"/>`
  +`<line x1="${px0}" y1="${py0}" x2="${px0+pw0}" y2="${py0}" stroke="${INK}" stroke-width=".2"/>`
  +`<line x1="${px0}" y1="${py0+5.2}" x2="${px0+pw0}" y2="${py0+5.2}" stroke="${INK}" stroke-width=".16"/>`;
 s+=`</g>`;
 /* reflection wash below pavement — the pin's signature puddle of grey */
 s+=`<g filter="url(#washblur)">`
  +`<path d="${blobPath(46,state.preset===0?68.8:78.5,48,4.4,401,.58)}" fill="#aeb5b7" opacity=".4"/>`
  +`<path d="${blobPath(26,state.preset===0?69.8:79.5,25,3.6,419,.5)}" fill="#b0b6b4" opacity=".4"/>`
  +`<path d="${blobPath(74,state.preset===0?69.3:79,23,3.4,433,.5)}" fill="#a7aeaf" opacity=".38"/>`
  +`<path d="${blobPath(48,state.preset===0?66.8:76.2,44,2.2,449,.5)}" fill="#d4d7d6" opacity=".7"/></g>`;
 {const R=rng(461),ry0=state.preset===0?-8:0;let dr='';
  for(let i=0;i<14;i++){dr+=`<path d="${blobPath(14+R()*92,77.5+ry0+R()*3.4,7+R()*13,1.8+R()*1.8,500+i*13,.6)}" fill="#9aa0a2" opacity="${f2(.16+R()*.26)}"/>`;}
  for(let i=0;i<22;i++){dr+=`<path d="${blobPath(10+R()*100,79+ry0+R()*2.6,2.2+R()*4.4,3.4+R()*2.6,700+i*13,.6)}" fill="#a8adae" opacity="${f2(.14+R()*.24)}"/>`;}for(let i=0;i<46;i++)dr+=`<circle cx="${f2(4+R()*112)}" cy="${f2(74.4+ry0+R()*8.6)}" r="${f2(.07+R()*.3)}" fill="#8b9297" opacity="${f2(.2+R()*.45)}"/>`;
  for(let i=0;i<90;i++){const sx=6+R()*108,sy=74.6+ry0+R()*2;dr+=`<path d="M${f2(sx)} ${f2(sy)} q${f2((R()-.5)*2.4)} ${f2(2+R()*3)} ${f2((R()-.5)*3.4)} ${f2(4.5+R()*4)}" stroke="${R()>.5?'#7e878b':'#c8cccb'}" stroke-width="${f2(.3+R()*.9)}" fill="none" opacity="${f2(.1+R()*.24)}" stroke-linecap="round"/>`;}
  s+=`<g filter="url(#rough)" opacity=".75">${dr}</g>`;}
 s+=`<rect x="-4" y="-7" width="128" height="100" filter="url(#paper)" opacity=".35" pointer-events="none"/><rect x="-4" y="-7" width="128" height="100" filter="url(#fibre)" opacity=".4" pointer-events="none"/>`;
 /* selection frame + grip outside the ink filter so they stay crisp */
 const sit=state.items.find(i=>i.uid===sel);
 if(sit&&!forExport)s+=`<g transform="translate(${sit.x} ${sit.y})"><rect class="sel-frame" x="-.7" y="-.7" width="${f2(sit.w+1.4)}" height="${f2(sit.h+1.4)}"/>
  <g class="grip" data-grip="se"><circle cx="${f2(sit.w+.7)}" cy="${f2(sit.h+.7)}" r="2.8" fill="transparent"/><circle cx="${f2(sit.w+.7)}" cy="${f2(sit.h+.7)}" r="1.1" fill="#fff" stroke="#1D4ED8" stroke-width=".3"/></g></g>`;
 if(!state.depth)s=s.replace(/<[^>]*class="depth-only"[^>]*\/>/g,'');
 return s+'</svg>';
}
function render(){$('#stage').innerHTML=sceneSVG(false);
 $('#stageTitle').textContent=state.name;
 $('#depthBtn').textContent='Depth: '+(state.depth?'On':'Off');
 $('#depthBtn').classList.toggle('on',state.depth);
 renderLayers();renderInspector();bindStage();}

/* ---------- library / presets / layers / inspector ---------- */
function thumb(e){PAL=PALETTES[state?state.pal:0];DETAIL=0;DEPTH=true;CLIP=0;CLIPSEQ++;const out=(()=>{
 const vb=`-1 -1 ${e.w+2} ${e.h+2}`;
 return `<svg class="lib-thumb" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><defs><filter id="inkw" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.08" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0.5"/></filter></defs><rect x="-1" y="-1" width="${e.w+2}" height="${e.h+2}" fill="#fbfaf6"/><g filter="url(#inkw)">${drawEl(e,e.w,e.h)}</g></svg>`;})();DETAIL=1;return out;}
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
const SWATCHES=['#f4f1ea','#e6e1d6','#cdbb9e','#b0825a','#8a5a36','#9aa0a3','#6e7a83','#2b2f33','#55684c','#7d8a6e','#a8574a','#44586e','#c2a15a','#ffffff','#20252a','#d9c7a7'];
function partsFor(e){const t=e.v.t||'',P=PALETTES[state?state.pal:0];
 const main={win:'Sill',door:'Door leaf',gate:'Gate / garage',panel:'Panel',roof:'Slab / roof',bound:'Wall / foliage',extra:'Main'}[e.kind];
 const parts=[{key:'main',label:main,def:e.kind==='win'?'#d8d6cf':/timber|screen|strip/.test(t)?P.timber:/stone/.test(t)?P.stone:/tree|shrub|hedge|grass|palm/.test(t)?'#55684c':e.kind==='door'||e.kind==='gate'?P.dark:P.main}];
 if(e.kind==='win')parts.push({key:'frame',label:'Frame',def:'#1e2226'},{key:'glass',label:'Glass',def:'#eef0ee'},{key:'accent',label:'Accent pane',def:'#23282d'});
 else if(e.kind==='door')parts.push({key:'frame',label:'Frame',def:'#1e2226'},{key:'glass',label:'Glass',def:'#eef0ee'},{key:'accent',label:'Handle / accent',def:'#cfd2d0'});
 else if(e.kind==='gate')parts.push({key:'accent',label:'Windows / accent',def:'#f2f3f1'},{key:'glass',label:'Glass',def:'#eef0ee'});
 else if(e.kind==='panel'){parts.push({key:'accent',label:'Bevel / accent',def:'#3a2a18'});if(t==='glass'||t==='frost')parts.push({key:'glass',label:'Glass',def:'#eef0ee'},{key:'frame',label:'Frame',def:'#1e2226'});}
 else if(e.kind==='roof'){parts.push({key:'accent',label:'Cap / side face',def:'#dcdad2'});if(/rail|skylight/.test(t))parts.push({key:'glass',label:'Glass',def:'#eef0ee'},{key:'frame',label:'Frame',def:'#1e2226'});}
 else if(e.kind==='bound')parts.push({key:'accent',label:/planter|shrubs|cube/.test(t)?'Foliage':'Cap / accent',def:/planter|shrubs|cube/.test(t)?'#55684c':'#dcdad2'});
 else parts.push({key:'accent',label:'Glow / accent',def:'#f2d492'});
 return parts;}
function renderStageOnly(){$('#stage').innerHTML=sceneSVG(false);bindStage();}
function renderInspector(){const it=cur(),box=$('#inspBody');
 if(!it){box.innerHTML='<p class="hint">Tap an element on the elevation, or add one from Elements · 200. Drag to move, drag the blue grip to resize.</p>';return;}
 const e=byId(it.el);
 box.innerHTML=`<div class="insp-name">${esc(e.name)}</div><div class="insp-cat">${esc(e.cat)}</div>
  <label>Width ft <span class="val">${it.w.toFixed(1)}</span><input id="insW" type="range" min="1" max="60" step="0.5" value="${it.w}"></label>
  <label>Height ft <span class="val">${it.h.toFixed(1)}</span><input id="insH" type="range" min="0.8" max="40" step="0.5" value="${it.h}"></label>
  <div class="row"><button id="flipBtn">⇋ Flip</button><button id="dupBtn">Duplicate</button></div>
  <div class="row"><button id="frontBtn">Bring front</button><button id="delBtn">Delete</button></div>
  <div class="col-head"><strong>Colours</strong><button id="colReset">Reset all</button></div>
  <p class="hint">Per-part colour — tap a swatch, pick, or type hex. Custom colours stay when colourways change.</p>
  ${partsFor(e).map(pt=>{const val=(it.colors&&it.colors[pt.key])||pt.def;return `
   <div class="col-row" data-part="${pt.key}">
    <label>${pt.label}</label>
    <input type="color" class="col-pick" data-col="${pt.key}" value="${val}" aria-label="${pt.label} colour">
    <input type="text" class="col-hex" data-hex="${pt.key}" value="${val}" maxlength="7" spellcheck="false" aria-label="${pt.label} hex">
    <button class="col-clear" data-clear="${pt.key}" title="Reset ${pt.label}">↺</button>
    <div class="swatches">${SWATCHES.map(c=>`<button class="sw${c===val?' sel':''}" data-sw="${pt.key}:${c}" style="background:${c}" title="${c}" aria-label="Use ${c}"></button>`).join('')}</div>
   </div>`;}).join('')}`;
 $('#insW').oninput=ev=>{it.w=+ev.target.value;save();render();};
 $('#insH').oninput=ev=>{it.h=+ev.target.value;save();render();};
 $('#flipBtn').onclick=()=>{snapshot();it.flip=!it.flip;save();render();};
 $('#dupBtn').onclick=()=>{snapshot();const c={...it,uid:uid++,x:it.x+2,y:it.y+2,colors:it.colors?{...it.colors}:undefined};state.items.push(c);sel=c.uid;save();render();};
 $('#frontBtn').onclick=()=>{snapshot();state.items=state.items.filter(i=>i!==it);state.items.push(it);save();render();};
 $('#delBtn').onclick=()=>{snapshot();state.items=state.items.filter(i=>i!==it);sel=null;save();render();};
 const setCol=(key,val)=>{it.colors=it.colors||{};it.colors[key]=val;save();renderStageOnly();
  const hx=$(`[data-hex="${key}"]`),pk=$(`[data-col="${key}"]`);
  if(hx)hx.value=val;if(pk)pk.value=val;
  $$(`[data-sw^="${key}:"]`).forEach(b=>b.classList.toggle('sel',b.dataset.sw===key+':'+val));};
 $$('.col-pick').forEach(inp=>{inp.onfocus=()=>snapshot();
  inp.oninput=()=>setCol(inp.dataset.col,inp.value);});
 $$('.col-hex').forEach(inp=>{inp.onfocus=()=>snapshot();
  inp.onchange=()=>{let v=inp.value.trim();if(v[0]!=='#')v='#'+v;
   if(/^#[0-9a-fA-F]{6}$/.test(v))setCol(inp.dataset.hex,v.toLowerCase());else inp.value=(it.colors&&it.colors[inp.dataset.hex])||'#000000';};});
 $$('.sw').forEach(b=>b.onclick=()=>{snapshot();const [k,v]=b.dataset.sw.split(':');setCol(k,v);});
 $$('.col-clear').forEach(b=>b.onclick=()=>{snapshot();if(it.colors)delete it.colors[b.dataset.clear];save();render();});
 const cr=$('#colReset');if(cr)cr.onclick=()=>{snapshot();it.colors={};save();render();};}
function addElement(id){const e=byId(id);snapshot();
 const it={uid:uid++,el:id,x:52-e.w/2,y:44-e.h/2,w:e.w,h:e.h,flip:false};
 state.items.push(it);sel=it.uid;save();render();closeSheets();}

/* ---------- drag + grip ---------- */
function svgPoint(ev){const svg=$('#scene'),r=svg.getBoundingClientRect();
 return{x:-4+(ev.clientX-r.left)/r.width*128,y:-7+(ev.clientY-r.top)/r.height*100};}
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
function exportPNG(){const sq=state.preset===0,W=sq?1600:1920,H=sq?1600:1500;const svg=sceneSVG(true).replace('<svg ',`<svg width="${W}" height="${H}" `);
 const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;
  c.getContext('2d').drawImage(img,0,0,W,H);
  const a=document.createElement('a');a.download='popfacade-v50-elevation.png';a.href=c.toDataURL('image/png');a.click();};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}

/* ---------- init ---------- */
function init(){
 let restored=null;try{restored=JSON.parse(localStorage.getItem('popfacade-v50'));}catch(e){}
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
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js?v=5.0').catch(()=>{});
 window.__pop={EL,PRESETS,get state(){return state},loadPreset};
}
document.addEventListener('DOMContentLoaded',init);
