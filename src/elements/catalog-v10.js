// PopFacade v1.0 catalogue — 70 NEW unique true-depth-in-2D elements.
// Not copied from Facade Studio Pro. Every element: depth returns/soffit/
// cast shadow/highlight, dynamic param (◆ grip), visibility states (▶),
// flip + array via app grips, c1/c2 colour controls.
import {f,shade,mute,ink,inkPath,glass,recess,slab,foliage,patternFill,woodSlats,hatch,wash,ret,INK} from '../depth/engine.js';

const R=(x,y,w,h,fill,op=1,rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" opacity="${op}"/>`;
const L=(x1,y1,x2,y2,c=INK,sw=.05,op=1)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/>`;
const C=(cx,cy,r,fill,op=1)=>`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" opacity="${op}"/>`;
const P=(pts,fill,op=1)=>`<polygon points="${pts.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${fill}" opacity="${op}"/>`;
// cast shadow + proud front box with top/side returns (depth model)
function box(p,x,y,w,h,c,proud=1){
  const d=Math.min(ret(p.depth)*proud,w*.3,h*.3),dx=d*.55,dy=d*.7;
  return P([[x+.18,y+h],[x+w+.18,y+h],[x+w+.55,y+h+.55],[x+.55,y+h+.55]],'#3c3a36',.20)
    +hatch(x+.2,y+h,w,Math.min(.7,.3+p.depth/70),p.id+'cs',.32,.16)
    +P([[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],shade(c,.34))
    +P([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],shade(c,-.34))
    +wash(x,y,w,h,c,p.id+'b')+R(x,y,w,.14,shade(c,.42),.8)+ink(x,y,w,h,.065);
}
function glassBox(p,x,y,w,h,tint,cols=2,rows=1){
  let s=box(p,x,y,w,h,p.c1,.55)+glass(p,x+.16,y+.16,w-.32,h-.32,tint);
  for(let i=1;i<cols;i++)s+=L(x+w*i/cols,y+.14,x+w*i/cols,y+h-.14,shade(p.c1,-.4),.09);
  for(let i=1;i<rows;i++)s+=L(x+.14,y+h*i/rows,x+w-.14,y+h*i/rows,shade(p.c1,-.4),.09);
  return s;
}
function slats(p,x,y,w,h,c,n,vertical=true){
  let s=R(x,y,w,h,shade(c,-.55));
  for(let i=0;i<n;i++){const t=i/n;
    if(vertical){const sx=x+w*t,sw=w/n*.66;s+=R(sx,y,sw,h,mute(c,.05))+L(sx+sw*.5,y+.06,sx+sw*.5,y+h-.06,shade(c,-.42),.025,.7)+L(sx,y,sx,y+h,INK,.03,.65);}
    else{const sy=y+h*t,sh=h/n*.66;s+=R(x,sy,w,sh,mute(c,.05))+L(x,sy+sh,x+w,sy+sh,INK,.03,.6)+R(x,sy,w,.05,shade(c,.4),.7);}}
  return s+ink(x,y,w,h,.06);
}
function rail(p,x,y,w,h,style,n){
  let s=R(x,y,w,.16,shade(p.c1,-.25))+R(x,y+h-.14,w,.14,shade(p.c1,-.25));
  if(style==='glass'){s+=R(x+.1,y+.16,w-.2,h-.3,'#c9d9dc',.30)+L(x+.1,y+.3,x+w-.1,y+.3,'#fff',.07,.7);
    for(let i=0;i<=Math.max(2,Math.round(n/4));i++)s+=R(x+w*i/Math.max(2,Math.round(n/4))-.04,y,.08,h,'#3c3c40');}
  else if(style==='cable'){for(let i=0;i<n;i++){const yy=y+.35+(h-.6)*i/Math.max(1,n-1);s+=L(x,yy,x+w,yy,'#6a6e72',.035,.9);}
    s+=R(x-.05,y,.12,h,'#3c3c40')+R(x+w-.07,y,.12,h,'#3c3c40');}
  else if(style==='mesh'){s+=patternFill('perforated',x,y+.16,w,h-.3,p.c2,p.id+'mesh',.85);}
  else if(style==='baluster'){for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;s+=P([[cx-.11,y+h-.14],[cx+.11,y+h-.14],[cx+.06,y+h*.45],[cx-.06,y+h*.45]],mute(p.c1,.1))+C(cx,y+h*.36,.13,mute(p.c1,.05))+R(cx-.12,y+.16,.24,.18,shade(p.c1,-.15));}}
  else if(style==='timber'){for(let i=0;i<n;i++){const sx=x+w*i/n;s+=R(sx,y+.16,w/n*.62,h-.3,mute(p.c2,.05))+L(sx+w/n*.31,y+.2,sx+w/n*.31,y+h-.2,shade(p.c2,-.45),.025,.7);}}
  else{for(let i=0;i<n;i++){const sx=x+w*(i+.5)/n;s+=R(sx-.045,y+.16,.09,h-.3,shade(p.c1,-.3))+C(sx,y+.1,.07,shade(p.c1,.25));}}
  return s+ink(x,y,w,h,.055);
}
function glow(p,x,y,w,h,n=3){let s='';for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n,cy=y+h/2;
  s+=C(cx,cy,.42,'#ffe2ae',.35)+C(cx,cy,.11,'#fff3cf');}return s;}
function arch(x,y,w,h){const r=w/2;return `M${f(x)},${f(y+h)} L${f(x)},${f(y+r)} A${f(r)},${f(r)} 0 0 1 ${f(x+w)},${f(y+r)} L${f(x+w)},${f(y+h)} Z`;}
const dynN=(p,key,def)=>Math.max(1,Math.round(p.dyn?.[key]??def));
const dynV=(p,key,def)=>p.dyn?.[key]??def;
const lit=p=>/lit|on|glow/i.test(p.state||'')&&!/unlit|off/i.test(p.state||'');
const planted=p=>/planted|full/i.test(p.state||''); // v2.3: 'Open'/'Standard' no longer counts as planted

/* ---------------- WINDOWS (10) ---------------- */
const WIN=[
 ['arched-keystone-window','Arched Keystone Window',4.6,7,18,'#e8dcc2','#c3d5da','panes','Pane count',2,6,3,['Glazed','Shuttered']],
 ['bay-window-hood','Bay Window with Hood',7.5,6.5,30,'#f2ecdd','#a9744f','bays','Bay facets',3,5,3,['Open','Curtained']],
 ['slit-window-fins','Slit Window Fin Cluster',5,8,14,'#3a3a3e','#c3d5da','slits','Slit count',2,7,4,['Glazed','Screened']],
 ['porthole-cluster','Porthole Cluster Window',6,6,12,'#3a3a3e','#c3d5da','rings','Porthole count',2,6,4,['Glazed','Lit']],
 ['clerestory-band','Clerestory Light Band',11,2.2,10,'#3a3a3e','#d8e6ea','panes','Pane count',3,10,6,['Glazed','Louvred']],
 ['oriel-window-box','Oriel Window Box',5.5,6.5,42,'#a9744f','#c3d5da','panes','Pane count',2,5,3,['Glazed','Planted']],
 ['shuttered-casement','Shuttered Casement Pair',6,6,16,'#7a8a6a','#e8dcc2','louvres','Shutter louvres',4,14,8,['Open','Closed']],
 ['picture-window-frame','Picture Window Deep Frame',8,6,24,'#2e2e33','#c3d5da','mullions','Mullion count',0,5,1,['Glazed','Curtained']],
 ['vent-block-window','Vent Block Breeze Window',6,5,8,'#d8cbb2','#6f9163','blocks','Block density',3,8,5,['Open','Planted']],
 ['diamond-lattice-window','Diamond Lattice Window',5.5,6.5,12,'#8a5a33','#c3d5da','diamonds','Diamond density',2,7,4,['Glazed','Lit']],
];
function drawWin(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'panes',3);
  if(kind==='arched-keystone-window'){let s=box(p,x,y,w,h,p.c1,.7);
    s+=inkPath(arch(x+.45,y+.4,w-.9,h-.8),.07,'none');
    s+=p.state==='Shuttered'?slats(p,x+.6,y+1.1,w-1.2,h-1.7,p.c2,Math.max(4,n*2),false)
      :`<clipPath id="${p.id}ac"><path d="${arch(x+.45,y+.4,w-.9,h-.8)}"/></clipPath><g clip-path="url(#${p.id}ac)">${glass(p,x+.45,y+.4,w-.9,h-.8,p.c2)}</g>`;
    for(let i=1;i<n;i++)s+=L(x+w*i/n,y+1,x+w*i/n,y+h-.4,shade(p.c1,-.45),.07);
    s+=P([[x+w/2-.42,y+.05],[x+w/2+.42,y+.05],[x+w/2+.3,y+1.05],[x+w/2-.3,y+1.05]],shade(p.c1,-.22))+inkPath(`M${f(x+w/2-.42)},${f(y+.05)} L${f(x+w/2+.42)},${f(y+.05)} L${f(x+w/2+.3)},${f(y+1.05)} L${f(x+w/2-.3)},${f(y+1.05)} Z`,.055);
    return s+R(x-.25,y+h-.28,w+.5,.28,shade(p.c1,-.18))+ink(x-.25,y+h-.28,w+.5,.28,.05);}
  if(kind==='bay-window-hood'){const r=recess(p,shade(p.c2,-.45));let s=r.svg;
    for(let i=0;i<n;i++){const fx=r.ix+r.iw*i/n,fw=r.iw/n;
      s+=glass(p,fx+.08,r.iy+.25,fw-.16,r.ih-.6,p.c2)+R(fx,r.iy+.1,.14,r.ih-.3,shade(p.c1,-.35));}
    s+=slab({...p,y:y-.15},.8,p.c2)+R(x+.2,y+h-.5,w-.4,.5,shade(p.c1,-.2));
    if(p.state==='Curtained')for(let i=0;i<7;i++)s+=L(x+.5+i*(w-1)/6,y+.7,x+.55+i*(w-1)/6,y+h-.7,'#fff',.12,.5);
    return s;}
  if(kind==='slit-window-fins'){let s=box(p,x,y,w,h,p.c1,.5);
    for(let i=0;i<n;i++){const sx=x+.45+(w-.9)*i/Math.max(1,n-1||1),sw=Math.min(.85,(w-.9)/n*.72);
      s+=p.state==='Screened'?slats(p,sx-sw/2,y+.5,sw,h-1,p.c2,10,false):glass(p,sx-sw/2,y+.5,sw,h-1,p.c2);
      s+=P([[sx+sw/2,y+.5],[sx+sw/2+.34,y+.22],[sx+sw/2+.34,y+h-.78],[sx+sw/2,y+h-.5]],shade(p.c1,-.45));}
    return s;}
  if(kind==='porthole-cluster'){let s=box(p,x,y,w,h,'#efe9da',.55);
    const pos=[[.3,.32],[.68,.28],[.5,.58],[.26,.76],[.74,.74],[.5,.86]];
    for(let i=0;i<Math.min(n,6);i++){const[cx,cy]=[x+w*pos[i][0],y+h*pos[i][1]],r=Math.min(w,h)*(.13+((i*37)%3)*.025);
      s+=C(cx+.08,cy+.1,r+.14,'#3c3a36',.22)+C(cx,cy,r+.13,shade(p.c1,-.15))+C(cx,cy,r,p.c2)
        +`<path d="M${f(cx-r*.6)},${f(cy+r*.6)} L${f(cx+r*.35)},${f(cy-r*.65)}" stroke="#fff" stroke-width=".09" opacity=".65"/>`
        +L(cx-r,cy,cx+r,cy,shade(p.c1,-.4),.05)+L(cx,cy-r,cx,cy+r,shade(p.c1,-.4),.05);}
    return s+(lit(p)?glow(p,x,y+h*.35,w,h*.3,3):'');}
  if(kind==='clerestory-band'){let s=glassBox(p,x,y,w,h,p.c2,n,1);
    if(p.state==='Louvred')s+=slats(p,x+.18,y+.18,w-.36,h-.36,p.c1,Math.max(3,n),false);
    return s+slab({...p,y:y+h-.05},.45,p.c1);}
  if(kind==='oriel-window-box'){const d=ret(p.depth);let s=P([[x,y+h],[x+w,y+h],[x+w-.7,y+h+.8],[x+.7,y+h+.8]],shade(p.c1,-.42));
    for(let i=0;i<4;i++)s+=L(x+.7+i*(w-1.4)/3,y+h+.8,x+.35+i*(w-.7)/3,y+h,shade(p.c1,-.6),.05);
    s+=glassBox(p,x,y,w,h,p.c2,n,2)+slab({...p,y:y-.2},.7,p.c1);
    if(p.state==='Planted')s+=foliage(x+.25,y+h-.55,w-.5,.75,'#6f9163',23)+R(x+.2,y+h-.18,w-.4,.34,shade(p.c1,-.3));
    return s;}
  if(kind==='shuttered-casement'){let s=glassBox(p,x+w*.24,y,w*.52,h,p.c2,2,2);
    const open=p.state==='Open',sw=w*.24;
    s+=slats(p,x,y+.15,sw,h-.3,p.c1,n,false)+slats(p,x+w-sw,y+.15,sw,h-.3,p.c1,n,false);
    if(!open)s+=slats(p,x+w*.24,y+.15,w*.52,h-.3,p.c1,n,false);
    return s+R(x-.15,y+h-.25,w+.3,.25,shade(p.c2,-.25));}
  if(kind==='picture-window-frame'){let s=box(p,x,y,w,h,p.c1,1.15);
    s+=glass(p,x+.55,y+.55,w-1.1,h-1.1,p.c2);
    for(let i=0;i<n;i++)s+=L(x+w*(i+1)/(n+1),y+.55,x+w*(i+1)/(n+1),y+h-.55,shade(p.c1,-.35),.1);
    if(p.state==='Curtained')for(let i=0;i<9;i++)s+=L(x+.75+i*(w-1.5)/8,y+.65,x+.8+i*(w-1.5)/8,y+h-.65,'#fff',.14,.45);
    return s+R(x+.3,y+h-.42,w-.6,.2,'#ffe2ae',.75);}
  if(kind==='vent-block-window'){let s=box(p,x,y,w,h,p.c1,.5);const cw=(w-.7)/n,rows=Math.max(3,Math.round(n*h/w));
    for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++){const cx=x+.35+cw*(cI+.5),cy=y+.35+(h-.7)*(rI+.5)/rows,rr=Math.min(cw,(h-.7)/rows)*.34;
      s+=R(cx-cw*.42,cy-(h-.7)/rows*.42,cw*.84,(h-.7)/rows*.84,shade(p.c1,-.12))
        +P([[cx,cy-rr],[cx+rr,cy],[cx,cy+rr],[cx-rr,cy]],'#4a4a42',.85)
        +P([[cx,cy-rr],[cx+rr*.55,cy-rr*.2],[cx,cy+rr*.3],[cx-rr*.55,cy-rr*.2]],'#6d7a66',.8);}
    if(planted(p))s+=foliage(x+.3,y+h-1,w-.6,.9,'#6f9163',31);
    return s;}
  // diamond lattice
  let s=glassBox(p,x,y,w,h,p.c2,1,1);const cw=(w-.5)/n,ch=(h-.5)/Math.max(2,Math.round(n*h/w));
  for(let rI=0;rI<Math.ceil(h/ch);rI++)for(let cI=0;cI<n;cI++){const cx=x+.25+cw*(cI+.5),cy=y+.25+ch*(rI+.5);
    s+=inkPath(`M${f(cx)},${f(cy-ch*.48)} L${f(cx+cw*.48)},${f(cy)} L${f(cx)},${f(cy+ch*.48)} L${f(cx-cw*.48)},${f(cy)} Z`,.045);}
  return s+(lit(p)?glow(p,x,y+h*.3,w,h*.4,2):'');
}

/* ---------------- DOORS (8) ---------------- */
const DOOR=[
 ['double-leaf-carved-door','Double-Leaf Carved Door',6.5,9,20,'#8a5a33','#c9a86a','carvings','Carving rows',2,7,4,['Closed','Open']],
 ['sliding-glass-entry','Sliding Glass Entry',8,9,16,'#3a3a3e','#c3d5da','panels','Sliding panels',2,5,3,['Closed','Open']],
 ['arched-timber-door','Arched Timber Door',5,9.5,22,'#7a4a2c','#e8dcc2','planks','Timber planks',3,9,5,['Closed','Lit']],
 ['fluted-panel-door','Fluted Panel Door',4.8,9,14,'#4a4a4e','#c9a86a','flutes','Flute count',5,18,11,['Closed','Open']],
 ['barn-slider-door','Barn Slider Door',7,9,18,'#a9744f','#3a3a3e','planks','Plank count',4,12,7,['Closed','Open']],
 ['louvered-entry-door','Louvered Entry Door',5,9,16,'#6e6252','#c3d5da','louvres','Louvre count',5,18,11,['Closed','Open']],
 ['recessed-porch-door','Recessed Porch Door',7.5,9.5,48,'#f2ecdd','#8a5a33','lights','Porch lights',1,5,2,['Lit','Unlit']],
 ['sidelight-entry-combo','Sidelight Entry Combo',8.5,9,20,'#3a3a3e','#c3d5da','sidelights','Sidelight panes',1,4,2,['Closed','Lit']],
];
function doorLeaf(p,x,y,w,h,c,carve=0){
  let s=wash(x,y,w,h,c,p.id+'dl'+Math.round(x*10))+ink(x,y,w,h,.065);
  for(let i=0;i<carve;i++){const yy=y+h*(i+.5)/carve;
    s+=inkPath(`M${f(x+w/2)},${f(yy-h/carve*.32)} L${f(x+w*.78)},${f(yy)} L${f(x+w/2)},${f(yy+h/carve*.32)} L${f(x+w*.22)},${f(yy)} Z`,.045)
      +C(x+w/2,yy,.09,shade(c,-.5));}
  return s;
}
function drawDoor(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'panels',3),open=p.state==='Open';
  if(kind==='double-leaf-carved-door'){const r=recess(p,shade(p.c1,-.55));let s=r.svg;
    const lw=r.iw/2,shift=open?lw*.55:0;
    s+=doorLeaf(p,r.ix-shift*.4,r.iy,lw,r.ih,p.c1,n)+doorLeaf(p,r.ix+lw+shift*.4,r.iy,lw,r.ih,p.c1,n);
    if(open)s+=R(r.ix+lw*.55,r.iy,lw*.9,r.ih,'#2e2a24',.9);
    s+=C(x+w/2-.32,y+h*.55,.13,p.c2)+C(x+w/2+.32,y+h*.55,.13,p.c2)
      +R(x-.3,y+h-.3,w+.6,.3,shade(p.c2,-.2))+slab({...p,y:y-.18},.65,p.c1);
    return s;}
  if(kind==='sliding-glass-entry'){let s=box(p,x,y,w,h,p.c1,.5);const pw=(w-.5)/n;
    for(let i=0;i<n;i++){const px=x+.25+pw*i+(open&&i===n-1?-pw*.72:0);
      s+=glass(p,px+.06,y+.35,pw-.12,h-.8,p.c2)+R(px+pw-.22,y+h*.45,.09,1.15,p.c1);}
    return s+R(x+.15,y+.12,w-.3,.16,'#23211e')+R(x+.15,y+h-.32,w-.3,.14,'#6a6e72');}
  if(kind==='arched-timber-door'){let s=box(p,x,y,w,h,p.c2,.7);
    s+=inkPath(arch(x+.5,y+.35,w-1,h-.65),.07,shade(p.c1,-.08));
    for(let i=1;i<n;i++)s+=L(x+.5+(w-1)*i/n,y+1.2,x+.5+(w-1)*i/n,y+h-.3,shade(p.c1,-.48),.045);
    for(let i=0;i<3;i++)s+=R(x+.55,y+h*(.28+i*.26),w-1.1,.17,'#333338');
    s+=C(x+w-.95,y+h*.56,.17,'#23211e')+C(x+w-.95,y+h*.56,.08,p.c2);
    return s+(lit(p)?glow(p,x,y+.4,w,1.4,2):'')+R(x-.25,y+h-.28,w+.5,.28,shade(p.c2,-.2));}
  if(kind==='fluted-panel-door'){const r=recess(p,shade(p.c1,-.5));let s=r.svg;
    s+=slats(p,r.ix+(open?r.iw*.35:0),r.iy,r.iw*(open?.65:1),r.ih,p.c1,n,true);
    s+=R(x+w*.68,y+h*.32,.13,h*.36,p.c2)+C(x+w*.68+.07,y+h*.32,.1,p.c2)+C(x+w*.68+.07,y+h*.68,.1,p.c2);
    return s+R(x-.25,y+h-.28,w+.5,.28,shade(p.c2,-.25));}
  if(kind==='barn-slider-door'){let s=box(p,x,y+.55,w,h-.55,'#efe9da',.45);
    s+=R(x+.35,y+.9,w*.42,h-1.5,'#2e2a24',.92);
    const dx=open?w*.34:0,doorX=x+w*.16+dx;
    s+=doorLeaf(p,doorX,y+.8,w*.52,h-1.35,p.c1,0);
    for(let i=1;i<n;i++)s+=L(doorX+w*.52*i/n,y+.9,doorX+w*.52*i/n,y+h-.65,shade(p.c1,-.48),.04);
    s+=inkPath(`M${f(doorX+.15)},${f(y+.95)} L${f(doorX+w*.52-.15)},${f(y+h-.7)} M${f(doorX+w*.52-.15)},${f(y+.95)} L${f(doorX+.15)},${f(y+h-.7)}`,.09);
    s+=R(x+.1,y+.28,w-.2,.18,p.c2)+C(doorX+w*.18,y+.37,.17,'#23211e')+C(doorX+w*.36,y+.37,.17,'#23211e')
      +R(doorX+w*.44,y+h*.5,.1,1,p.c2);
    return s;}
  if(kind==='louvered-entry-door'){const r=recess(p,shade(p.c1,-.5));let s=r.svg;
    s+=slats(p,r.ix,r.iy,r.iw*.62,r.ih,p.c1,n,false)+glass(p,r.ix+r.iw*.66,r.iy,r.iw*.34,r.ih,p.c2);
    if(open)s+=R(r.ix+r.iw*.18,r.iy,r.iw*.4,r.ih,'#2e2a24',.88);
    return s+C(x+w*.58,y+h*.55,.12,'#c9a86a')+R(x-.25,y+h-.28,w+.5,.28,shade(p.c1,-.2));}
  if(kind==='recessed-porch-door'){const r=recess(p,shade(p.c2,-.35));let s=r.svg;
    s+=doorLeaf(p,r.ix+r.iw*.3,r.iy+.2,r.iw*.42,r.ih-.2,p.c2,3);
    s+=glass(p,r.ix+.15,r.iy+.3,r.iw*.2,r.ih-.5,'#c3d5da')+glass(p,r.ix+r.iw*.78,r.iy+.3,r.iw*.18,r.ih-.5,'#c3d5da');
    s+=slab({...p,y:y-.2},.8,p.c2);
    if(lit(p))s+=glow(p,r.ix,r.iy+.25,r.iw,.9,n);
    s+=P([[x-.4,y+h],[x+w+.4,y+h],[x+w+.9,y+h+.55],[x-.9,y+h+.55]],'#cbb99b')+ink(x-.4,y+h,w+.8,.06,.04);
    return s;}
  // sidelight combo
  let s=box(p,x,y,w,h,p.c1,.6);const dw=w*.42,dx=x+(w-dw)/2;
  s+=doorLeaf(p,dx,y+.35,dw,h-.7,p.c1,3);
  for(let side=0;side<2;side++){const sx=side?dx+dw+.25:x+.3,sw=(w-dw)/2-.55;
    for(let i=0;i<n;i++)s+=glass(p,sx,y+.35+(h-.7)*i/n,sw,(h-.7)/n-.12,p.c2);}
  s+=R(dx+dw-.45,y+h*.42,.11,1.2,'#c9a86a');
  return s+(lit(p)?glow(p,x,y+.3,w,1.2,3):'')+R(x-.3,y+h-.3,w+.6,.3,shade(p.c1,-.2));
}

/* ---------------- BALCONIES (9) ---------------- */
const BALC=[
 ['curved-glass-balcony','Curved Glass Balcony',10,6,42,'#f2ecdd','#c9d9dc','posts','Rail posts',3,9,5,['Planted','Bare']],
 ['juliet-balcony','Juliet Balcony Rail',6,7,18,'#3a3a3e','#c3d5da','bars','Rail bars',6,20,12,['Planted','Bare']],
 ['stacked-box-balcony','Stacked Box Balcony',8.5,8,48,'#e8dcc2','#a9744f','boxes','Stacked boxes',2,4,3,['Planted','Bare']],
 ['planter-edge-balcony','Planter Edge Balcony',10,5.5,40,'#f2ecdd','#6f9163','planters','Planter count',2,7,4,['Planted','Bare']],
 ['pergola-balcony','Pergola Balcony',10,7.5,48,'#a9744f','#f2ecdd','rafters','Rafter count',4,14,8,['Planted','Bare']],
 ['corner-balcony-wrap','Corner Balcony Wrap',9,6.5,44,'#f2ecdd','#3a3a3e','posts','Rail posts',4,12,7,['Planted','Bare']],
 ['french-rail-balcony','French Rail Balcony',7,7,20,'#2e2e33','#c3d5da','scrolls','Scroll count',3,10,6,['Planted','Bare']],
 ['deep-shade-balcony','Deep Shade Balcony',10.5,8,60,'#e8dcc2','#8a5a33','fins','Shade fins',4,16,9,['Screened','Open']],
 ['bridge-balcony','Bridge Balcony Link',11,5,36,'#3a3a3e','#c9d9dc','cables','Cable lines',2,7,4,['Planted','Bare']],
];
function balcBase(p,railStyle='glass',n=8){
  const r=recess(p,shade(p.c2,-.45));let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih*.78,'#c3d5da');
  // v2.3: railing height scales with element height (fixed 3.1 crushed
  // every G+3/G+4 preset balcony, where a floor row is only ~4 units)
  const railH=Math.min(2.75,p.h*.40), ry=p.y+p.h-railH-.35;
  s+=P([[p.x,p.y+p.h],[p.x+p.w,p.y+p.h],[r.ix+r.iw,r.iy+r.ih],[r.ix,r.iy+r.ih]],'#cbb99b');
  s+=rail(p,p.x+.25,ry,p.w-.5,railH,railStyle,n);
  s+=slab({...p,y:p.y+p.h-.5},.55,p.c2);
  if(planted(p))s+=foliage(p.x+.35,ry-.3,p.w-.7,.55,'#6f9163',41,.8);
  return s;
}
function drawBalc(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'posts',5);
  if(kind==='curved-glass-balcony'){let s=balcBase(p,'glass',n);
    s+=inkPath(`M${f(x+.2)},${f(y+h-Math.min(3,h*.45))} Q${f(x+w/2)},${f(y+h-Math.min(3.75,h*.56))} ${f(x+w-.2)},${f(y+h-Math.min(3,h*.45))}`,.1,'none')
      +inkPath(`M${f(x+.2)},${f(y+h-.35)} Q${f(x+w/2)},${f(y+h+.25)} ${f(x+w-.2)},${f(y+h-.35)} L${f(x+w-.2)},${f(y+h)} L${f(x+.2)},${f(y+h)} Z`,.06,mute(p.c1,.08));
    return s;}
  if(kind==='juliet-balcony'){let s=glassBox(p,x+w*.18,y,w*.64,h-1.1,p.c2,2,2);
    const rh=Math.min(3.1,h*.42);
    s+=rail(p,x+.15,y+h-rh-.3,w-.3,rh,'bars',n)+slab({...p,y:y+h-.35},.4,p.c1);
    if(planted(p))s+=foliage(x+.4,y+h-rh-.6,w-.8,.5,'#6f9163',43,.75);
    return s;}
  if(kind==='stacked-box-balcony'){let s='';const bh=h/n;
    for(let i=0;i<n;i++){const bx=x+(i%2)*w*.14,bw=w*.86,by=y+i*bh;
      s+=box(p,bx,by,bw,bh-.25,i%2?p.c2:p.c1,.9)+glass(p,bx+.45,by+.4,bw-.9,bh-1.15,'#c3d5da')
        +rail(p,bx+.3,by+bh-1.55,bw-.6,1.15,'glass',6);
      if(planted(p))s+=foliage(bx+.4,by+bh-1.8,bw-.8,.5,'#6f9163',47+i,.65);}
    return s;}
  if(kind==='planter-edge-balcony'){let s=balcBase(p,'bars',12);
    for(let i=0;i<n;i++){const px=x+.4+(w-.8)*i/n,pw=(w-.8)/n-.18;
      s+=P([[px,y+h-1.15],[px+pw,y+h-1.15],[px+pw-.16,y+h-.25],[px+.16,y+h-.25]],shade(p.c2,-.25))
        +(planted(p)?foliage(px,y+h-1.75,pw,.8,'#6f9163',53+i,.7):'');}
    return s;}
  if(kind==='pergola-balcony'){let s=balcBase(p,'glass',8);
    for(let i=0;i<n;i++){const rx=x+.3+(w-.6)*i/Math.max(1,n-1);
      s+=P([[rx,y+.55],[rx+.34,y+.08],[rx+.34,y-.32],[rx,y+.12]],shade(p.c1,-.18));}
    s+=R(x+.1,y+.42,w-.2,.3,shade(p.c1,-.3))+R(x+.25,y+.72,.28,Math.max(.5,h-Math.min(3.6,h*.55)),shade(p.c1,-.2))+R(x+w-.53,y+.72,.28,Math.max(.5,h-Math.min(3.6,h*.55)),shade(p.c1,-.2));
    return s;}
  if(kind==='corner-balcony-wrap'){const d=ret(p.depth);let s=balcBase(p,'glass',n);
    const rh=Math.min(3.1,h*.45);
    s+=P([[x+w,y+h-rh],[x+w+d*.8,y+h-rh-.55],[x+w+d*.8,y+h-.55],[x+w,y+h]],'#b9c8cc',.55)
      +P([[x+w,y+h],[x+w+d*.8,y+h-.55],[x+w+d*.8,y+h],[x+w,y+h]],shade(p.c1,-.3));
    for(let i=0;i<4;i++)s+=L(x+w+d*.8*i/3,y+h-rh-d*.55*i/3,x+w+d*.8*i/3,y+h-d*.55*i/3,'#3c3c40',.07);
    return s;}
  if(kind==='french-rail-balcony'){let s=glassBox(p,x+w*.16,y,w*.68,h-1,p.c2,2,2);
    const rh=Math.min(2.9,h*.42),ry=y+h-rh-.3;
    s+=R(x+.2,ry,w-.4,.16,p.c1)+R(x+.2,ry+rh-.16,w-.4,.16,p.c1);
    for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
      s+=`<path d="M${f(cx-.32)},${f(ry+rh-.2)} q.32,${f(-rh*.42)} 0,${f(-rh*.84)} q-.32,${f(rh*.42)} 0,${f(rh*.84)} M${f(cx-.32)},${f(ry+rh*.5)} q.64,-.35 .64,0" stroke="${p.c1}" stroke-width=".055" fill="none"/>`
        +C(cx,ry+rh*.5,.09,p.c1);}
    if(planted(p))s+=foliage(x+.4,ry-.35,w-.8,.5,'#6f9163',59,.7);
    return s+slab({...p,y:y+h-.32},.38,p.c1);}
  if(kind==='deep-shade-balcony'){let s=balcBase(p,'glass',8);
    if(p.state==='Screened')s+=slats(p,x+w*.58,y+.45,w*.38,Math.max(.6,h-Math.min(3.4,h*.55)),p.c2,n,true);
    s+=slab({...p,y:y-.15},.95,p.c2);
    for(let i=0;i<5;i++)s+=C(x+w*(.14+i*.18),y+.72,.09,'#ffe2ae');
    return s;}
  // bridge balcony
  const rh=Math.min(2.75,h*.40);
  let s=box(p,x,y+h-1.15,w,1.15,p.c1,.8)+rail(p,x+.2,y+h-rh-1.15,w-.4,rh,'cable',n);
  s+=P([[x+.5,y+h],[x+1.5,y+h],[x+w*.42,y+h+1.15],[x+w*.42-.8,y+h+1.15]],shade(p.c1,-.4))
    +P([[x+w-.5,y+h],[x+w-1.5,y+h],[x+w*.58,y+h+1.15],[x+w*.58+.8,y+h+1.15]],shade(p.c1,-.4));
  s+=glass(p,x+.3,y,w*.2,Math.max(.5,h-rh-1.15),p.c2)+glass(p,x+w*.7,y,w*.2,Math.max(.5,h-rh-1.15),p.c2);
  if(planted(p))s+=foliage(x+w*.3,y+h-rh-1.5,w*.4,.5,'#6f9163',61,.7);
  return s;
}

/* ---------------- STRUCTURAL & PROJECTIONS (8) ---------------- */
const STRUCT=[
 ['pilotis-column-row','Pilotis Column Row',11,8,36,'#e8dcc2','#3a3a3e','columns','Column count',3,8,5,['Open','Glazed']],
 ['diagonal-brace-frame','Diagonal Brace Frame',9,10,24,'#3a3a3e','#c3d5da','braces','Brace bays',1,4,2,['Glazed','Solid']],
 ['cantilever-beam-band','Cantilever Beam Band',12,3.2,54,'#4a4a4e','#a9744f','beams','Beam ends',3,10,6,['Lit','Unlit']],
 ['double-height-void','Double-Height Void Frame',8,13,54,'#f2ecdd','#c3d5da','mullions','Mullion count',1,6,3,['Glazed','Curtained']],
 ['stair-core-tower','Stair Core Tower',5.5,13,36,'#d8cbb2','#3a3a3e','flights','Stair flights',3,8,5,['Lit','Unlit']],
 ['buttress-fin-wall','Buttress Fin Wall',9,10,42,'#e8dcc2','#8a5a33','fins','Buttress fins',2,7,4,['Open','Screened']],
 ['arch-arcade-bay','Arch Arcade Bay',11,8,42,'#f2ecdd','#a9744f','arches','Arch count',2,6,3,['Open','Glazed']],
 ['exposed-frame-grid','Exposed Frame Grid',10,10,20,'#3a3a3e','#e8dcc2','bays','Frame bays',2,6,3,['Glazed','Solid']],
];
function drawStruct(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'bays',3);
  if(kind==='pilotis-column-row'){let s=slab({...p,y:y},.9,p.c2);
    if(p.state==='Glazed')s+=glass(p,x+.4,y+1,w-.8,h-1.6,'#c3d5da');
    for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
      s+=P([[cx-.3,y+h],[cx+.3,y+h],[cx+.2,y+.9],[cx-.2,y+.9]],mute(p.c1,.05))
        +P([[cx+.3,y+h],[cx+.58,y+h-.3],[cx+.45,y+.65],[cx+.2,y+.9]],shade(p.c1,-.38))
        +R(cx-.42,y+h-.22,.84,.22,shade(p.c1,-.25))+ink(cx-.3,y+.9,.6,h-.9,.05);}
    return s+R(x-.3,y+h-.12,w+.6,.12,'#8a7a63');}
  if(kind==='diagonal-brace-frame'){let s=p.state==='Solid'?box(p,x,y,w,h,p.c2,.6):glassBox(p,x,y,w,h,p.c2,n,2);
    const bw=w/n;for(let i=0;i<n;i++){const bx=x+bw*i;
      s+=inkPath(`M${f(bx+.18)},${f(y+h-.18)} L${f(bx+bw-.18)},${f(y+.18)} M${f(bx+.18)},${f(y+.18)} L${f(bx+bw-.18)},${f(y+h-.18)}`,.17,'none')
        +C(bx+bw/2,y+h/2,.17,p.c1);}
    return s;}
  if(kind==='cantilever-beam-band'){let s=slab({...p,y:y+.55},1.05,p.c2);
    for(let i=0;i<n;i++){const bx=x+w*(i+.5)/n;
      s+=P([[bx-.2,y+h],[bx+.2,y+h],[bx+.2,y+1.55],[bx-.2,y+1.55]],shade(p.c1,-.28))
        +P([[bx+.2,y+h],[bx+.62,y+h-.42],[bx+.62,y+1.15],[bx+.2,y+1.55]],shade(p.c1,-.5));}
    if(lit(p))s+=glow(p,x,y+1.75,w,.7,Math.min(6,n));
    return s;}
  if(kind==='double-height-void'){const r=recess(p,shade(p.c2,-.4));let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih,p.c2);
    for(let i=1;i<=n;i++)s+=L(r.ix+r.iw*i/(n+1),r.iy,r.ix+r.iw*i/(n+1),r.iy+r.ih,shade(p.c1,-.45),.1);
    s+=L(r.ix,r.iy+r.ih/2,r.ix+r.iw,r.iy+r.ih/2,shade(p.c1,-.45),.1);
    // stair hint inside void
    for(let i=0;i<7;i++)s+=R(r.ix+.35+i*(r.iw-.7)/7,r.iy+r.ih-.35-i*.32,(r.iw-.7)/7,.14,'#8a7a63');
    if(p.state==='Curtained')for(let i=0;i<8;i++)s+=L(r.ix+.5+i*(r.iw-1)/7,r.iy+.2,r.ix+.55+i*(r.iw-1)/7,r.iy+r.ih-.2,'#fff',.15,.45);
    return s+slab({...p,y:y-.18},.75,p.c1);}
  if(kind==='stair-core-tower'){let s=box(p,x,y,w,h,p.c1,.9);
    const fh=h/n;for(let i=0;i<n;i++){const fy=y+i*fh,dir=i%2?1:-1;
      for(let st=0;st<5;st++){const sx=dir>0?x+.55+st*(w-1.1)/5:x+w-.55-(st+1)*(w-1.1)/5;
        s+=R(sx,fy+fh-.42-st*(fh-.7)/5,(w-1.1)/5,.15,shade(p.c2,-.05));}
      s+=glass(p,x+w*.36,fy+.28,w*.28,Math.max(.7,fh-.75),'#c3d5da');}
    if(lit(p))s+=glow(p,x,y+h*.42,w,1,2);
    return s+slab({...p,y:y-.15},.6,p.c2);}
  if(kind==='buttress-fin-wall'){let s=p.state==='Screened'?slats(p,x,y,w,h,p.c2,14,true):glassBox(p,x,y,w,h,'#c3d5da',3,2);
    for(let i=0;i<n;i++){const fx=x+w*(i+.5)/n;
      s+=P([[fx-.34,y+h],[fx+.34,y+h],[fx+.2,y+.35],[fx-.2,y+.35]],mute(p.c1,.02))
        +P([[fx+.34,y+h],[fx+1.05,y+h-.75],[fx+.85,y-.05],[fx+.2,y+.35]],shade(p.c1,-.4))
        +ink(fx-.34,y+.35,.68,h-.35,.05);}
    return s;}
  if(kind==='arch-arcade-bay'){let s=box(p,x,y,w,h,p.c1,.8);const aw=(w-.8)/n;
    for(let i=0;i<n;i++){const ax=x+.4+aw*i+.14,aww=aw-.28;
      s+=inkPath(arch(ax,y+.75,aww,h-1.05),.07,p.state==='Glazed'?'#b9cdd2':'#4a4238');
      if(p.state==='Glazed')s+=L(ax+aww/2,y+1.4,ax+aww/2,y+h-.3,shade(p.c1,-.45),.07);
      else s+=foliage(ax+.15,y+h-1.15,aww-.3,.85,'#6f9163',67+i,.7);}
    return s+slab({...p,y:y-.12},.65,p.c2);}
  // exposed frame grid
  let s=p.state==='Solid'?box(p,x,y,w,h,p.c2,.55):glassBox(p,x,y,w,h,'#c3d5da',n,3);
  for(let i=0;i<=n;i++)s+=R(x+w*i/n-.13,y,.26,h,p.c1)+R(x+w*i/n-.13,y,.08,h,shade(p.c1,.4),.8);
  for(let i=0;i<=3;i++)s+=R(x,y+h*i/3-.13,w,.26,p.c1);
  for(let i=0;i<n;i++)for(let j=0;j<3;j++)s+=C(x+w*i/n,y+h*j/3,.11,'#c9a86a');
  return s;
}

/* ---------------- CLADDING & PANELS (9) ---------------- */
const CLAD=[
 ['terracotta-baguette','Terracotta Baguette Screen',7,9,12,'#b56545','#c3d5da','baguettes','Baguette count',5,20,11,['Screen','Open']],
 ['fluted-stone-panels','Fluted Stone Panels',7,9,8,'#d3c3a5','#8a7a63','flutes','Flute count',5,20,12,['Fluted','Smooth']],
 ['herringbone-brick','Herringbone Brick Field',8,8,6,'#a85f36','#7a4a2c','rows','Herringbone rows',4,14,8,['Herringbone','Stacked']],
 ['corten-perforated','Corten Perforated Panel',7,9,10,'#9a5a36','#c3d5da','holes','Hole density',3,9,5,['Perforated','Solid']],
 ['timber-batten-wall','Timber Batten Wall',8,9,10,'#a9744f','#3a3a3e','battens','Batten count',6,24,14,['Vertical','Horizontal']],
 ['mosaic-tile-band','Mosaic Tile Band',10,4.5,6,'#7fa8ba','#e8dcc2','tiles','Tile density',5,16,10,['Mosaic','Plain']],
 ['board-formed-concrete','Board-Formed Concrete',8,9,8,'#b9bcc0','#6e7276','boards','Board rows',4,14,8,['Boarded','Smooth']],
 ['aluminium-louvre-cladding','Aluminium Louvre Cladding',8,9,12,'#8a9296','#3a3a3e','louvres','Louvre count',6,24,14,['Angled','Flat']],
 ['jaali-block-wall','Jaali Block Wall',8,9,10,'#e8dcc2','#6f9163','blocks','Jaali density',3,8,5,['Open','Planted']],
];
function drawClad(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'rows',8);
  if(kind==='terracotta-baguette'){let s=glass(p,x,y,w,h,p.c2);
    if(p.state!=='Open')for(let i=0;i<n;i++){const bx=x+w*i/n,bw=w/n*.58;
      s+=R(bx,y,bw,h,mute(p.c1,.04))+R(bx,y,bw*.34,h,shade(p.c1,.32),.75)+L(bx+bw,y,bx+bw,y+h,INK,.035,.6);}
    return s+ink(x,y,w,h,.065)+R(x,y,w,.24,'#3a3a3e')+R(x,y+h-.24,w,.24,'#3a3a3e');}
  if(kind==='fluted-stone-panels'){let s=box(p,x,y,w,h,p.c1,.5);
    if(p.state==='Fluted')for(let i=0;i<n;i++){const fx=x+.3+(w-.6)*i/n;
      s+=R(fx,y+.3,(w-.6)/n*.42,h-.6,shade(p.c1,-.34),.8)+R(fx+(w-.6)/n*.42,y+.3,(w-.6)/n*.2,h-.6,shade(p.c1,.36),.8);}
    else s+=patternFill('stone',x+.25,y+.25,w-.5,h-.5,p.c1,p.id+'st',.9);
    for(let i=1;i<3;i++)s+=L(x+.25,y+h*i/3,x+w-.25,y+h*i/3,shade(p.c2,-.3),.06);
    return s;}
  if(kind==='herringbone-brick'){let s=box(p,x,y,w,h,p.c1,.45);
    if(p.state==='Stacked')s+=patternFill('brick',x+.22,y+.22,w-.44,h-.44,p.c1,p.id+'br',.95);
    else{const bh=(h-.5)/n,bw=bh*2.1;
      for(let rI=0;rI<n;rI++)for(let cI=-1;cI<w/bw+1;cI++){const bx=x+.25+cI*bw+(rI%2?bw/2:0),by=y+.25+rI*bh;
        s+=P([[bx,by+bh],[bx+bw*.5,by],[bx+bw,by+bh]],shade(p.c1,(rI+cI)%2?-.16:.1),.92)
          +inkPath(`M${f(bx)},${f(by+bh)} L${f(bx+bw*.5)},${f(by)} L${f(bx+bw)},${f(by+bh)}`,.032);}}
    return s;}
  if(kind==='corten-perforated'){let s=glass(p,x,y,w,h,p.c2)+R(x,y,w,h,mute(p.c1,.03),p.state==='Solid'?.97:.9);
    if(p.state!=='Solid'){const cw=(w-.6)/n,rows=Math.max(3,Math.round(n*h/w));
      for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++){const cx=x+.3+cw*(cI+.5),cy=y+.3+(h-.6)*(rI+.5)/rows;
        s+=C(cx,cy,Math.min(cw,(h-.6)/rows)*.3,'#3c3a36',.92)+C(cx-.05,cy-.05,Math.min(cw,(h-.6)/rows)*.16,'#9fc6d8',.55);}}
    for(let i=0;i<5;i++)s+=R(x+w*(.12+i*.19),y+.25,.09,h-.5,shade(p.c1,-.45),.55);
    return s+ink(x,y,w,h,.065);}
  if(kind==='timber-batten-wall'){let s=box(p,x,y,w,h,'#efe9da',.5);
    s+=slats(p,x+.25,y+.25,w-.5,h-.5,p.c1,n,p.state==='Vertical');
    return s+R(x+.25,y+h*.48,w-.5,.14,p.c2);}
  if(kind==='mosaic-tile-band'){let s=box(p,x,y,w,h,p.c2,.5);const cols=['#7fa8ba','#a8c8d4','#e8dcc2','#c9a86a','#6f9163','#b56545'];
    if(p.state==='Mosaic'){const cw=(w-.5)/n,rows=Math.max(2,Math.round(n*h/w));
      for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++)
        s+=R(x+.25+cw*cI+.03,y+.25+(h-.5)*rI/rows+.03,cw-.06,(h-.5)/rows-.06,cols[(rI*3+cI*7)%6],.94);}
    else s+=wash(x+.25,y+.25,w-.5,h-.5,p.c1,p.id+'mo');
    return s;}
  if(kind==='board-formed-concrete'){let s=box(p,x,y,w,h,p.c1,.55);
    if(p.state==='Boarded'){const bh=(h-.5)/n;
      for(let i=0;i<n;i++){const by=y+.25+i*bh;
        s+=R(x+.25,by,w-.5,bh*.9,mute(p.c1,i%2?.16:.02),.9)+L(x+.3,by+bh*.45,x+w-.3,by+bh*.42,shade(p.c2,-.25),.025,.55);
        s+=C(x+w*.16,by+bh*.45,.075,shade(p.c2,-.4))+C(x+w*.84,by+bh*.45,.075,shade(p.c2,-.4));}}
    else s+=patternFill('concrete',x+.25,y+.25,w-.5,h-.5,p.c1,p.id+'cf',.95);
    return s;}
  if(kind==='aluminium-louvre-cladding'){let s=glass(p,x,y,w,h,'#c3d5da');
    const lh=h/n;for(let i=0;i<n;i++){const ly=y+i*lh,ang=p.state==='Angled'?.55:.12;
      s+=P([[x+.15,ly+lh*.15],[x+w-.15,ly+lh*.15-ang*.3],[x+w-.15,ly+lh*.72-ang*.3],[x+.15,ly+lh*.72]],mute(p.c1,.02))
        +L(x+.15,ly+lh*.15,x+w-.15,ly+lh*.15-ang*.3,shade(p.c1,.42),.05);}
    return s+ink(x,y,w,h,.065)+R(x,y,.2,h,p.c2)+R(x+w-.2,y,.2,h,p.c2);}
  // jaali block
  let s=box(p,x,y,w,h,p.c1,.55);const cw=(w-.6)/n,rows=Math.max(3,Math.round(n*h/w));
  for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++){const cx=x+.3+cw*(cI+.5),cy=y+.3+(h-.6)*(rI+.5)/rows,rr=Math.min(cw,(h-.6)/rows)*.36;
    s+=P([[cx,cy-rr],[cx+rr,cy],[cx,cy+rr],[cx-rr,cy]],'#4a4a42',.9)
      +C(cx,cy,rr*.42,'#7d8b74',.9)
      +inkPath(`M${f(cx)},${f(cy-rr*1.25)} L${f(cx+rr*1.25)},${f(cy)} L${f(cx)},${f(cy+rr*1.25)} L${f(cx-rr*1.25)},${f(cy)} Z`,.035);}
  if(planted(p))s+=foliage(x+.3,y+h-.75,w-.6,.6,'#6f9163',71,.8);
  return s;
}

/* ---------------- EXTRAS (7) ---------------- */
const EXTRA=[
 ['wall-lantern-pair','Wall Lantern Pair',5,3.5,12,'#3a3a3e','#ffe2ae','lanterns','Lantern count',1,5,2,['Lit','Unlit']],
 ['name-plate-monolith','Name Plate Monolith',3.2,6,18,'#3a3a3e','#c9a86a','lines','Text lines',1,5,3,['Lit','Unlit']],
 ['mailbox-niche','Mailbox Niche Wall',5,5,14,'#e8dcc2','#a9744f','boxes','Mailbox count',1,6,3,['Closed','Open']],
 ['house-number-totem','House Number Totem',2.6,7,16,'#2e2e33','#ff2e88','digits','Digit size',.6,1.6,.05,1,['Lit','Unlit']],
 ['outdoor-shower-screen','Outdoor Shower Screen',5,8,24,'#a9744f','#7fa8ba','slats','Screen slats',5,18,10,['Screened','Open']],
 ['bench-planter','Bench Planter Combo',9,3.2,24,'#cbb99b','#6f9163','plants','Plant clusters',1,6,3,['Planted','Bare']],
 ['rain-chain-feature','Rain Chain Feature',3.4,10,10,'#6e7276','#7fa8ba','cups','Chain cups',4,16,9,['Flowing','Dry']],
];
function drawExtra(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'count',3);
  if(kind==='wall-lantern-pair'){let s=box(p,x,y,w,h,'#efe9da',.4);
    for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
      s+=R(cx-.3,y+.55,.6,1.15,p.c1)+R(cx-.2,y+.68,.4,.9,lit(p)?'#ffe2ae':'#c3d5da',lit(p)?1:.75)
        +P([[cx-.42,y+.55],[cx+.42,y+.55],[cx,y+.12]],p.c1)+L(cx,y+1.7,cx,y+h-.35,shade(p.c1,-.2),.05);
      if(lit(p))s+=C(cx,y+1.12,.75,'#ffe2ae',.3);}
    return s;}
  if(kind==='name-plate-monolith'){let s=box(p,x,y,w,h,p.c1,1);
    s+=R(x+.35,y+.5,w-.7,1.15,'none')+ink(x+.35,y+.5,w-.7,1.15,.05);
    s+=`<text x="${f(x+w/2)}" y="${f(y+1.28)}" text-anchor="middle" font-size=".62" font-weight="700" fill="${p.c2}" font-family="Georgia,serif">YORK</text>`;
    for(let i=0;i<n;i++)s+=R(x+.55,y+2.05+i*.62,w-1.1,.17,p.c2,.85);
    if(lit(p))s+=glow(p,x,y+h-1.3,w,.8,2);
    return s+R(x-.3,y+h-.3,w+.6,.3,shade(p.c1,-.3));}
  if(kind==='mailbox-niche'){let s=box(p,x,y,w,h,p.c1,.7);const cols=Math.min(n,3),rows=Math.ceil(n/cols);
    for(let i=0;i<n;i++){const bx=x+.4+(w-.8)*(i%cols)/cols,bw=(w-.8)/cols-.18,by=y+.45+(h-1)*Math.floor(i/cols)/rows,bh=(h-1)/rows-.2;
      s+=R(bx,by,bw,bh,shade(p.c2,-.08))+ink(bx,by,bw,bh,.05)+R(bx+.15,by+.18,bw-.3,.13,'#23211e')
        +C(bx+bw/2,by+bh-.32,.09,'#c9a86a');
      if(p.state==='Open'&&i===0)s+=P([[bx,by+bh],[bx+bw,by+bh],[bx+bw+.35,by+bh+.5],[bx+.35,by+bh+.5]],shade(p.c2,-.35));}
    return s;}
  if(kind==='house-number-totem'){const sc=dynV(p,'digits',1);let s=box(p,x,y,w,h,p.c1,1);
    s+=`<text x="${f(x+w/2)}" y="${f(y+h*.48)}" text-anchor="middle" font-size="${f(1.55*sc)}" font-weight="800" fill="${p.c2}" font-family="Inter,sans-serif">27</text>`;
    s+=R(x+.4,y+h*.58,w-.8,.14,p.c2)+R(x+.55,y+h*.68,w-1.1,.11,'#e8dcc2',.8);
    if(lit(p))s+=C(x+w/2,y+h*.4,1.15,p.c2,.22)+glow(p,x,y+h-1.2,w,.7,1);
    return s+R(x-.3,y+h-.3,w+.6,.3,shade(p.c1,-.3));}
  if(kind==='outdoor-shower-screen'){let s=box(p,x,y,w,h,'#e8f0ee',.5);
    s+=C(x+w*.5,y+.75,.34,'#9fc6d8')+L(x+w*.5,y+.35,x+w*.5,y+.75,'#6e7276',.09);
    if(p.state!=='Open')s+=slats(p,x+.25,y+1.35,w-.5,h-1.7,p.c1,n,true);
    else for(let i=0;i<7;i++)s+=L(x+w*(.3+i*.07),y+1.15,x+w*(.28+i*.07),y+h-.7,'#7fa8ba',.035,.75);
    return s+R(x+.3,y+h-.42,w-.6,.28,'#b9c8cc');}
  if(kind==='bench-planter'){let s=P([[x,y+h],[x+w,y+h],[x+w+.45,y+h+.45],[x+.45,y+h+.45]],'#3c3a36',.2);
    s+=box(p,x,y+.85,w*.62,h-.85,p.c1,.8);
    for(let i=0;i<4;i++)s+=R(x+.25,y+1.05+i*.42,w*.62-.5,.24,mute('#a9744f',.05));
    s+=box(p,x+w*.66,y+.45,w*.34,h-.45,shade(p.c1,-.15),.8);
    if(planted(p))for(let i=0;i<n;i++)s+=foliage(x+w*.68+(w*.3)*i/n,y-.15,w*.3/n+.35,.95,'#6f9163',73+i,.75);
    return s;}
  // rain chain
  let s=R(x,y,w,.34,p.c1)+ink(x,y,w,.34,.05)+P([[x+.25,y+.34],[x+w-.25,y+.34],[x+w*.62,y+.95],[x+w*.38,y+.95]],shade(p.c1,-.25));
  for(let i=0;i<n;i++){const cy=y+1.15+(h-1.9)*i/Math.max(1,n-1);
    s+=P([[x+w/2-.42,cy],[x+w/2+.42,cy],[x+w/2+.24,cy+.42],[x+w/2-.24,cy+.42]],mute(p.c1,.05))
      +L(x+w/2,cy+.42,x+w/2,cy+.72,p.c1,.045);}
  if(p.state==='Flowing')for(let i=0;i<9;i++)s+=L(x+w/2-.55+(i%3)*.5,y+1.2+i*(h-2.2)/8,x+w/2-.55+(i%3)*.5,y+1.55+i*(h-2.2)/8,p.c2,.04,.8);
  return s+`<ellipse cx="${f(x+w/2)}" cy="${f(y+h-.18)}" rx="${f(w*.36)}" ry=".2" fill="${p.c2}" opacity=".65"/>`;
}

/* ---------------- GATES & COMPOUND (7) ---------------- */
const GATE=[
 ['sliding-slat-gate','Sliding Slat Gate',11,6.5,14,'#a9744f','#3a3a3e','slats','Gate slats',6,24,14,['Closed','Open']],
 ['arched-pedestrian-gate','Arched Pedestrian Gate',5,8,18,'#3a3a3e','#c9a86a','bars','Gate bars',4,14,8,['Closed','Open']],
 ['compound-wall-piers','Compound Wall with Piers',12,5,20,'#e8dcc2','#a9744f','piers','Pier count',2,7,4,['Lit','Unlit']],
 ['laser-cut-gate','Laser-Cut Pattern Gate',10,6.5,10,'#4a4a4e','#c9a86a','pattern','Pattern density',3,9,5,['Closed','Open']],
 ['folding-gate','Folding Panel Gate',10,6.5,16,'#6e6252','#c3d5da','panels','Folding panels',3,7,4,['Closed','Open']],
 ['low-hedge-compound','Low Hedge Compound Edge',12,3.6,18,'#6f9163','#e8dcc2','hedges','Hedge mounds',3,9,5,['Planted','Bare']],
 ['gate-canopy-light','Gate Canopy with Lights',9,4.2,36,'#3a3a3e','#ffe2ae','lights','Canopy lights',2,7,4,['Lit','Unlit']],
];
function drawGate(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'slats',6),open=p.state==='Open';
  if(kind==='sliding-slat-gate'){let s=R(x,y+h-.25,w,.25,'#6e7276')+R(x,y,w,.28,p.c2);
    const gw=w*(open?.52:.94),gx=x+(open?w*.42:.03);
    s+=slats(p,gx,y+.35,gw,h-.75,p.c1,n,true)+R(gx,y+h*.48,gw,.2,p.c2);
    s+=C(gx+gw*.16,y+h-.42,.24,'#23211e')+C(gx+gw*.84,y+h-.42,.24,'#23211e');
    if(open)s+=R(x+.25,y+.6,w*.36,h-1.1,'#4a4238',.35);
    return s;}
  if(kind==='arched-pedestrian-gate'){let s=box(p,x-.35,y+.8,.65,h-.8,'#e8dcc2',.8)+box(p,x+w-.3,y+.8,.65,h-.8,'#e8dcc2',.8);
    s+=inkPath(arch(x+.45,y+.25,w-.9,h-.55),.09,'none');
    for(let i=0;i<n;i++){const bx=x+.65+(w-1.3)*(i+.5)/n;
      s+=L(bx,y+1.05,bx,y+h-.35,p.c1,.07)+C(bx,y+.92,.1,p.c2);}
    s+=R(x+.45,y+h*.52,w-.9,.16,p.c1)+C(x+w-.85,y+h*.58,.13,p.c2);
    if(open)s+=P([[x+.45,y+h-.3],[x+w*.62,y+h-.3],[x+w*.5,y+h+.35],[x+.2,y+h+.35]],'#3c3a36',.25);
    return s+C(x,y+.55,.22,p.c2)+C(x+w,y+.55,.22,p.c2);}
  if(kind==='compound-wall-piers'){let s=box(p,x,y+1.1,w,h-1.1,p.c1,.55)+patternFill('stone',x+.2,y+1.35,w-.4,h-1.7,p.c1,p.id+'cw',.75);
    for(let i=0;i<n;i++){const px=x+w*(i+.5)/n;
      s+=box(p,px-.42,y+.45,.84,h-.45,shade(p.c1,-.08),.9)+P([[px-.58,y+.45],[px+.58,y+.45],[px,y-.15]],p.c2)
        +R(px-.24,y+1.15,.48,.62,lit(p)?'#ffe2ae':'#c3d5da');
      if(lit(p))s+=C(px,y+1.46,.62,'#ffe2ae',.3);}
    return s+foliage(x+.25,y+h-1.15,w-.5,.85,'#6f9163',79,.75);}
  if(kind==='laser-cut-gate'){let s=R(x,y,w,.3,p.c1)+R(x,y+h-.3,w,.3,p.c1);
    const gw=w*(open?.55:.96),gx=x+(open?w*.4:.02);
    s+=R(gx,y+.3,gw,h-.6,mute(p.c1,.03));
    const cw=gw/n,rows=Math.max(2,Math.round(n*h/w));
    for(let rI=0;rI<rows;rI++)for(let cI=0;cI<n;cI++){const cx=gx+cw*(cI+.5),cy=y+.3+(h-.6)*(rI+.5)/rows,rr=Math.min(cw,(h-.6)/rows)*.34;
      s+=P([[cx,cy-rr],[cx+rr,cy],[cx,cy+rr],[cx-rr,cy]],'#efe9da',.92)+C(cx,cy,rr*.38,p.c2);}
    return s+ink(gx,y+.3,gw,h-.6,.06)+C(gx+gw-.55,y+h*.52,.13,p.c2);}
  if(kind==='folding-gate'){let s=R(x,y,w,.28,p.c1);
    const pw=w/n;for(let i=0;i<n;i++){const fold=open?(i%2?.42:.78):.96,px=x+pw*i+(open?pw*.12*i:0);
      s+=box(p,px+.06,y+.4,pw*fold,h-.75,i%2?p.c2:p.c1,.65)
        +slats(p,px+.22,y+.65,Math.max(.3,pw*fold-.32),h-1.25,i%2?p.c1:p.c2,7,false);}
    return s+R(x,y+h-.28,w,.28,'#6e7276');}
  if(kind==='low-hedge-compound'){let s=box(p,x,y+h-1.25,w,1.25,p.c2,.6);
    if(planted(p))for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
      s+=foliage(cx-w/n*.55,y-.25,w/n*1.1,h-1.15,'#6f9163',83+i,.95);}
    else for(let i=0;i<n;i++)s+=R(x+w*(i+.5)/n-.09,y+.45,.18,h-1.65,'#8a7a63');
    return s+R(x-.2,y+h-.22,w+.4,.22,'#8a7a63');}
  // gate canopy
  let s=slab({...p,y:y+.55},.85,p.c1)+R(x+.35,y+1.4,.34,h-1.4,p.c1)+R(x+w-.69,y+1.4,.34,h-1.4,p.c1);
  for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n;
    s+=R(cx-.16,y+1.42,.32,.22,'#23211e')+C(cx,y+1.68,.1,lit(p)?'#fff3cf':'#c3d5da');
    if(lit(p))s+=P([[cx-.16,y+1.72],[cx+.16,y+1.72],[cx+.75,y+h],[cx-.75,y+h]],'#ffe2ae',.2);}
  return s+foliage(x+.6,y+h-.75,2.2,.7,'#6f9163',89,.7)+foliage(x+w-2.8,y+h-.75,2.2,.7,'#6f9163',91,.7);
}

/* ---------------- ROOF & TERRACE (6) ---------------- */
const ROOF=[
 ['sloped-tile-roof','Sloped Tile Roof Cap',12,4.5,36,'#a85f36','#7a4a2c','tiles','Tile rows',3,10,6,['Tiled','Metal']],
 ['skylight-ridge','Skylight Ridge Strip',10,3.4,24,'#3a3a3e','#c3d5da','panes','Skylight panes',2,8,5,['Glazed','Lit']],
 ['solar-panel-array','Solar Panel Array',11,4.8,18,'#2e4a66','#7fa8ba','panels','Panel count',2,8,4,['Angled','Flat']],
 ['roof-garden-deck','Roof Garden Deck',11,4.6,30,'#a9744f','#6f9163','planters','Planter count',2,7,4,['Planted','Bare']],
 ['water-tank-screen','Water Tank Screen',6.5,6,24,'#e8dcc2','#6e7276','slats','Screen slats',5,18,10,['Screened','Open']],
 ['terrace-shade-sail','Terrace Shade Sail',10,5,30,'#f2ecdd','#ff2e88','sails','Sail count',1,4,2,['Open','Folded']],
];
function drawRoof(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'rows',5);
  if(kind==='sloped-tile-roof'){let s=P([[x,y+h],[x+w*.5,y+.25],[x+w,y+h]],mute(p.c1,.05))
      +P([[x+w*.5,y+.25],[x+w,y+h],[x+w+.65,y+h-.55],[x+w*.5+.65,y-.3]],shade(p.c1,-.38));
    if(p.state==='Tiled')for(let i=1;i<n;i++){const t=i/n;
      s+=L(x+w*.5*t,y+h-(h-.25)*t,x+w-w*.5*t,y+h-(h-.25)*t,shade(p.c2,-.15),.045,.8);
      for(let j=0;j<Math.round(10*t);j++)s+=L(x+w*(.5-.5*t)+w*t*j/Math.max(1,Math.round(10*t)),y+h-(h-.25)*t,
        x+w*(.5-.5*t)+w*t*j/Math.max(1,Math.round(10*t))-.12,y+h-(h-.25)*t+.32,shade(p.c2,-.2),.03,.65);}
    else for(let i=0;i<9;i++)s+=L(x+w*.5,y+.3,x+w*i/8,y+h,shade(p.c2,-.25),.04,.7);
    return s+inkPath(`M${f(x)},${f(y+h)} L${f(x+w/2)},${f(y+.25)} L${f(x+w)},${f(y+h)}`,.08)
      +R(x-.3,y+h-.28,w+.6,.28,'#4a4238')+C(x+w/2,y+.22,.18,p.c2);}
  if(kind==='skylight-ridge'){let s=P([[x,y+h],[x+w*.18,y+.7],[x+w*.82,y+.7],[x+w,y+h]],'#d8cbb2');
    const sx=x+w*.2,sw=w*.6;for(let i=0;i<n;i++){const px=sx+sw*i/n;
      s+=P([[px,y+h-.55],[px+sw/n-.12,y+h-.55],[px+sw/n-.3,y+.95],[px+.18,y+.95]],p.c2,.92)
        +L(px+sw/n*.35,y+h-.6,px+sw/n*.55,y+1,'#fff',.06,.65);}
    s+=R(sx-.15,y+.68,sw+.3,.28,p.c1);
    if(lit(p))s+=glow(p,sx,y+h-1.25,sw,.8,Math.min(5,n));
    return s+ink(x,y+h-.3,w,.3,.05)+R(x-.25,y+h-.3,w+.5,.3,p.c1);}
  if(kind==='solar-panel-array'){let s=R(x,y+h-.45,w,.45,'#8a7a63');
    const pw=(w-.6)/n,tilt=p.state==='Angled'?1.15:.35;
    for(let i=0;i<n;i++){const px=x+.3+pw*i;
      s+=P([[px,y+h-.45],[px+pw-.16,y+h-.45],[px+pw-.42,y+h-.45-tilt],[px+.26,y+h-.45-tilt]],p.c1)
        +P([[px+.14,y+h-.62],[px+pw-.3,y+h-.62],[px+pw-.5,y+h-.62-tilt*.72],[px+.34,y+h-.62-tilt*.72]],p.c2,.75);
      for(let j=1;j<4;j++)s+=L(px+.16+(pw-.5)*j/4,y+h-.55,px+.3+(pw-.66)*j/4,y+h-.5-tilt*.82,'#d8e6ea',.03,.8);
      s+=L(px+pw*.3,y+h-.45,px+pw*.3,y+h-.1,'#3a3a3e',.07)+L(px+pw*.72,y+h-.45-tilt*.55,px+pw*.72,y+h-.1,'#3a3a3e',.07);}
    return s;}
  if(kind==='roof-garden-deck'){let s=slab({...p,y:y+h-1.05},.7,p.c1)+rail(p,x+.25,y+h-3.55,w-.5,2.45,'glass',8);
    for(let i=0;i<7;i++)s+=R(x+.35+i*(w-.7)/7,y+h-.32,(w-.7)/7-.12,.2,mute(p.c1,.05));
    if(planted(p))for(let i=0;i<n;i++){const px=x+.45+(w-.9)*i/n;
      s+=P([[px,y+h-1.55],[px+(w-.9)/n-.2,y+h-1.55],[px+(w-.9)/n-.34,y+h-.85],[px+.14,y+h-.85]],shade(p.c2,-.3))
        +foliage(px,y+h-2.35,(w-.9)/n-.15,.95,'#6f9163',97+i,.8);}
    s+=P([[x+w*.68,y+.25],[x+w*.92,y+.25],[x+w*.86,y+h-3.4],[x+w*.74,y+h-3.4]],'#a9744f',.9);
    return s;}
  if(kind==='water-tank-screen'){let s=C(x+w/2,y+h*.42,w*.3,'#dfe5e8')+R(x+w*.2,y+h*.42,w*.6,h*.42,'#dfe5e8')
      +ink(x+w*.2,y+h*.16,w*.6,h*.68,.05)+R(x+w*.2,y+h*.42,w*.6,.18,'#6e7276');
    if(p.state==='Screened')s+=slats(p,x+.25,y+.55,w-.5,h-1.05,p.c1,n,true);
    return s+slab({...p,y:y+h-.5},.55,p.c2)+R(x+w*.38,y+.18,w*.24,.3,p.c2);}
  // shade sail
  let s=R(x+.3,y+.4,.22,h-.4,'#3a3a3e')+R(x+w-.52,y+.4,.22,h-.4,'#3a3a3e');
  if(p.state==='Folded')s+=P([[x+.4,y+.55],[x+w-.4,y+.55],[x+w/2,y+1.35]],mute(p.c1,.05));
  else for(let i=0;i<n;i++){const sx=x+.4+(w-.8)*i/n,sw=(w-.8)/n;
    s+=inkPath(`M${f(sx)},${f(y+.5)} Q${f(sx+sw/2)},${f(y+1.55)} ${f(sx+sw)},${f(y+.5)} Q${f(sx+sw/2)},${f(y+2.15)} ${f(sx)},${f(y+.5)} Z`,.06,i%2?p.c2:p.c1);
    s+=L(sx,y+.5,sx+.1,y+h-.4,'#6e7276',.035,.7)+L(sx+sw,y+.5,sx+sw-.1,y+h-.4,'#6e7276',.035,.7);}
  return s+rail(p,x+.25,y+h-2.2,w-.5,1.95,'cable',4)+(planted(p)?foliage(x+.5,y+h-.85,2.4,.7,'#6f9163',101,.7):'');
}

/* ---------------- RAILINGS & PARAPET (6) ---------------- */
const RAIL=[
 ['cable-rail-system','Cable Rail System',11,3.4,10,'#3a3a3e','#c9d9dc','cables','Cable lines',2,8,5,['Planted','Bare']],
 ['vertical-bar-rail','Vertical Bar Rail',11,3.4,10,'#2e2e33','#c9a86a','bars','Bar count',8,32,18,['Planted','Bare']],
 ['mesh-panel-rail','Mesh Panel Rail',11,3.4,10,'#6e7276','#c3d5da','mesh','Mesh density',5,16,10,['Planted','Bare']],
 ['stone-balustrade','Stone Balustrade',11,3.6,16,'#e8dcc2','#c9b393','balusters','Baluster count',6,20,12,['Planted','Bare']],
 ['timber-hand-rail','Timber Hand Rail',11,3.4,12,'#a9744f','#3a3a3e','posts','Post count',4,16,9,['Planted','Bare']],
 ['perforated-metal-rail','Perforated Metal Rail',11,3.4,10,'#4a4a4e','#c9a86a','holes','Hole density',5,18,11,['Lit','Unlit']],
];
function drawRail(kind,p){
  const{x,y,w,h}=p,n=dynN(p,Object.keys(p.dyn||{})[0]||'bars',10);
  const style={'cable-rail-system':'cable','vertical-bar-rail':'bars','mesh-panel-rail':'mesh',
    'stone-balustrade':'baluster','timber-hand-rail':'timber','perforated-metal-rail':'mesh'}[kind];
  let s=rail(p,x+.2,y+.35,w-.4,h-.7,style,n);
  s+=slab({...p,y:y+h-.42},.48,p.c1);
  if(kind==='perforated-metal-rail'&&lit(p))s+=glow(p,x,y+h*.35,w,h*.35,4);
  if(planted(p)&&kind!=='perforated-metal-rail')s+=foliage(x+.45,y-.05,w-.9,.65,'#6f9163',103,.7);
  return s;
}

/* ---------------- assemble ---------------- */
function mkCat(list,cat,drawFn){
  return list.map(a=>{const[id,name,w,h,depth,c1,c2,key,label,min,max,step,def,states]=a.length===14
    ?[a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[10],a[11],a[12],a[13]]
    :[a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[10],1,a[11],a[12]];
    return{id,name,cat,w,h,depth,c1,c2,
      dyn:[{key,label,min,max,step,def}],states,
      draw:p=>drawFn(id,p)};});
}
export const ELEMENTS_V10=[
  ...mkCat(WIN,'Windows',drawWin),
  ...mkCat(DOOR,'Doors',drawDoor),
  ...mkCat(BALC,'Balconies',drawBalc),
  ...mkCat(STRUCT,'Structural & Projections',drawStruct),
  ...mkCat(CLAD,'Cladding & Panels',drawClad),
  ...mkCat(EXTRA,'Extras',drawExtra),
  ...mkCat(GATE,'Gates & Compound',drawGate),
  ...mkCat(ROOF,'Roof & Terrace',drawRoof),
  ...mkCat(RAIL,'Railings & Parapet',drawRail),
];
