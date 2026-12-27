// PopFacade v3.5 preset audit — usage diversity + geometry, all 524 presets.
// Usage: node audit.mjs before|after
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const label=process.argv[2]||'after';
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..'); const PORT=8991;
const srv=spawn('python3',['-m','http.server',String(PORT),'--directory',root],{stdio:'ignore'});
const chrome=spawn(`${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
 ['--headless=new','--no-sandbox','--remote-debugging-port=0','--window-size=1400,1100','about:blank'],{stdio:['ignore','pipe','pipe']});
const wsUrl=await new Promise((res,rej)=>{let b='';chrome.stderr.on('data',d=>{b+=d;const m=b.match(/DevTools listening on (ws:\S+)/);if(m)res(m[1]);});setTimeout(()=>rej(new Error('chrome timeout')),20000);});
const browser=new WebSocket(wsUrl);await new Promise(r=>browser.on('open',r));
let id=0;const pending=new Map(),listeners=[];
browser.on('message',raw=>{const m=JSON.parse(raw);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}else listeners.forEach(f=>f(m));});
const send=(method,params={},sessionId)=>new Promise(r=>{const i=++id;pending.set(i,r);browser.send(JSON.stringify({id:i,method,params,...(sessionId?{sessionId}:{})}));});
const{result:{targetId}}=await send('Target.createTarget',{url:'about:blank'});
const{result:{sessionId}}=await send('Target.attachToTarget',{targetId,flatten:true});
const errors=[];listeners.push(m=>{if(m.sessionId!==sessionId)return;
 if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.exception?.description||m.params.exceptionDetails?.text);
 if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args?.map(a=>a.value||a.description).join(' '));});
await send('Page.enable',{},sessionId);await send('Runtime.enable',{},sessionId);
const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true},sessionId);
 if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,1500));return r.result?.result?.value;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
await send('Page.navigate',{url:`http://127.0.0.1:${PORT}/`},sessionId);await sleep(700);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:`http://127.0.0.1:${PORT}/`},sessionId);await sleep(3500);

const audit=await ev(`(()=>{
 const PF=window.__PF, byId=PF.byId;
 const presets=[];
 PF.CURATED.forEach((c,i)=>{PF.BUILTIN_PRESETS[i].apply();
   presets.push({kind:'curated',name:c.name,plot:c.plot,floors:c.floors,
   items:PF.getState().items.map(it=>[it.type,it.x,it.y,it.w,it.h,it.depth,it.c1,it.c2])});});
 for(const m of PF.GEN_PRESETS){const b=PF.buildGeneratedPreset(m);
   presets.push({kind:'generated',name:m.name,plot:b.plot,floors:b.floors,items:b.items});}
 const usage=new Map(), perCat={}, perBatch={}, hashes=new Set();
 let unknown=0,variant=0,grassNamed=0;
 const rows=presets.map(p=>{
   const items=p.items.map(a=>({type:a[0],x:a[1],y:a[2],w:a[3],h:a[4],c1:a[6],c2:a[7]}));
   hashes.add(items.map(i=>i.type+'@'+i.x+','+i.y+','+i.w+'x'+i.h).join('|')+'/'+p.plot+'/'+p.floors);
   const colours=new Set(); let distort=0,oob=0; const distortList=[],overlapList=[];
   // building bounds replicate buildingGeom
   const total=(p.floors+1)*10.5+4, hU=Math.min(23,total*0.80), top=28.7-hU;
   const bw=Math.max(13,Math.min(27,p.plot*0.86,p.plot*hU/total*1.45)), bx=20-bw/2;
   for(const i of items){const e=byId[i.type];
     if(!e){unknown++;continue;} if(e.variant)variant++;
     if(/grass|hedge|planter|foliage|tree|garden/i.test(e.id+' '+e.name))grassNamed++;
     usage.set(i.type,(usage.get(i.type)||0)+1);
     perCat[e.cat]=(perCat[e.cat]||0)+1;
     const b=e.batch||'Original'; perBatch[b]=(perBatch[b]||0)+1;
     colours.add(i.c1);colours.add(i.c2);
     const def=(e.w||i.w)/(e.h||i.h), ratio=(i.w/i.h)/def;
     // bands/panels/ties are stretched full-width/full-height by design;
     // distortion only counts foreground pieces (balcony/window/door/gate)
     if(['Balconies','Windows','Doors','Gates & Compound'].includes(e.cat)
        &&(ratio>1.65||ratio<1/1.65)){distort++;distortList.push(i.type+' '+ratio.toFixed(2));}
     if(i.x<bx-0.75||i.x+i.w>bx+bw+0.75||i.y<top-0.35||i.y+i.h>28.85)oob++;
   }
   // overlap: foreground pairs only — exempt deliberate layering where one
   // item is a background panel (frame/clad/tie/slab/roof/hedge) or a small
   // accent sitting on a larger host (washer/planter/lantern/totem/railing).
   const BG=/portal-recess|slab|parapet|hedge|frame|cladding|panels|wall|screen|tie|roof|deck|pergola-raft|wave-parapet/i;
   const ACC=/washer|planter|lantern|totem|railing|rail|sign|number|light|vent|shutter/i;
   let overlap=0;
   for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++){
     const A=items[a],B=items[b],ea=byId[A.type],eb=byId[B.type]; if(!ea||!eb)continue;
     if(BG.test(A.type)||BG.test(B.type))continue;
     if(ea.cat==='Cladding & Panels'||eb.cat==='Cladding & Panels')continue;
     if(ea.cat==='Structural & Projections'||eb.cat==='Structural & Projections')continue;
     if(ACC.test(A.type)||ACC.test(B.type))continue;
     const ox=Math.min(A.x+A.w,B.x+B.w)-Math.max(A.x,B.x);
     const oy=Math.min(A.y+A.h,B.y+B.h)-Math.max(A.y,B.y);
     // deliberate layering: one piece sits inside a larger host panel
     if(ox>0&&oy>0&&(ox*oy)/Math.min(A.w*A.h,B.w*B.h)>0.82)continue;
     if(ox>0.3&&oy>0.3&&(ox*oy)/Math.min(A.w*A.h,B.w*B.h)>0.16){overlap++;
       overlapList.push(ea.cat+':'+A.type+' <> '+eb.cat+':'+B.type);}
   }
   const hasRoof=items.some(i=>i.y<top+1.6);
   const hasGround=items.some(i=>i.y+i.h>26.2&&/gate|door|shutter|portal|entry|pilotis/i.test(i.type+' '+(byId[i.type]?.cat||'')));
   const uniq=new Set(items.map(i=>i.type)).size;
   return {kind:p.kind,name:p.name,count:items.length,uniq,colours:colours.size,distort,oob,overlap,hasRoof,hasGround,distortList,overlapList};
 });
 const sum=(k,arr=rows)=>arr.reduce((s,r)=>s+r[k],0);
 const grp=k=>{const c=rows.filter(r=>r.kind===k);return{n:c.length,min:Math.min(...c.map(r=>r.count)),
   avg:+(sum('count',c)/c.length).toFixed(1),max:Math.max(...c.map(r=>r.count)),
   avgUniq:+(sum('uniq',c)/c.length).toFixed(1),overlapPresets:c.filter(r=>r.overlap).length,
   overlapPairs:sum('overlap',c),distort:sum('distort',c),oob:sum('oob',c),
   noRoof:c.filter(r=>!r.hasRoof).length,noGround:c.filter(r=>!r.hasGround).length,
   maxColours:Math.max(...c.map(r=>r.colours)),avgColours:+(sum('colours',c)/c.length).toFixed(1)};};
 const top=[...usage.entries()].sort((a,b)=>b[1]-a[1]).slice(0,15);
 const batchUniq={}; for(const t of usage.keys()){const b=byId[t].batch||'Original';batchUniq[b]=(batchUniq[b]||0)+1;}
 const catUniq={}; for(const t of usage.keys()){const c=byId[t].cat;catUniq[c]=(catUniq[c]||0)+1;}
 return {version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],
   elements:PF.ELEMENTS.length,hand:PF.HAND_DRAWN_COUNT,param:PF.PARAMETRIC_COUNT,
   presets:rows.length,uniqueNames:new Set(rows.map(r=>r.name)).size,uniqueHashes:hashes.size,
   uniqueElementsUsed:usage.size,usagePct:+(usage.size/PF.ELEMENTS.length*100).toFixed(1),
   totalPlacements:sum('count'),unknown,variant,grassNamedPlacements:grassNamed,
   perCatPlacements:perCat,perCatUnique:catUniq,perBatchPlacements:perBatch,perBatchUnique:batchUniq,
   topRepeats:top,curated:grp('curated'),generated:grp('generated'),
   worstOverlap:rows.filter(r=>r.overlap).sort((a,b)=>b.overlap-a.overlap).slice(0,8),
   worstDistort:rows.filter(r=>r.distort).sort((a,b)=>b.distort-a.distort).slice(0,8),
   overlapPairTypes:Object.entries(rows.flatMap(r=>r.overlapList)
     .reduce((m,s)=>{const k=s.replace(/:[^ ]+ <>/,': <>').replace(/:[^ ]+$/,'');m[k]=(m[k]||0)+1;return m;},{}))
     .sort((a,b)=>b[1]-a[1]).slice(0,15),
   distortTypes:Object.entries(rows.flatMap(r=>r.distortList)
     .reduce((m,s)=>{const k=s.split(' ')[0];m[k]=(m[k]||0)+1;return m;},{}))
     .sort((a,b)=>b[1]-a[1]).slice(0,15)};
})()`);
console.log(JSON.stringify(audit,null,1));
fs.writeFileSync(path.join(here,`audit-${label}.json`),JSON.stringify(audit,null,1));

// contact-sheet sample renders: all 24 curated + 24 generated stratified
const shotStage=async file=>{
  const box=await ev(`(()=>{const r=document.getElementById('stage').getBoundingClientRect();
    return{x:r.x,y:r.y,width:r.width,height:r.height};})()`);
  const r=await send('Page.captureScreenshot',{format:'png',clip:{...box,scale:0.55}},sessionId);
  fs.writeFileSync(file,Buffer.from(r.result.data,'base64'));};
const dir=path.join(here,'shots-'+label);fs.mkdirSync(dir,{recursive:true});
for(let i=0;i<24;i++){
  await ev(`window.__PF.BUILTIN_PRESETS[${i}].apply();window.__PF.select(-1);`);await sleep(160);
  await shotStage(path.join(dir,`curated-${String(i).padStart(2,'0')}.png`));
}
const genIdx=[0,1,2,3,20,41,62,83,104,125,146,167,188,209,230,251,292,333,374,415,456,477,498,499];
for(const idx of genIdx){
  await ev(`window.__PF.applyGenerated(window.__PF.GEN_PRESETS[${idx}]);window.__PF.select(-1);`);await sleep(160);
  await shotStage(path.join(dir,`gen-${String(idx+1).padStart(3,'0')}.png`));
}
console.log('errors',errors);
fs.writeFileSync(path.join(here,`errors-${label}.json`),JSON.stringify(errors));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
