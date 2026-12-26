import {glass,f,shade,ret,ink} from '../depth/engine.js';
export const meta={id:'deep-fin-screen',name:'Deep Fin Screen',cat:'Cladding & Screens',w:6,h:9,depth:10,c1:'#a9744f',c2:'#b9cdd2'};
export function draw(p){let s=glass(p,p.x,p.y,p.w,p.h,p.c2);
 const pitch=0.46, fw=0.14, side=ret(p.depth)*0.8;
 for(let fx=p.x+0.1;fx<p.x+p.w-0.2;fx+=pitch){
  s+=`<rect x="${f(fx+fw+0.1)}" y="${f(p.y+0.12)}" width="${f(pitch*0.55)}" height="${f(p.h-0.1)}" fill="#201408" opacity="0.28"/>
      <polygon points="${f(fx+fw)},${p.y} ${f(fx+fw+side)},${f(p.y+side*0.7)} ${f(fx+fw+side)},${f(p.y+p.h)} ${f(fx+fw)},${p.y+p.h}" fill="${shade(p.c1,-0.42)}"/>
      <rect x="${f(fx)}" y="${p.y}" width="${fw}" height="${p.h}" fill="${p.c1}"/>
      <rect x="${f(fx)}" y="${p.y}" width="${f(fw*0.4)}" height="${p.h}" fill="${shade(p.c1,0.28)}"/>`;}
 return s+ink(p.x,p.y,p.w,p.h,0.055);}
