import {recess,glass,woodSlats,frame,f,shade} from '../depth/engine.js';
export const meta={id:'portal-recess-bay',name:'Portal Recess Bay',cat:'Frames & Recesses',w:8,h:10.5,depth:30,c1:'#f2ead9',c2:'#b5763a'};
export function draw(p){const r=recess(p,shade(p.c2,-0.55));
 return r.svg+glass(p,r.ix,r.iy,r.iw,r.ih)
 +woodSlats(r.ix+r.iw*0.68,r.iy,r.iw*0.32,r.ih,p.c2,p.id)
 +`<line x1="${f(r.ix+r.iw*0.34)}" y1="${f(r.iy)}" x2="${f(r.ix+r.iw*0.34)}" y2="${f(r.iy+r.ih)}" stroke="#26303a" stroke-width="0.09"/>
   <rect x="${f(r.ix+0.15)}" y="${f(r.iy+0.06)}" width="${f(r.iw-0.3)}" height="0.07" fill="#ffd9a0"/>
   <rect x="${f(r.ix+0.15)}" y="${f(r.iy+0.13)}" width="${f(r.iw-0.3)}" height="0.5" fill="#ffca7a" opacity="0.18"/>`
 +frame(p.x,p.y,p.w,p.h,p.c1,0.34)+frame(p.x,p.y,p.w,p.h,shade(p.c1,-0.25),0.05);}
