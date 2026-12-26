import {f,shade,ink,hatch,foliage} from '../depth/engine.js';
export const meta={id:'terraced-step-balcony',name:'Terraced Step Balcony',cat:'Signature Elements',w:11,h:7,depth:54,c1:'#f2ecdd',c2:'#6f9163',dyn:[{key:'tiers',label:'Terrace tiers',min:2,max:5,step:1,def:3}],states:['Planted','Bare']};
export function draw(p){let s='';const tiers=Math.round(p.dyn?.tiers??3);
 for(let i=0;i<tiers;i++){const x=p.x+i*p.w*.17,y=p.y+i*p.h/tiers,w=p.w-i*p.w*.17,h=p.h/tiers;
  s+=`<rect x="${f(x+.18)}" y="${f(y+h)}" width="${f(w-.1)}" height=".42" fill="#3c3a36" opacity=".24"/>`;
  s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${shade(p.c1,-i*.1)}"/>`;
  s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height=".3" fill="${shade(p.c1,.22)}"/>`;
  s+=`<rect x="${f(x+.25)}" y="${f(y+.42)}" width="${f(w-.5)}" height="${f(Math.max(.5,h*.42))}" fill="#c9d9dc" opacity=".42"/>`;
  for(let k=0;k<=5;k++){const rx=x+.25+(w-.5)*k/5;s+=`<line x1="${f(rx)}" y1="${f(y+.42)}" x2="${f(rx)}" y2="${f(y+.42+Math.max(.5,h*.42))}" stroke="#3c3c40" stroke-width=".055"/>`;}
  s+=p.state==='Bare'?'':foliage(x+.35,y-.28,w*.42,.62,p.c2,51+i*7,.5);
  s+=ink(x,y,w,h,.06);}
 s+=hatch(p.x+p.w*.68,p.y,p.w*.32,p.h,p.id+'tb',.2,.17);return s;}
