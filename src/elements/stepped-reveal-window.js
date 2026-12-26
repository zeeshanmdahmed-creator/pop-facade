import {recess,glass,frame,f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'stepped-reveal-window',name:'Stepped Reveal Window',cat:'Frames & Recesses',w:5,h:5,depth:18,c1:'#f5efe2',c2:'#8a5f3d'};
export function draw(p){let s='',cur={...p};
 for(let i=0;i<3;i++){const r=recess({...cur,depth:p.depth/3,id:p.id+'s'+i},shade(p.c1,-0.5-i*0.1));s+=r.svg;
  cur={...cur,x:r.ix,y:r.iy,w:r.iw,h:r.ih};}
 s+=glass(p,cur.x,cur.y,cur.w,cur.h);
 s+=`<rect x="${f(cur.x+cur.w*0.06)}" y="${f(cur.y)}" width="${f(cur.w*0.2)}" height="${f(cur.h)}" fill="#fff8ec" opacity="0.55"/>
     <line x1="${f(cur.x+cur.w/2)}" y1="${f(cur.y)}" x2="${f(cur.x+cur.w/2)}" y2="${f(cur.y+cur.h)}" stroke="#26303a" stroke-width="0.08"/>`;
 return s+hatch(cur.x+cur.w*0.72,cur.y,cur.w*0.28,cur.h,p.id+'sh2',0.4,0.15)+ink(p.x,p.y,p.w,p.h,0.06);}
