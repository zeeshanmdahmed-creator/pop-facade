import {f,shade,ink,hatch,glass,ret} from '../depth/engine.js';
export const meta={id:'cantilevered-cube-room',name:'Cantilevered Cube Room',cat:'Signature Elements',w:8,h:7,depth:60,c1:'#3a3a3e',c2:'#c3d5da',dyn:[{key:'projection',label:'Cube projection',min:0.3,max:2.4,step:0.1,def:1.6}],states:['Glass','Solid']};
export function draw(p){const r=Math.min(p.dyn?.projection??1.6,ret(p.depth)+.8),fx=p.x, fy=p.y+r*.75, fw=p.w-r, fh=p.h-r*.75;
 let s=`<polygon points="${f(fx+fw*.15)},${f(fy+fh+.25)} ${f(fx+fw)},${f(fy+fh+.25)} ${f(p.x+p.w)},${f(p.y+p.h)} ${f(fx+fw*.3)},${f(p.y+p.h)}" fill="#3c3a36" opacity=".28"/>`;
 s+=hatch(fx+fw*.2,fy+fh+.2,fw*.75,.75,p.id+'cc',.35,.15);
 s+=`<polygon points="${fx},${fy} ${f(fx+r)},${p.y} ${f(p.x+p.w)},${p.y} ${f(fx+fw)},${fy}" fill="${shade(p.c1,.32)}"/>`;
 s+=`<polygon points="${f(fx+fw)},${fy} ${f(p.x+p.w)},${p.y} ${f(p.x+p.w)},${f(p.y+p.h-.75)} ${f(fx+fw)},${f(fy+fh)}" fill="${shade(p.c1,-.28)}"/>`;
 s+=`<rect x="${fx}" y="${fy}" width="${f(fw)}" height="${f(fh)}" fill="${p.c1}"/>`;
 s+=p.state==='Solid'?`<rect x="${f(fx+fw*.09)}" y="${f(fy+fh*.1)}" width="${f(fw*.82)}" height="${f(fh*.72)}" fill="${shade(p.c1,.18)}"/>`:glass(p,fx+fw*.09,fy+fh*.1,fw*.82,fh*.72,p.c2);
 s+=`<line x1="${f(fx+fw*.5)}" y1="${f(fy+fh*.1)}" x2="${f(fx+fw*.5)}" y2="${f(fy+fh*.82)}" stroke="${p.c1}" stroke-width=".12"/>`;
 s+=`<rect x="${fx}" y="${f(fy+fh*.86)}" width="${f(fw)}" height="${f(fh*.14)}" fill="${shade(p.c1,-.15)}"/>`;
 s+=`<circle cx="${f(fx+fw*.82)}" cy="${f(fy+fh*.93)}" r=".11" fill="#ffe2ae"/>`;
 return s+ink(fx,fy,fw,fh,.08);}
