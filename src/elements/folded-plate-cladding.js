import {f,shade,ink,hatch,patternFill} from '../depth/engine.js';
export const meta={id:'folded-plate-cladding',name:'Folded Plate Cladding',cat:'Cladding & Screens',w:6,h:9,depth:7,c1:'#e3dccb',c2:'#a8b0b2'};
export function draw(p){let s=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${shade(p.c2,-0.4)}"/>`;
 const mod=1.0;
 for(let fx=p.x;fx<p.x+p.w-0.1;fx+=mod){
  const w=Math.min(mod,p.x+p.w-fx);
  s+=`<polygon points="${f(fx)},${p.y} ${f(fx+w/2)},${p.y} ${f(fx+w/2)},${p.y+p.h} ${f(fx)},${p.y+p.h}" fill="${shade(p.c1,0.16)}"/>
      <polygon points="${f(fx+w/2)},${p.y} ${f(fx+w)},${p.y} ${f(fx+w)},${p.y+p.h} ${f(fx+w/2)},${p.y+p.h}" fill="${shade(p.c2,-0.08)}"/>
      <rect x="${f(fx+w/2-0.035)}" y="${p.y}" width="0.07" height="${p.h}" fill="#fff" opacity="0.5"/>
      <rect x="${f(fx+w-0.06)}" y="${p.y}" width="0.06" height="${p.h}" fill="#000" opacity="0.32"/>`;}
 for(let fy=p.y+3;fy<p.y+p.h;fy+=3)s+=`<line x1="${p.x}" y1="${f(fy)}" x2="${p.x+p.w}" y2="${f(fy)}" stroke="#000" stroke-opacity="0.18" stroke-width="0.04"/>`;
 s+=patternFill('concrete',p.x,p.y,p.w,p.h,p.c1,p.id,0.35); s+=hatch(p.x+p.w*0.55,p.y,p.w*0.45,p.h,p.id+'fh',0.20,0.18)+ink(p.x,p.y,p.w,p.h,0.055);return s;}
