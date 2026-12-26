import {f,shade,ink,glass} from '../depth/engine.js';
export const meta={id:'kinetic-fin-wall',name:'Kinetic Fin Wall',cat:'Signature Elements',w:10,h:9,depth:16,c1:'#a9744f',c2:'#c3d5da',dyn:[{key:'fins',label:'Fin count',min:5,max:20,step:1,def:12},{key:'sweep',label:'Angle sweep',min:0,max:1.4,step:0.05,def:0.72}],states:['Open','Closed']};
export function draw(p){let s=glass(p,p.x,p.y,p.w,p.h,p.c2);
 const n=Math.round(p.dyn?.fins??12),pitch=p.w/n;
 for(let i=0;i<n;i++){const t=i/(n-1),ang=p.state==='Closed'?1.25:Math.sin(t*Math.PI*1.35)*(p.dyn?.sweep??.72),cx=p.x+pitch*(i+.5);
  const fw=pitch*(.28+Math.abs(Math.cos(ang))*.62),skew=Math.sin(ang)*.55;
  s+=`<polygon points="${f(cx-fw/2+skew)},${p.y} ${f(cx+fw/2+skew)},${p.y} ${f(cx+fw/2-skew)},${p.y+p.h} ${f(cx-fw/2-skew)},${p.y+p.h}" fill="${shade(p.c1,-.38+Math.abs(Math.cos(ang))*.5)}"/>`;
  s+=`<line x1="${f(cx+skew)}" y1="${p.y}" x2="${f(cx-skew)}" y2="${p.y+p.h}" stroke="${shade(p.c1,-.55)}" stroke-width=".05"/>`;
  s+=`<circle cx="${f(cx)}" cy="${f(p.y+.28)}" r=".09" fill="#23211e"/><circle cx="${f(cx)}" cy="${f(p.y+p.h-.28)}" r=".09" fill="#23211e"/>`;}
 s+=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height=".24" fill="#3a3a3e"/><rect x="${p.x}" y="${f(p.y+p.h-.24)}" width="${p.w}" height=".24" fill="#3a3a3e"/>`;
 return s+ink(p.x,p.y,p.w,p.h,.06);}
