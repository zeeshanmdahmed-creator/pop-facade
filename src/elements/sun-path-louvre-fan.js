import {f,shade,ink,glass} from '../depth/engine.js';
export const meta={id:'sun-path-louvre-fan',name:'Sun-Path Louvre Fan',cat:'Signature Elements',w:9,h:7,depth:14,c1:'#a9744f',c2:'#c3d5da',dyn:[{key:'louvres',label:'Louvre count',min:5,max:25,step:1,def:13}],states:['Noon','Morning']};
export function draw(p){let s=glass(p,p.x,p.y,p.w,p.h,p.c2);
 const cx=p.x+p.w/2,cy=p.y+p.h-.35,R=Math.min(p.w*.48,p.h-.6);
 s+=`<path d="M${f(cx-R-0.45)},${f(cy)} A${f(R+.45)},${f(R+.45)} 0 0 1 ${f(cx+R+.45)},${f(cy)}" fill="none" stroke="#23211e" stroke-width=".045" stroke-dasharray=".34 .22"/>`;
 const n=Math.round(p.dyn?.louvres??13);
 for(let i=0;i<n;i++){const a=Math.PI*(i/(n-1)),x2=cx+Math.cos(a)*R,y2=cy-Math.sin(a)*R;
  const wdt=.16+Math.sin(a)*.2;
  s+=`<polygon points="${f(cx-wdt)},${f(cy)} ${f(cx+wdt)},${f(cy)} ${f(x2+wdt*.7)},${f(y2)} ${f(x2-wdt*.7)},${f(y2)}" fill="${shade(p.c1,-.3+Math.sin(a)*.42)}" opacity=".94"/>`;
  s+=`<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${shade(p.c1,-.55)}" stroke-width=".04"/>`;}
 for(const rr of [.42,.72,1])s+=`<path d="M${f(cx-R*rr)},${f(cy)} A${f(R*rr)},${f(R*rr)} 0 0 1 ${f(cx+R*rr)},${f(cy)}" fill="none" stroke="#23211e" stroke-width=".055"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r=".34" fill="#3a3a3e"/><circle cx="${f(cx)}" cy="${f(cy)}" r=".14" fill="#ffe2ae"/>`;
 const sunA=p.state==='Morning'?2.55:.78;s+=`<circle cx="${f(cx+Math.cos(sunA)*R*1.02)}" cy="${f(cy-Math.sin(sunA)*R*1.02)}" r=".3" fill="#e8c48a" stroke="#23211e" stroke-width=".045"/>`;
 return s+ink(p.x,p.y,p.w,p.h,.06);}
