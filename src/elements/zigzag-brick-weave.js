import {f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'zigzag-brick-weave',name:'Zigzag Brick Weave',cat:'Signature Elements',w:8,h:9,depth:6,c1:'#b06a3e',c2:'#7a4a2c',dyn:[{key:'courses',label:'Zigzag courses',min:5,max:18,step:1,def:11}],states:['Weave','Shadow weave']};
export function draw(p){let s=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${shade(p.c1,-.42)}"/>`;
 const bh=p.h/Math.round(p.dyn?.courses??11),seg=p.w/4;
 for(let j=0;j<Math.ceil(p.h/bh);j++){const y=p.y+j*bh;
  for(let i=0;i<4;i++){const x=p.x+i*seg,up=(i+j)%2===0;
   const pts=up?`${f(x)},${f(y+bh)} ${f(x+seg/2)},${f(y)} ${f(x+seg)},${f(y+bh)}`:`${f(x)},${f(y)} ${f(x+seg/2)},${f(y+bh)} ${f(x+seg)},${f(y)}`;
   s+=`<polygon points="${pts} ${f(x+seg)},${f(y+bh)} ${f(x)},${f(y+bh)}" fill="${shade(p.c1,((i+j)%3-1)*.14)}"/>`;
   // brick courses clipped visually by short strokes inside band
   for(let k=1;k<3;k++)s+=`<line x1="${f(x+.12)}" y1="${f(y+bh*k/3)}" x2="${f(x+seg-.12)}" y2="${f(y+bh*k/3)}" stroke="${p.c2}" stroke-width=".032" opacity=".75"/>`;
   s+=`<polyline points="${pts}" fill="none" stroke="#23211e" stroke-width=".05"/>`;}}
 s+=hatch(p.x+p.w*.7,p.y,p.w*.3,p.h,p.id+'zb2',p.state==='Shadow weave'?.5:.0,.13);s+=hatch(p.x+p.w*.7,p.y,p.w*.3,p.h,p.id+'zb',.24,.16);return s+ink(p.x,p.y,p.w,p.h,.07);}
