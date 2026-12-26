import {recess,glass,f,shade,ret,ink} from '../depth/engine.js';
export const meta={id:'ribbon-window-deep-mullions',name:'Ribbon Window, Deep Mullions',cat:'Windows & Doors',w:12,h:3,depth:12,c1:'#3c3c40',c2:'#c3d5da'};
export function draw(p){const r=recess(p,shade(p.c2,-0.5));
 let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih,p.c2);
 const side=ret(p.depth);
 for(let fx=r.ix+0.7;fx<r.ix+r.iw-0.3;fx+=1.5){
  s+=`<rect x="${f(fx+0.24)}" y="${f(r.iy+0.1)}" width="0.5" height="${f(r.ih-0.08)}" fill="#10202c" opacity="0.3"/>
      <polygon points="${f(fx+0.16)},${f(r.iy)} ${f(fx+0.16+side)},${f(r.iy+side*0.7)} ${f(fx+0.16+side)},${f(r.iy+r.ih)} ${f(fx+0.16)},${f(r.iy+r.ih)}" fill="${shade(p.c1,-0.4)}"/>
      <rect x="${f(fx)}" y="${f(r.iy)}" width="0.16" height="${f(r.ih)}" fill="${p.c1}"/>`;}
 return s+ink(p.x,p.y,p.w,p.h,0.055);}
