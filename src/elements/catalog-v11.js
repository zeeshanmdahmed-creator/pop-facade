// PopFacade v1.1 — 7 boss-grammar elements (from G+1..G+4 elevation
// analysis, grammar only, no design copied). True-depth 2D: returns,
// soffit/shadow/highlight, dynamic param (◆), states (▶), flip/array via app.
import {f,shade,mute,ink,inkPath,glass,recess,slab,foliage,hatch,wash,ret,INK} from '../depth/engine.js';
const R=(x,y,w,h,fill,op=1,rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" opacity="${op}"/>`;
const L=(x1,y1,x2,y2,c=INK,sw=.05,op=1)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/>`;
const C=(cx,cy,r,fill,op=1)=>`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" opacity="${op}"/>`;
const P=(pts,fill,op=1)=>`<polygon points="${pts.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${fill}" opacity="${op}"/>`;
const dynN=(p,key,def)=>Math.max(1,Math.round(p.dyn?.[key]??def));
const lit=p=>/lit|on|glow/i.test(p.state||'')&&!/unlit|off/i.test(p.state||'');
// proud front box: cast shadow, top highlight return, side return
function box(p,x,y,w,h,c,proud=1){
  const d=Math.min(ret(p.depth)*proud,w*.3,h*.3),dx=d*.55,dy=d*.7;
  return P([[x+.18,y+h],[x+w+.18,y+h],[x+w+.55,y+h+.55],[x+.55,y+h+.55]],'#3c3a36',.20)
    +hatch(x+.2,y+h,w,Math.min(.7,.3+p.depth/70),p.id+'cs',.30,.16)
    +P([[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],shade(c,.34))
    +P([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],shade(c,-.34))
    +wash(x,y,w,h,c,p.id+'b')+R(x,y,w,.14,shade(c,.42),.8)+ink(x,y,w,h,.065);
}
const arch=(x,y,w,h)=>{const r=w/2;return `M${f(x)},${f(y+h)} L${f(x)},${f(y+r)} A${f(r)},${f(r)} 0 0 1 ${f(x+w)},${f(y+r)} L${f(x+w)},${f(y+h)} Z`;};

/* 1 — X Up-Down Wall Washer (Extras): fixture + bow-tie light cones */
function drawWasher(p){const{x,y,w,h}=p,n=dynN(p,'washers',2),on=lit(p)||p.state==='Lit';
  let s='';
  for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n,cy=y+h/2,spread=Math.min(w/n*.46,2.6),reach=h/2-.15;
    if(on){ // up + down cones, warm wash pooling on wall
      s+=P([[cx-.16,cy-.12],[cx+.16,cy-.12],[cx+spread,cy-reach],[cx-spread,cy-reach]],'#ffd98a',.38)
        +P([[cx-.16,cy+.12],[cx+.16,cy+.12],[cx+spread,cy+reach],[cx-spread,cy+reach]],'#ffd98a',.38)
        +P([[cx-.08,cy-.12],[cx+.08,cy-.12],[cx+spread*.45,cy-reach],[cx-spread*.45,cy-reach]],'#fff0c4',.55)
        +P([[cx-.08,cy+.12],[cx+.08,cy+.12],[cx+spread*.45,cy+reach],[cx-spread*.45,cy+reach]],'#fff0c4',.55)
        +C(cx,cy-reach+.25,spread*.55,'#ffe2ae',.30)+C(cx,cy+reach-.25,spread*.55,'#ffe2ae',.30);}
    // fixture: proud dark cylinder with returns + end caps
    s+=P([[cx-.30,cy+.42],[cx+.30,cy+.42],[cx+.48,cy+.62],[cx-.12,cy+.62]],'#3c3a36',.25)
      +R(cx-.30,cy-.42,.60,.84,shade(p.c1,-.05),1,.10)
      +R(cx-.30,cy-.42,.16,.84,shade(p.c1,.38),.85,.06)
      +R(cx+.14,cy-.42,.16,.84,shade(p.c1,-.42),.9,.06)
      +R(cx-.34,cy-.50,.68,.14,on?'#fff3cf':shade(p.c2,-.25),1,.05)
      +R(cx-.34,cy+.36,.68,.14,on?'#fff3cf':shade(p.c2,-.25),1,.05)
      +ink(cx-.30,cy-.42,.60,.84,.05,.10);
    if(on)s+=C(cx,cy-.52,.13,'#fff6da')+C(cx,cy+.52,.13,'#fff6da');}
  return s;}

/* 2 — Twin Arched Balcony Void (Balconies): paired arch system */
function drawTwinArch(p){const{x,y,w,h}=p,n=dynN(p,'arches',2),planted=p.state!=='Bare';
  let s=box(p,x,y,w,h,p.c1,.85); // thick picture frame
  const gap=.55,aw=(w-1.1-gap*(n-1))/n,ah=h-1.15,ay=y+.62;
  for(let i=0;i<n;i++){const ax=x+.55+i*(aw+gap);
    s+=inkPath(arch(ax+.14,ay+.16,aw,ah),.05,'#3c3a36',.35); // inner shadow offset
    s+=`<clipPath id="${p.id}ta${i}"><path d="${arch(ax,ay,aw,ah)}"/></clipPath>`
      +`<g clip-path="url(#${p.id}ta${i})">`
      +R(ax,ay,aw,ah,shade(p.c2,-.42))
      +glass(p,ax+.18,ay+.5,aw-.36,ah-2.6,'#c3d5da')
      +R(ax,ay,aw,.85,shade(p.c2,-.18),.9) // soffit band
      +R(ax,ay+ah-2.35,aw,2.35,'#c9d9dc',.30) // glass rail
      +L(ax,ay+ah-2.35,ax+aw,ay+ah-2.35,'#fff',.08,.8)
      +R(ax+aw/2-.05,ay+ah-2.35,.10,2.35,'#3c3c40')
      +R(ax,ay+ah-.38,aw,.38,shade(p.c1,-.22)) // floor slab edge
      +`</g>`+inkPath(arch(ax,ay,aw,ah),.075);
    for(let k=0;k<3;k++)s+=C(ax+aw*(.25+k*.25),ay+.42,.10,'#ffe2ae'); // soffit downlights
    s+=C(ax+aw*.5,ay+.42,.30,'#ffe2ae',.30);}
  s+=slab({...p,y:y+h-.42},.5,p.c2);
  if(planted)s+=foliage(x+.35,y+h-.85,w-.7,.65,'#6f9163',131,.75);
  return s;}

/* 3 — Circular-Cutout Column (Structural): full-height disc strip */
function drawDiscColumn(p){const{x,y,w,h}=p,n=dynN(p,'discs',5);
  let s=box(p,x,y,w,h,p.c1,.8);
  s+=R(x+.22,y+.3,w-.44,h-.6,shade(p.c1,-.14),.75)+ink(x+.22,y+.3,w-.44,h-.6,.045);
  for(let i=0;i<n;i++){const cy=y+h*(i+.5)/n,r=Math.min(w*.34,(h/n)*.36);
    s+=C(x+w/2+.07,cy+.09,r,'#3c3a36',.35) // cutout shadow
      +C(x+w/2,cy,r,shade(p.c2,-.30))
      +C(x+w/2,cy,r*.82,shade(p.c2,.06))
      +`<path d="M${f(x+w/2-r*.55)},${f(cy-r*.55)} A${f(r*.82)},${f(r*.82)} 0 0 1 ${f(x+w/2+r*.55)},${f(cy-r*.55)}" fill="none" stroke="#fff" stroke-width=".07" opacity=".7"/>`
      +C(x+w/2,cy,r*.30,shade(p.c1,-.28));}
  if(lit(p))for(let i=0;i<n;i++)s+=C(x+w/2,y+h*(i+.5)/n,Math.min(w*.5,(h/n)*.48),'#ffe2ae',.22);
  s+=R(x-.18,y-.05,w+.36,.34,shade(p.c1,-.2))+R(x-.18,y+h-.29,w+.36,.34,shade(p.c1,-.2));
  return s;}

/* 4 — X-Groove Column (Structural): diagonal-cross groove panel */
function drawXGroove(p){const{x,y,w,h}=p,n=dynN(p,'crosses',4);
  let s=box(p,x,y,w,h,p.c1,.8),ch=h/n;
  for(let i=0;i<n;i++){const cy=y+ch*i;
    s+=R(x+.18,cy+.14,w-.36,ch-.28,i%2?shade(p.c1,-.10):shade(p.c1,.06),.9)
      +ink(x+.18,cy+.14,w-.36,ch-.28,.045)
      // groove X: dark cut + light lip offset (carved read)
      +L(x+.34,cy+.30,x+w-.34,cy+ch-.30,shade(p.c2,-.45),.13)
      +L(x+w-.34,cy+.30,x+.34,cy+ch-.30,shade(p.c2,-.45),.13)
      +L(x+.34,cy+.38,x+w-.34,cy+ch-.22,'#ffffff',.045,.65)
      +L(x+w-.34,cy+.38,x+.34,cy+ch-.22,'#ffffff',.045,.65)
      +C(x+w/2,cy+ch/2,.17,shade(p.c2,-.15))+C(x+w/2,cy+ch/2,.08,shade(p.c2,.35));}
  s+=R(x-.18,y-.05,w+.36,.34,shade(p.c2,-.2))+R(x-.18,y+h-.29,w+.36,.34,shade(p.c2,-.2));
  return s;}

/* 5 — Roller Shutter Bay (Gates & Compound): commercial ground floor */
function drawShutter(p){const{x,y,w,h}=p,n=dynN(p,'slats',12),open=p.state==='Open';
  let s=box(p,x,y,w,h,p.c2,.55); // surround frame
  const ix=x+.45,iw=w-.9,iy=y+.95,ih=h-1.35;
  s+=R(ix-.12,iy-.62,iw+.24,.72,shade(p.c1,-.28),1,.18) // roller drum housing
    +R(ix-.12,iy-.62,iw+.24,.20,shade(p.c1,.30),.8,.09)
    +ink(ix-.12,iy-.62,iw+.24,.72,.055,.18);
  const openH=open?ih*.62:0,sh=(ih-openH)/n;
  if(open)s+=R(ix,iy+ih-openH,iw,openH,'#2e2a24',.94)
    +R(ix+.3,iy+ih-openH+.35,iw-.6,.5,'#ffe2ae',.20);
  for(let i=0;i<n;i++){const sy=iy+i*sh;
    s+=R(ix,sy,iw,sh-.05,mute(p.c1,i%2?.10:.02))
      +R(ix,sy,iw,Math.min(.09,sh*.3),shade(p.c1,.42),.85)
      +L(ix,sy+sh-.05,ix+iw,sy+sh-.05,INK,.035,.7);}
  s+=R(ix-.10,iy+ih-openH-.34,iw+.20,.34,shade(p.c1,-.35)) // bottom bar
    +R(x+w/2-.55,iy+ih-openH-.26,1.1,.16,'#23211e',1,.07) // handle
    +R(ix-.30,iy-.1,.30,ih+.1,shade(p.c2,-.30))+R(ix+iw,iy-.1,.30,ih+.1,shade(p.c2,-.30)) // guide rails
    +P([[x-.35,y+h],[x+w+.35,y+h],[x+w+.8,y+h+.5],[x-.8,y+h+.5]],'#cbb99b'); // apron
  if(p.state==='Signage')s+=R(x+.5,y+.12,w-1,.62,shade(p.c2,-.05))+ink(x+.5,y+.12,w-1,.62,.05)
    +R(x+w*.22,y+.34,w*.56,.18,'#fff3cf',.9);
  return s;}

/* 6 — Hanging Planter Spill (Extras): cascading greenery over edge */
function drawPlanterSpill(p){const{x,y,w,h}=p,n=dynN(p,'trails',7),full=p.state!=='Sparse';
  let s=P([[x+.15,y+1.05],[x+w+.15,y+1.05],[x+w+.55,y+1.5],[x+.55,y+1.5]],'#3c3a36',.22)
    +R(x,y+.42,w,.68,shade(p.c1,-.08))+R(x,y+.42,w,.16,shade(p.c1,.40),.85)
    +R(x+w-.28,y+.42,.28,.68,shade(p.c1,-.40),.9)+ink(x,y+.42,w,.68,.06)
    +R(x-.15,y+.28,w+.3,.20,shade(p.c1,-.24)); // planter lip
  s+=foliage(x+.15,y-.28,w-.3,1.0,'#5d7d4f',137,.95);
  const trails=full?n:Math.max(2,Math.round(n/2));
  for(let i=0;i<trails;i++){const tx=x+w*(i+.5)/trails,len=(h-1.15)*(.55+((i*53)%40)/80);
    s+=foliage(tx-.55,y+.95,1.1,len,i%2?'#6f9163':'#4c8a42',141+i*7,.8)
      +L(tx,y+.9,tx+((i%3)-1)*.18,y+.95+len,'#4a5d3a',.035,.7);}
  if(lit(p))for(let i=0;i<3;i++)s+=C(x+w*(i+.5)/3,y+1.35,.34,'#ffe2ae',.32)+C(x+w*(i+.5)/3,y+1.28,.09,'#fff3cf');
  return s;}

/* 7 — Checkerboard Corner Panel (Cladding & Panels) */
function drawChecker(p){const{x,y,w,h}=p,n=dynN(p,'checks',4),wrap=p.state==='Corner wrap';
  let s=box(p,x,y,w,h,p.c1,.6);
  const rows=Math.max(2,Math.round(n*h/Math.max(w,1))),cw=(w-.5)/n,ch=(h-.5)/rows;
  for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++){
    const cx=x+.25+cw*cI,cy=y+.25+ch*rI,dark=(rI+cI)%2===0;
    s+=R(cx+.05,cy+.05,cw-.1,ch-.1,dark?mute(p.c2,.04):mute(p.c1,.10))
      +R(cx+.05,cy+.05,cw-.1,Math.min(.12,ch*.22),dark?shade(p.c2,.38):shade(p.c1,.42),.8)
      +ink(cx+.05,cy+.05,cw-.1,ch-.1,.04);}
  if(wrap){ // side return face, checker continuing around corner, darker
    const d=Math.min(ret(p.depth)*1.6,2.2);
    s+=P([[x+w,y],[x+w+d,y-d*.7],[x+w+d,y+h-d*.7],[x+w,y+h]],shade(p.c2,-.30),.95);
    for(let rI=0;rI<rows;rI++){const cy=y+.25+ch*rI;
      s+=L(x+w,cy,x+w+d,cy-d*.7,INK,.04,.7);}
    s+=L(x+w,y,x+w,y+h,INK,.09);}
  s+=R(x-.15,y+h-.3,w+.3,.3,shade(p.c2,-.25));
  return s;}

export const ELEMENTS_V11=[
 {id:'x-updown-wall-washer',name:'X Up-Down Wall Washer',cat:'Extras',w:5,h:6,depth:8,c1:'#3a3a3e',c2:'#ffe2ae',
  dyn:[{key:'washers',label:'Washer count',min:1,max:5,step:1,def:2}],states:['Lit','Unlit'],draw:drawWasher},
 {id:'twin-arched-balcony-void',name:'Twin Arched Balcony Void',cat:'Balconies',w:11,h:8.5,depth:54,c1:'#f2ecdd',c2:'#8a5a33',
  dyn:[{key:'arches',label:'Arch count',min:2,max:4,step:1,def:2}],states:['Planted','Bare'],draw:drawTwinArch},
 {id:'circular-cutout-column',name:'Circular-Cutout Column',cat:'Structural & Projections',w:3.2,h:12,depth:18,c1:'#e8dcc2',c2:'#7a8a9a',
  dyn:[{key:'discs',label:'Disc count',min:3,max:9,step:1,def:5}],states:['Standard','Lit'],draw:drawDiscColumn},
 {id:'x-groove-column',name:'X-Groove Column',cat:'Structural & Projections',w:3.2,h:12,depth:14,c1:'#f2ecdd',c2:'#8a3b3b',
  dyn:[{key:'crosses',label:'X cross count',min:2,max:8,step:1,def:4}],states:['Standard','Alternate'],draw:drawXGroove},
 {id:'roller-shutter-bay',name:'Roller Shutter Bay',cat:'Gates & Compound',w:9,h:9,depth:16,c1:'#9aa0a6',c2:'#3a3a3e',
  dyn:[{key:'slats',label:'Shutter slats',min:6,max:24,step:1,def:12}],states:['Closed','Open','Signage'],draw:drawShutter},
 {id:'hanging-planter-spill',name:'Hanging Planter Spill',cat:'Extras',w:9,h:4.5,depth:20,c1:'#e8dcc2',c2:'#6f9163',
  dyn:[{key:'trails',label:'Hanging trails',min:3,max:14,step:1,def:7}],states:['Full','Sparse','Lit'],draw:drawPlanterSpill},
 {id:'checkerboard-corner-panel',name:'Checkerboard Corner Panel',cat:'Cladding & Panels',w:8,h:9,depth:10,c1:'#f2ecdd',c2:'#5a6a72',
  dyn:[{key:'checks',label:'Checker columns',min:2,max:8,step:1,def:4}],states:['Corner wrap','Flat'],draw:drawChecker},
];
