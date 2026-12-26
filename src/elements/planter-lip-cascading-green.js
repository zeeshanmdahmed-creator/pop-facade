import {f,shade,foliage,slab,ink} from '../depth/engine.js';
export const meta={id:'planter-lip-cascading-green',name:'Planter Lip, Cascading Green',cat:'Roof & Planters',w:9,h:2.6,depth:15,c1:'#f2ecdd',c2:'#6f9163'};
export function draw(p){let s=slab({...p,y:p.y+0.9},0.5,shade(p.c1,-0.35));
 s+=`<polygon points="${p.x},${f(p.y+0.9)} ${f(p.x+0.45)},${f(p.y+0.55)} ${f(p.x+p.w-0.45)},${f(p.y+0.55)} ${p.x+p.w},${f(p.y+0.9)}" fill="#4a3826"/>`;
 s+=foliage(p.x+0.15,p.y+0.1,p.w-0.3,0.45,p.c2,11,0.5);
 s+=foliage(p.x+0.3,p.y+1.3,p.w-0.6,0.45,p.c2,23,0.45);
 s+=ink(p.x,p.y+0.85,p.w,0.65,0.055,0.28);return s;}
