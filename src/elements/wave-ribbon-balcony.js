import {f,shade,ink,hatch,foliage} from '../depth/engine.js';
export const meta={id:'wave-ribbon-balcony',name:'Wave Ribbon Balcony',cat:'Signature Elements',w:12,h:5,depth:42,c1:'#f2ecdd',c2:'#9a6a42',dyn:[{key:'amp',label:'Wave amplitude',min:0.1,max:1.6,step:0.05,def:0.85}],states:['Planter','Bare']};
export function draw(p){const top=p.y+p.h*.38,amp=Math.min(p.dyn?.amp??.85,p.h*.34);let wave=`M${f(p.x)},${f(top)}`;
 for(let i=1;i<=24;i++){const x=p.x+p.w*i/24,y=top+Math.sin(i/24*Math.PI*2.2)*amp;wave+=` L${f(x)},${f(y)}`;}
 let s=`<rect x="${f(p.x+.2)}" y="${p.y}" width="${f(p.w-.4)}" height="${f(p.h*.42)}" fill="#c9d9dc" opacity=".38"/>`;
 for(let i=0;i<=8;i++){const x=p.x+p.w*i/8;s+=`<line x1="${f(x)}" y1="${f(p.y+.15)}" x2="${f(x)}" y2="${f(top+Math.sin(i/8*Math.PI*2.2)*amp)}" stroke="#3c3c40" stroke-width=".07"/>`;}
 s+=`<path d="${wave} L${f(p.x+p.w)},${f(p.y+p.h)} L${p.x},${f(p.y+p.h)} Z" fill="${p.c1}"/>`;
 s+=`<path d="${wave}" fill="none" stroke="#23211e" stroke-width=".11"/>`;
 let wave2=`M${f(p.x)},${f(top+p.h*.34)}`;for(let i=1;i<=24;i++){wave2+=` L${f(p.x+p.w*i/24)},${f(top+p.h*.34+Math.sin(i/24*Math.PI*2.2+.5)*amp*.8)}`;}
 s+=`<path d="${wave2}" fill="none" stroke="${shade(p.c2,-.2)}" stroke-width=".09"/>`;
 s+=hatch(p.x+p.w*.55,top+amp,p.w*.45,p.h*.55,p.id+'wr',.25,.16);
 s+=p.state==='Bare'?'':foliage(p.x+.4,top-amp-.55,p.w*.32,.7,'#6f9163',31,.55)+foliage(p.x+p.w*.62,top-amp-.4,p.w*.3,.65,'#6f9163',37,.5);
 s+=ink(p.x,p.y+p.h-.02,p.w,.05,.06);return s;}
