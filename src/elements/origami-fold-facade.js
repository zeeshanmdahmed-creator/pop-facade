import {f,shade,ink,hatch,ret} from '../depth/engine.js';
export const meta={id:'origami-fold-facade',name:'Origami Fold Facade',cat:'Signature Elements',w:9,h:9,depth:18,c1:'#e8dcc2',c2:'#a85f36',dyn:[{key:'folds',label:'Fold density',min:3,max:9,step:1,def:5}],states:['Folded','Flat']};
export function draw(p){const r=ret(p.depth);let s=`<polygon points="${f(p.x+p.w)},${p.y} ${f(p.x+p.w+r)},${f(p.y+r*.7)} ${f(p.x+p.w+r)},${f(p.y+p.h+r*.4)} ${f(p.x+p.w)},${p.y+p.h}" fill="${shade(p.c1,-.45)}"/>`;
 const cols=Math.round(p.dyn?.folds??5),rows=Math.max(3,Math.round(cols*p.h/Math.max(1,p.w))),cw=p.w/cols,ch=p.h/rows;
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=p.x+i*cw,y=p.y+j*ch,flip=(i+j)%2===0;
  const tones=p.state==='Flat'?[.06,.02,-.02,.04]:[.28,-.05,-.34,.12];
  if(flip){s+=`<polygon points="${f(x)},${f(y)} ${f(x+cw)},${f(y)} ${f(x)},${f(y+ch)}" fill="${shade(p.c1,tones[(i+j)%4])}"/><polygon points="${f(x+cw)},${f(y)} ${f(x+cw)},${f(y+ch)} ${f(x)},${f(y+ch)}" fill="${shade(p.c2,tones[(i*2+j)%4]-.08)}" opacity=".88"/>`;}
  else{s+=`<polygon points="${f(x)},${f(y)} ${f(x+cw)},${f(y)} ${f(x+cw)},${f(y+ch)}" fill="${shade(p.c2,tones[(i+j+1)%4])}" opacity=".88"/><polygon points="${f(x)},${f(y)} ${f(x+cw)},${f(y+ch)} ${f(x)},${f(y+ch)}" fill="${shade(p.c1,tones[(i+j+2)%4])}"/>`;}
  s+=`<line x1="${f(x)}" y1="${f(y)}" x2="${f(x+cw)}" y2="${f(y+ch)}" stroke="#23211e" stroke-width=".035" opacity=".65"/>`;}
 s+=hatch(p.x+p.w*.62,p.y,p.w*.38,p.h,p.id+'of',.22,.17)+ink(p.x,p.y,p.w,p.h,.07);return s;}
