import {f,shade,foliage,slab} from '../depth/engine.js';
export const meta={id:'planter-lip-cascading-green',name:'Planter Lip, Cascading Green',cat:'Roof & Planters',w:9,h:2.6,depth:15,c1:'#ece4d2',c2:'#3e7d3a'};
export function draw(p){let s=slab({...p,y:p.y+0.9},0.5,shade(p.c1,-0.35));
 s+=`<polygon points="${p.x},${f(p.y+0.9)} ${f(p.x+0.45)},${f(p.y+0.55)} ${f(p.x+p.w-0.45)},${f(p.y+0.55)} ${p.x+p.w},${f(p.y+0.9)}" fill="#4a3826"/>`;
 s+=foliage(p.x+0.15,p.y+0.05,p.w-0.3,0.75,p.c2,11);
 s+=foliage(p.x+0.3,p.y+1.25,p.w-0.6,0.85,p.c2,23);
 return s;}
