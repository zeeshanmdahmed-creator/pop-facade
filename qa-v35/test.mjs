// PopFacade v3.5 QA — all 524 presets revised with new Batch 1-11 elements
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..'); const PORT=8993;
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
 if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,1200));return r.result?.result?.value;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'},sessionId);
 fs.writeFileSync(path.join(here,name),Buffer.from(r.result.data,'base64'));console.log('shot',name);};
const assert=(c,m)=>{if(!c)throw new Error('ASSERT '+m);console.log('ok',m);};
await send('Page.navigate',{url:`http://127.0.0.1:${PORT}/`},sessionId);await sleep(700);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:`http://127.0.0.1:${PORT}/`},sessionId);await sleep(3500);
const R={};
R.initial=await ev(`(()=>{const PF=window.__PF,S=PF.getState();return{
 version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],
 elements:PF.ELEMENTS.length,hand:PF.HAND_DRAWN_COUNT,param:PF.PARAMETRIC_COUNT,
 grassBtn:document.getElementById('grassBtn')?.textContent,grassState:S.view.grass,
 stageGrass:document.getElementById('stage').innerHTML.includes('pf-grass'),
 essentials:PF.BOSS_ESSENTIAL_ITEMS.length,
 nan:document.getElementById('stage').innerHTML.includes('NaN')};})()`);
console.log('INITIAL',R.initial);
assert(R.initial.version==='v3.5','version v3.5');
assert(R.initial.elements===5000&&R.initial.hand===5000&&R.initial.param===0,'5000 hand-drawn, 0 parametric');
assert(/Grass: Off/.test(R.initial.grassBtn)&&R.initial.grassState===false&&!R.initial.stageGrass,'Grass default OFF, no pf-grass');
assert(!R.initial.nan,'no NaN first load');
// all 524 presets: usage diversity + integrity
R.presets=await ev(`(()=>{const PF=window.__PF;const usage=new Set(),batches=new Set(),cats=new Set();
 let variant=0,unknown=0,grassNamed=0,min=99,max=0,names=new Set(),hashes=new Set();
 const check=items=>{min=Math.min(min,items.length);max=Math.max(max,items.length);
   hashes.add(items.map(a=>(a.type||a[0])+'@'+(a.x??a[1])+','+(a.y??a[2])).join('|'));
   for(const a of items){const t=a.type||a[0],e=PF.byId[t];
     if(!e){unknown++;continue;} if(e.variant)variant++;
     if(/grass|hedge|planter|foliage|tree|garden/i.test(e.id+' '+e.name))grassNamed++;
     usage.add(t);cats.add(e.cat);batches.add(e.batch||'Original');}};
 PF.CURATED.forEach((c,i)=>{names.add(c.name);PF.BUILTIN_PRESETS[i].apply();check(PF.getState().items);});
 for(const m of PF.GEN_PRESETS){names.add(m.name);check(PF.buildGeneratedPreset(m).items);}
 return{uniqueUsed:usage.size,cats:[...cats].sort(),batches:[...batches].sort(),
   variant,unknown,grassNamed,min,max,names:names.size,hashes:hashes.size};})()`);
console.log('PRESETS',R.presets);
assert(R.presets.uniqueUsed>3000,'presets showcase >3000 distinct elements, n='+R.presets.uniqueUsed);
assert(R.presets.cats.length===10,'all 10 categories used in presets');
assert(R.presets.batches.length===12,'Original + Batches 1-11 all used');
assert(R.presets.variant===0&&R.presets.unknown===0&&R.presets.grassNamed===0,'no variant/unknown/grass-named in presets');
assert(R.presets.min>=15&&R.presets.names===524&&R.presets.hashes===524,'524 unique proper presets, min>=15');
// preset search + filters via UI
await ev(`document.querySelector('[data-left-tab-btn="presets"]')?.click()`);await sleep(400);
R.search=await ev(`(()=>{const s=document.getElementById('presetSearch');
  s.value='#124';s.dispatchEvent(new Event('input',{bubbles:true}));
  return{count:document.getElementById('presetCount')?.textContent,
    items:[...document.querySelectorAll('#presetList .preset-item')].map(n=>n.innerText.trim()).slice(0,3)};})()`);
console.log('SEARCH #124',R.search);
assert(R.search.items.some(t=>t.includes('#124')),'preset search #124 works');
await ev(`(()=>{const s=document.getElementById('presetSearch');s.value='';
  s.dispatchEvent(new Event('input',{bubbles:true}));
  const f=document.getElementById('presetFloors');f.value='4';
  f.dispatchEvent(new Event('change',{bubbles:true}));})()`);await sleep(400);
R.filter=await ev(`({count:document.getElementById('presetCount')?.textContent,
  first:document.querySelector('#presetList [data-genpreset]')?.innerText.trim()})`);
console.log('FILTER G+4',R.filter);
assert(/G\+4/.test(R.filter.first||''),'floors filter shows G+4 first');
await ev(`(()=>{const f=document.getElementById('presetFloors');f.value='';
  f.dispatchEvent(new Event('change',{bubbles:true}));})()`);await sleep(300);
// load Boss G+4 curated + generated #124 via UI clicks, grips on an element
R.boss=await ev(`(()=>{const b=document.querySelector('[data-preset="23"]');b?.click();
  const S=window.__PF.getState();return{name:S.project.name,items:S.items.length,
   nan:document.getElementById('stage').innerHTML.includes('NaN')};})()`);
await sleep(500);console.log('BOSS G+4',R.boss);
assert(R.boss.items>=15&&!R.boss.nan,'Boss G+4 loads proper, no NaN');
await shot('desktop-v35-boss-g4.png');
R.grips=await ev(`(()=>{window.__PF.select(2);
  return[...document.querySelectorAll('[data-grip]')].map(g=>g.dataset.grip);})()`);
await sleep(400);console.log('GRIPS',R.grips);
assert(R.grips.length>=4,'dynamic grips present on preset element');
// depth + colourways regression
await ev(`document.getElementById('depthBtn').click()`);await sleep(500);
R.depth=await ev(`document.getElementById('depthBtn').textContent`);
assert(/Off/.test(R.depth),'Depth Off works');
await shot('desktop-v35-depth-off.png');
await ev(`document.getElementById('depthBtn').click()`);await sleep(400);
await ev(`document.getElementById('colourwayBtn').click()`);await sleep(700);
R.cw=await ev(`({cards:document.querySelectorAll('.cw-card').length,
 grass:document.getElementById('cwGrid').innerHTML.includes('pf-grass')})`);
assert(R.cw.cards===6&&!R.cw.grass,'6 colourways, no grass when off');
await shot('desktop-v35-colourways.png');
await ev(`document.getElementById('cwClose').click()`);await sleep(300);
// iPad portrait + landscape, preset loaded
await send('Emulation.setDeviceMetricsOverride',{width:1024,height:1366,deviceScaleFactor:2,mobile:true},sessionId);
await sleep(800);
R.ipad=await ev(`({overflowX:document.documentElement.scrollWidth>innerWidth+1,
 grassBtn:document.getElementById('grassBtn')?.textContent,svg:!!document.getElementById('sheet')})`);
assert(!R.ipad.overflowX&&R.ipad.svg,'iPad portrait no overflow');
await shot('ipad129-v35.png');
await send('Emulation.setDeviceMetricsOverride',{width:1366,height:1024,deviceScaleFactor:2,mobile:true},sessionId);
await sleep(800);
R.ipadLand=await ev(`({overflowX:document.documentElement.scrollWidth>innerWidth+1})`);
assert(!R.ipadLand.overflowX,'iPad landscape no overflow');
await shot('ipad129-landscape-v35.png');
console.log('RESULTS',JSON.stringify(R,null,1));
console.log('ERRORS',JSON.stringify(errors));
fs.writeFileSync(path.join(here,'results-v35.json'),JSON.stringify({R,errors},null,1));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
