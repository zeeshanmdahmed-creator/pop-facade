import {recess,glass,woodSlats,frame,f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'portal-recess-bay',name:'Portal Recess Bay',cat:'Structural & Projections',w:8,h:10.5,depth:30,c1:'#f7f2e7',c2:'#a9744f'};
export function draw(p){const r=recess(p,shade(p.c2,-0.55));
 return r.svg+glass(p,r.ix,r.iy,r.iw,r.ih)
 +woodSlats(r.ix+r.iw*0.68,r.iy,r.iw*0.32,r.ih,p.c2,p.id)
 +`<line x1="${f(r.ix+r.iw*0.34)}" y1="${f(r.iy)}" x2="${f(r.ix+r.iw*0.34)}" y2="${f(r.iy+r.ih)}" stroke="#26303a" stroke-width="0.09"/>
   <rect x="${f(r.ix+0.15)}" y="${f(r.iy+0.06)}" width="${f(r.iw-0.3)}" height="0.07" fill="#ffd9a0"/>
   <rect x="${f(r.ix+0.15)}" y="${f(r.iy+0.13)}" width="${f(r.iw-0.3)}" height="0.5" fill="#ffca7a" opacity="0.18"/>`
 +hatch(r.ix+r.iw*0.8,r.iy,r.iw*0.2,r.ih,p.id+'ph',0.35,0.16)+ink(p.x,p.y,p.w,p.h,0.07);}
