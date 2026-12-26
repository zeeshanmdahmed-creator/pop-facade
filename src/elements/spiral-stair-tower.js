import {f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'spiral-stair-tower',name:'Spiral Stair Tower',cat:'Signature Elements',w:5.5,h:13,depth:36,c1:'#e8dcc2',c2:'#3a3a3e',dyn:[{key:'steps',label:'Step count',min:8,max:24,step:1,def:15}],states:['Open','Lit']};
export function draw(p){const cx=p.x+p.w/2,rx=p.w/2;
 let s=`<path d="M${p.x},${f(p.y+.7)} Q${f(cx)},${f(p.y-.55)} ${f(p.x+p.w)},${f(p.y+.7)} L${f(p.x+p.w)},${p.y+p.h} L${p.x},${p.y+p.h} Z" fill="${p.c1}"/>`;
 s+=`<path d="M${f(p.x+rx*.35)},${f(p.y+.75)} Q${f(cx)},${f(p.y+.05)} ${f(p.x+p.w-rx*.35)},${f(p.y+.75)} L${f(p.x+p.w-rx*.35)},${p.y+p.h} L${f(p.x+rx*.35)},${p.y+p.h} Z" fill="#b9cdd2" opacity=".55"/>`;
 const steps=Math.round(p.dyn?.steps??15);
 for(let i=0;i<steps;i++){const y=p.y+.9+i*(p.h-1.3)/steps,ph=Math.sin(i*.85),x1=cx-rx*.62+ph*rx*.18,x2=cx+rx*.62+ph*rx*.18;
  s+=`<path d="M${f(x1)},${f(y)} Q${f(cx)},${f(y+.34)} ${f(x2)},${f(y)} L${f(x2)},${f(y+.2)} Q${f(cx)},${f(y+.54)} ${f(x1)},${f(y+.2)} Z" fill="${i%2?shade(p.c2,.15):shade(p.c1,-.18)}" stroke="#23211e" stroke-width=".035"/>`;}
 let rail=`M${f(cx-rx*.68)},${f(p.y+1.1)}`;for(let i=1;i<=28;i++){rail+=` L${f(cx+Math.sin(i*.62)*rx*.68)},${f(p.y+1.1+i*(p.h-1.9)/28)}`;}
 s+=`<path d="${rail}" fill="none" stroke="${p.c2}" stroke-width=".09"/>`;
 s+=`<line x1="${f(cx)}" y1="${f(p.y+.55)}" x2="${f(cx)}" y2="${p.y+p.h}" stroke="${p.c2}" stroke-width=".13"/>`;
 if(p.state==='Lit')for(let i=0;i<steps;i+=2)s+=`<circle cx="${f(cx+Math.sin(i*.85)*rx*.55)}" cy="${f(p.y+1.15+i*(p.h-1.3)/steps)}" r=".11" fill="#ffe2ae"/>`;
 s+=hatch(p.x+p.w*.72,p.y+.7,p.w*.28,p.h-.7,p.id+'ss',.28,.16);
 s+=`<path d="M${p.x},${f(p.y+.7)} Q${f(cx)},${f(p.y-.55)} ${f(p.x+p.w)},${f(p.y+.7)}" fill="none" stroke="#23211e" stroke-width=".09"/>`;
 return s+ink(p.x,p.y+.65,p.w,p.h-.65,.055);}
