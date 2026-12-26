import {f,shade,ink} from '../depth/engine.js';
export const meta={id:'glass-fin-railing',name:'Glass Fin Railing',cat:'Railings & Parapet',w:9,h:3.5,depth:8,c1:'#3c3c40',c2:'#c9d9dc'};
export function draw(p){let s=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.c2}" opacity="0.30"/>
 <polygon points="${f(p.x+p.w*0.15)},${p.y+p.h} ${f(p.x+p.w*0.45)},${p.y} ${f(p.x+p.w*0.58)},${p.y} ${f(p.x+p.w*0.28)},${p.y+p.h}" fill="#fff" opacity="0.22"/>`;
 const n=Math.max(3,Math.round(p.w/1.5));
 for(let i=0;i<=n;i++){const fx=p.x+p.w*i/n;
  s+=`<polygon points="${f(fx-0.09)},${p.y} ${f(fx+0.09)},${p.y} ${f(fx+0.16)},${f(p.y+0.18)} ${f(fx-0.02)},${f(p.y+0.18)}" fill="${shade(p.c1,0.3)}"/>
      <rect x="${f(fx-0.09)}" y="${p.y}" width="0.18" height="${p.h}" fill="${p.c1}"/>
      <rect x="${f(fx+0.02)}" y="${p.y}" width="0.07" height="${p.h}" fill="${shade(p.c1,-0.35)}"/>`;}
 s+=`<rect x="${f(p.x-0.08)}" y="${f(p.y-0.14)}" width="${f(p.w+0.16)}" height="0.16" rx="0.06" fill="${shade(p.c1,0.18)}"/>
     <line x1="${p.x}" y1="${f(p.y-0.14)}" x2="${p.x+p.w}" y2="${f(p.y-0.14)}" stroke="#fff" stroke-opacity="0.6" stroke-width="0.04"/>`;
 s+=ink(p.x,p.y,p.w,p.h,0.045);return s;}
