import {f,shade,ink,hatch,tree,ret} from '../depth/engine.js';
export const meta={id:'courtyard-void-frame',name:'Courtyard Void Frame',cat:'Signature Elements',w:9,h:10,depth:66,c1:'#f2ecdd',c2:'#6f9163',dyn:[{key:'treeSize',label:'Courtyard tree size',min:0.3,max:1,step:0.02,def:0.78}],states:['Tree','Empty void']};
export function draw(p){const r=Math.min(1.55,ret(p.depth)),ix=p.x+r,iy=p.y+r*.82,iw=p.w-2*r,ih=p.h-r*1.45;
 let s=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.c1}"/>`;
 s+=`<rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="#dfe9e4"/>`;
 s+=`<polygon points="${p.x},${p.y} ${f(ix)},${f(iy)} ${f(ix)},${f(iy+ih)} ${p.x},${p.y+p.h}" fill="${shade(p.c1,-.16)}"/>`;
 s+=`<polygon points="${p.x+p.w},${p.y} ${f(ix+iw)},${f(iy)} ${f(ix+iw)},${f(iy+ih)} ${p.x+p.w},${p.y+p.h}" fill="${shade(p.c1,-.42)}"/>`;
 s+=`<polygon points="${p.x},${p.y} ${p.x+p.w},${p.y} ${f(ix+iw)},${f(iy)} ${f(ix)},${f(iy)}" fill="${shade(p.c1,-.5)}"/>`;
 s+=`<polygon points="${p.x},${p.y+p.h} ${p.x+p.w},${p.y+p.h} ${f(ix+iw)},${f(iy+ih)} ${f(ix)},${f(iy+ih)}" fill="#cbb99b"/>`;
 for(let i=1;i<6;i++)s+=`<line x1="${f(p.x+p.w*i/6)}" y1="${p.y+p.h}" x2="${f(ix+iw*i/6)}" y2="${f(iy+ih)}" stroke="#a68f6d" stroke-width=".035"/>`;
 if(p.state!=='Empty void')s+=tree(ix+iw*.52,iy+ih-.15,ih*(p.dyn?.treeSize??.78),61,iw*.52*(p.dyn?.treeSize??.78)/.78);
 s+=`<rect x="${f(ix+iw*.08)}" y="${f(iy+ih*.34)}" width="${f(iw*.2)}" height="${f(ih*.42)}" fill="#b9cdd2" opacity=".75"/>`;
 s+=`<rect x="${f(ix+iw*.74)}" y="${f(iy+ih*.28)}" width="${f(iw*.18)}" height="${f(ih*.48)}" fill="#b9cdd2" opacity=".65"/>`;
 s+=hatch(p.x+p.w-r,p.y,r,p.h,p.id+'cv',.42,.14);
 s+=ink(ix,iy,iw,ih,.055)+ink(p.x,p.y,p.w,p.h,.085);return s;}
