import {glass,f,shade,ret,ink,hatch} from '../depth/engine.js';
export const meta={id:'corner-wrap-window',name:'Corner Wrap Window',cat:'Windows & Doors',w:7,h:6,depth:14,c1:'#3c3c40',c2:'#c3d5da'};
export function draw(p){const leg=p.w*0.3, fw=p.w-leg, r=ret(p.depth);
 let s=`<polygon points="${f(p.x+fw)},${p.y} ${f(p.x+p.w)},${f(p.y+r*0.75)} ${f(p.x+p.w)},${f(p.y+p.h-r*0.4)} ${f(p.x+fw)},${p.y+p.h}" fill="${shade(p.c2,-0.14)}"/>
 <polygon points="${f(p.x+fw+leg*0.25)},${f(p.y+r*0.2)} ${f(p.x+p.w-0.15)},${f(p.y+r*0.8)} ${f(p.x+p.w-0.15)},${f(p.y+p.h-r*0.55)} ${f(p.x+fw+leg*0.25)},${f(p.y+p.h-0.15)}" fill="#fff" opacity="0.14"/>`;
 s+=glass(p,p.x,p.y,fw,p.h,p.c2);
 for(let i=1;i<3;i++)s+=`<line x1="${f(p.x+fw*i/3)}" y1="${p.y}" x2="${f(p.x+fw*i/3)}" y2="${p.y+p.h}" stroke="${p.c1}" stroke-width="0.1"/>`;
 s+=`<rect x="${f(p.x+fw-0.09)}" y="${f(p.y-0.05)}" width="0.18" height="${f(p.h+0.1)}" fill="${p.c1}"/>
     <rect x="${f(p.x+fw-0.09)}" y="${f(p.y-0.05)}" width="0.06" height="${f(p.h+0.1)}" fill="${shade(p.c1,0.45)}"/>
     <polygon points="${f(p.x-0.15)},${p.y+p.h} ${f(p.x+fw+0.1)},${p.y+p.h} ${f(p.x+fw-0.1)},${f(p.y+p.h+0.28)} ${f(p.x-0.3)},${f(p.y+p.h+0.28)}" fill="#e9e1d0"/>
     <rect x="${f(p.x-0.3)}" y="${f(p.y+p.h+0.28)}" width="${f(fw+0.4)}" height="0.16" fill="#9a8a70"/>`;
 s+=hatch(p.x+p.w*0.72,p.y,p.w*0.28,p.h,p.id+'cw',0.3,0.16)+ink(p.x,p.y,p.w,p.h,0.055);return s;}
