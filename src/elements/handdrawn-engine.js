// PopFacade v2.4 — hand-drawn batch engine.
// Each Batch-1 element is an individually authored drawing definition:
// a literal parts list (geometry/composition written per element in
// handdrawn-batch1-*.js), rendered here with true-depth returns, cast
// shadow, soffit shading and ink outlines. This is NOT the parametric
// variant engine: no base artwork is reused, no trim overlay is applied,
// and every parts list is unique (geometry-hash checked in QA).
// NO grass/foliage/green in any Batch-1 definition (validated).
import {f,shade,mute,ink,inkPath,glass,patternFill,ret,INK} from '../depth/engine.js?v=2.4';

const FILLS={g:'#b9d2da',gd:'#3d4a52',k:'#2b2b30',w:'#ffffff',c:'#f2ecdd',
  m:'#8a8f94',b:'#c9a86a',t:'#b56545',n:'#24406e',r:'#7a2e35',s:'#c9b393'};
function fillOf(p,code){
  if(code==null)return p.c1;
  if(code===1||code==='1')return p.c1;
  if(code===2||code==='2')return p.c2;
  if(code==='1d')return shade(p.c1,-.28);
  if(code==='1l')return shade(p.c1,.30);
  if(code==='2d')return shade(p.c2,-.28);
  if(code==='2l')return shade(p.c2,.30);
  if(code==='1m')return mute(p.c1,.25);
  if(code==='2m')return mute(p.c2,.25);
  if(FILLS[code])return FILLS[code];
  return code; // literal hex authored in the definition
}
const R=(x,y,w,h,fill,op=1,rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" opacity="${op}"/>`;
const L=(x1,y1,x2,y2,c,sw=.05,op=1)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/>`;
const C=(cx,cy,r,fill,op=1)=>`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" opacity="${op}"/>`;
const P=(pts,fill,op=1)=>`<polygon points="${pts.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${fill}" opacity="${op}"/>`;
const archPath=(x,y,w,h)=>{const r=w/2;
  return `M${f(x)},${f(y+h)} L${f(x)},${f(y+r)} A${f(r)},${f(r)} 0 0 1 ${f(x+w)},${f(y+r)} L${f(x+w)},${f(y+h)} Z`;};

/* Parts DSL — coordinates normalised 0..1 across the element box
   (slight overshoot allowed for caps/ledges):
   ['B',x,y,w,h,fill]        proud box: top+side depth returns, shadow, ink
   ['D',x,y,w,h,fill]        recessed void: dark inner, soffit, side return
   ['R',x,y,w,h,fill,op?,rx?] rect + ink      ['f',...] fill only, no ink
   ['G',x,y,w,h]             glass panel + shine + ink
   ['A',x,y,w,h,fill]        arch + ink
   ['C',cx,cy,r,fill]        circle (r as fraction of width) + ink
   ['E',cx,cy,rx,ry,fill]    ellipse + ink
   ['L',x1,y1,x2,y2,color,sw?] line (sw in ft)
   ['P',[[x,y],...],fill]    polygon + ink
   ['S',x,y,w,h,n,'v'|'h',fill] slats
   ['H',x,y,w,h,kind,fill]   material pattern (wood/brick/stone/perforated/concrete/glass/slat)
   ['O',x,y,w,h]             ink outline only
   ['W',cx,cy,r]             warm glow disc
   ['T',x,y,w,h,fill]        detail ticks — count = ◆ dynamic property
   fill codes: 1=c1 2=c2 1d/1l/2d/2l shades 1m/2m muted, g glass, gd dark
   glass, k near-black, w white, c cream, m metal, b brass, t terracotta,
   n navy, r maroon, s stone, or a literal #hex. */
export function drawHandDrawn(def,p){
  const X=n=>p.x+n*p.w, Y=n=>p.y+n*p.h, W=n=>n*p.w, H=n=>n*p.h;
  const detail=Math.max(0,Math.round(p.dyn?.detail??def.dyn?.[0]?.def??4));
  let s='';
  // cast shadow under the whole element
  s+=P([[p.x+.15,p.y+p.h],[p.x+p.w+.15,p.y+p.h],[p.x+p.w+.6,p.y+p.h+.55],[p.x+.6,p.y+p.h+.55]],'#3c3a36',.18);
  for(const part of def.parts){
    const [kind,...a]=part;
    if(kind==='B'){
      const [x,y,w,h,fill]=a,px=X(x),py=Y(y),pw=W(w),ph=H(h),c=fillOf(p,fill);
      const d=Math.min(ret(p.depth),pw*.32,ph*.32),dx=d*.55,dy=d*.7;
      s+=P([[px,py],[px+dx,py-dy],[px+pw+dx,py-dy],[px+pw,py]],shade(c,.34))
        +P([[px+pw,py],[px+pw+dx,py-dy],[px+pw+dx,py+ph-dy],[px+pw,py+ph]],shade(c,-.34))
        +R(px,py,pw,ph,c)+R(px,py,pw,Math.min(.14,ph*.12),shade(c,.42),.8)
        +R(px,py+ph*.88,pw,ph*.12,shade(c,-.22),.35)+ink(px,py,pw,ph,.065);
    }else if(kind==='D'){
      const [x,y,w,h,fill]=a,px=X(x),py=Y(y),pw=W(w),ph=H(h),c=fillOf(p,fill);
      const d=Math.min(ret(p.depth)*1.4,pw*.3,ph*.3);
      s+=R(px,py,pw,ph,shade(c,-.55))
        +P([[px,py],[px+d,py+d*.8],[px+pw-d,py+d*.8],[px+pw,py]],shade(c,-.18))       // soffit
        +P([[px,py],[px+d,py+d*.8],[px+d,py+ph-d*.5],[px,py+ph]],shade(c,-.38))       // left return
        +P([[px+pw,py],[px+pw-d,py+d*.8],[px+pw-d,py+ph-d*.5],[px+pw,py+ph]],shade(c,-.62)) // right return
        +R(px+d,py+ph-d*.5,pw-2*d,d*.5,shade(c,-.30))                                  // floor
        +ink(px,py,pw,ph,.065);
    }else if(kind==='R'||kind==='f'){
      const [x,y,w,h,fill,op,rx]=a;
      s+=R(X(x),Y(y),W(w),H(h),fillOf(p,fill),op??1,rx?W(rx):0);
      if(kind==='R')s+=ink(X(x),Y(y),W(w),H(h),.055,rx?W(rx):0);
    }else if(kind==='G'){
      const [x,y,w,h]=a;
      s+=glass(p,X(x),Y(y),W(w),H(h),'#b9d2da')+ink(X(x),Y(y),W(w),H(h),.055);
    }else if(kind==='A'){
      const [x,y,w,h,fill]=a;
      s+=inkPath(archPath(X(x),Y(y),W(w),H(h)),.06,fillOf(p,fill));
    }else if(kind==='C'){
      const [cx,cy,r,fill]=a;
      s+=C(X(cx),Y(cy),W(r),fillOf(p,fill))
        +`<circle cx="${f(X(cx))}" cy="${f(Y(cy))}" r="${f(W(r))}" fill="none" stroke="${INK}" stroke-width=".055"/>`;
    }else if(kind==='E'){
      const [cx,cy,rx,ry,fill]=a;
      s+=`<ellipse cx="${f(X(cx))}" cy="${f(Y(cy))}" rx="${f(W(rx))}" ry="${f(H(ry))}" fill="${fillOf(p,fill)}" stroke="${INK}" stroke-width=".055"/>`;
    }else if(kind==='L'){
      const [x1,y1,x2,y2,color,sw]=a;
      s+=L(X(x1),Y(y1),X(x2),Y(y2),fillOf(p,color),sw??.05);
    }else if(kind==='P'){
      const [pts,fill]=a,abs=pts.map(q=>[X(q[0]),Y(q[1])]);
      s+=P(abs,fillOf(p,fill))
        +`<polygon points="${abs.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="none" stroke="${INK}" stroke-width=".055" stroke-linejoin="round"/>`;
    }else if(kind==='S'){
      const [x,y,w,h,n,dir,fill]=a,px=X(x),py=Y(y),pw=W(w),ph=H(h),c=fillOf(p,fill);
      s+=R(px,py,pw,ph,shade(c,-.55));
      for(let i=0;i<n;i++){
        if(dir==='h'){const sy=py+ph*i/n,sh=ph/n*.66;
          s+=R(px,sy,pw,sh,mute(c,.05))+R(px,sy,pw,Math.min(.05,sh*.3),shade(c,.4),.7)
            +L(px,sy+sh,px+pw,sy+sh,INK,.03,.6);}
        else{const sx=px+pw*i/n,sw=pw/n*.66;
          s+=R(sx,py,sw,ph,mute(c,.05))+L(sx+sw*.5,py+.06,sx+sw*.5,py+ph-.06,shade(c,-.42),.025,.7)
            +L(sx,py,sx,py+ph,INK,.03,.65);}
      }
      s+=ink(px,py,pw,ph,.06);
    }else if(kind==='H'){
      const [x,y,w,h,mat,fill]=a;
      s+=patternFill(mat,X(x),Y(y),W(w),H(h),fillOf(p,fill),p.id+'-'+def.id,.95)
        +ink(X(x),Y(y),W(w),H(h),.055);
    }else if(kind==='O'){
      const [x,y,w,h]=a;s+=ink(X(x),Y(y),W(w),H(h),.055);
    }else if(kind==='W'){
      const [cx,cy,r]=a;
      s+=C(X(cx),Y(cy),W(r),'#ffe2ae',.35)+C(X(cx),Y(cy),W(r)*.28,'#fff3cf');
    }else if(kind==='T'){
      const [x,y,w,h,fill]=a,px=X(x),py=Y(y),pw=W(w),ph=H(h),c=fillOf(p,fill);
      for(let i=0;i<detail;i++){const lx=px+pw*(i+.5)/Math.max(1,detail);
        s+=L(lx,py,lx,py+ph,c,.045,.75);}
    }
  }
  if(p.state==='Lit'){
    for(let i=0;i<3;i++){const cx=p.x+p.w*(i+.5)/3;
      s+=C(cx,p.y+.55,.42,'#ffe2ae',.32)+C(cx,p.y+.55,.11,'#fff3cf');}
  }
  return s;
}
/* Turn authored definitions into catalogue elements. */
export function handDrawnElements(defs,batchLabel){
  return defs.map(def=>({
    id:def.id,name:def.name,cat:def.cat,w:def.w,h:def.h,depth:def.depth,
    c1:def.c1,c2:def.c2,handDrawn:true,batch:batchLabel,
    dyn:def.dyn||[{key:'detail',label:'Detail density',min:0,max:12,step:1,def:4}],
    states:def.states||['Standard','Lit'],
    parts:def.parts,
    draw:p=>drawHandDrawn(def,p),
  }));
}
