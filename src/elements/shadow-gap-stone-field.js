import {f,shade,ink,patternFill} from '../depth/engine.js';
export const meta={id:'shadow-gap-stone-field',name:'Shadow-Gap Stone Field',cat:'Cladding & Screens',w:6,h:10,depth:4,c1:'#d3c3a5',c2:'#8a7a63'};
export function draw(p){const brick=/a8|b0|9c|a85f/i.test(p.c1); let s=patternFill(brick?'brick':'stone',p.x,p.y,p.w,p.h,p.c1,p.id)+`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="#241a10" opacity="0.12"/>`;
 if(brick) return s+ink(p.x,p.y,p.w,p.h,0.065); const tw=2, th=1.65, gap=0.09; let row=0;
 for(let ty=p.y+gap;ty<p.y+p.h-th+gap;ty+=th+gap,row++){
  const off=(row%2)*tw/2;
  for(let tx=p.x+gap-off;tx<p.x+p.w-gap;tx+=tw+gap){
   const x0=Math.max(tx,p.x+gap), x1=Math.min(tx+tw,p.x+p.w-gap); if(x1-x0<0.3)continue;
   const v=((row*7+Math.round(tx*3))%5-2)*0.045;
   s+=`<rect x="${f(x0)}" y="${f(ty)}" width="${f(x1-x0)}" height="${f(th)}" fill="${shade(p.c1,v)}"/>
       <rect x="${f(x0)}" y="${f(ty+th-0.14)}" width="${f(x1-x0)}" height="0.14" fill="${shade(p.c1,-0.38)}"/>
       <rect x="${f(x1-0.1)}" y="${f(ty)}" width="0.1" height="${f(th)}" fill="${shade(p.c1,-0.22)}"/>
       <line x1="${f(x0)}" y1="${f(ty)}" x2="${f(x1)}" y2="${f(ty)}" stroke="#fff" stroke-opacity="0.45" stroke-width="0.035"/>
       <path d="M${f(x0+0.2)},${f(ty+th*0.7)} q${f((x1-x0)*0.3)},${f(-th*0.35)} ${f((x1-x0)*0.65)},${f(-th*0.15)}" stroke="${p.c2}" stroke-opacity="0.35" fill="none" stroke-width="0.035"/>`;}}
 return s+ink(p.x,p.y,p.w,p.h,0.055);}
