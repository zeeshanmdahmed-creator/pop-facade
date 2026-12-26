import {f,shade,slab,ink,hatch} from '../depth/engine.js';
export const meta={id:'parapet-cap-light-slot',name:'Parapet Cap, Light Slot',cat:'Railings & Parapet',w:14,h:2.5,depth:6,c1:'#f6f0e2',c2:'#e8c48a'};
export function draw(p){let s=`<defs><linearGradient id="${p.id}-wash" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="${p.c2}" stop-opacity="0.4"/><stop offset="1" stop-color="${p.c2}" stop-opacity="0"/></linearGradient></defs>
 <rect x="${p.x}" y="${f(p.y+0.85)}" width="${p.w}" height="${f(p.h-0.85)}" fill="${p.c1}"/>
 <rect x="${p.x}" y="${f(p.y+0.85)}" width="${p.w}" height="${f(Math.min(1.6,p.h-0.85))}" fill="url(#${p.id}-wash)"/>`;
 s+=slab(p,0.42,shade(p.c1,-0.4));
 s+=`<rect x="${f(p.x+0.15)}" y="${f(p.y+0.52)}" width="${f(p.w-0.3)}" height="0.3" fill="#241a10"/>
     <rect x="${f(p.x+0.15)}" y="${f(p.y+0.6)}" width="${f(p.w-0.3)}" height="0.09" fill="${p.c2}"/>`;
 s+=hatch(p.x+p.w*0.7,p.y+0.85,p.w*0.3,p.h-0.85,p.id+'pp',0.22,0.17)+ink(p.x,p.y+0.85,p.w,p.h-0.85,0.05);return s;}
