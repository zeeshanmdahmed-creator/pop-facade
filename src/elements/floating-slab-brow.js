import {slab,woodSlats,f} from '../depth/engine.js';
export const meta={id:'floating-slab-brow',name:'Floating Slab Brow',cat:'Structural & Projections',w:10,h:1.1,depth:36,c1:'#4a4a4e',c2:'#a9744f'};
export function draw(p){return slab(p,0.75,p.c2)
 +`<rect x="${f(p.x+0.3)}" y="${f(p.y+0.62)}" width="${f(p.w-0.6)}" height="0.06" fill="#ffd9a0"/>`;}
