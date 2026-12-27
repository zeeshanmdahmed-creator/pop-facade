import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..');
const srv=spawn('python3',['-m','http.server','8964','--directory',root],{stdio:'ignore'});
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
 if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,900));return r.result?.result?.value;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'},sessionId);
 fs.writeFileSync(path.join(here,name),Buffer.from(r.result.data,'base64'));console.log('shot',name);};
const t0=Date.now();
await send('Page.navigate',{url:'http://127.0.0.1:8964/'},sessionId);await sleep(500);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:'http://127.0.0.1:8964/'},sessionId);await sleep(3000);
const R={loadMs:Date.now()-t0};
R.counts=await ev(`(()=>{const PF=window.__PF;const cats={};PF.ELEMENTS.forEach(e=>cats[e.cat]=(cats[e.cat]||0)+1);
 return {version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],
 elements:PF.ELEMENTS.length,uniqueIds:new Set(PF.ELEMENTS.map(e=>e.id)).size,
 uniqueNames:new Set(PF.ELEMENTS.map(e=>e.name)).size,cats,
 genPresets:PF.GEN_PRESETS.length,collections:PF.COLLECTIONS.map(c=>c[0]),
 libDomItems:document.querySelectorAll('#libList [data-add]').length,
 presetDomItems:document.querySelectorAll('#presetList [data-preset],[data-genpreset]').length,
 libCount:document.getElementById('libCount').textContent,
 presetCount:document.getElementById('presetCount').textContent,
 nan:document.getElementById('stage').innerHTML.includes('NaN')};})()`);
console.log('COUNTS',JSON.stringify(R.counts,null,1));
// search performance
R.search=await ev(`(()=>{const t=performance.now();const inp=document.getElementById('libSearch');
 inp.value='jaali';inp.dispatchEvent(new Event('input',{bubbles:true}));
 const ms=performance.now()-t;return {ms:Math.round(ms),
  count:document.getElementById('libCount').textContent.slice(0,80),
  dom:document.querySelectorAll('#libList [data-add]').length};})()`);
await ev(`(()=>{const inp=document.getElementById('libSearch');inp.value='';inp.dispatchEvent(new Event('input',{bubbles:true}));
 const sel=document.getElementById('libCat');sel.value='cat:Windows';sel.dispatchEvent(new Event('change',{bubbles:true}));})()`);
await sleep(400);
R.windowsCat=await ev(`document.getElementById('libCount').textContent.slice(0,120)`);
R.showMore=await ev(`(()=>{const before=document.querySelectorAll('#libList [data-add]').length;
 document.getElementById('libMore')?.click();
 return {before,after:document.querySelectorAll('#libList [data-add]').length};})()`);
// add a variant element + grips
R.addVariant=await ev(`(()=>{const btn=document.querySelector('#libList [data-add^="var-"]');
 const name=btn.textContent.slice(0,60);btn.click();return name;})()`);
await sleep(600);
R.grips=await ev(`({grips:[...document.querySelectorAll('.dyn-grip')].map(g=>g.dataset.grip),
 insp:document.querySelector('.insp-name')?.textContent,
 inspCat:document.querySelector('.insp-cat')?.textContent,
 nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
// preset filter + load generated samples
for(const idx of [0,123,250,499]){
  R['preset'+idx]=await ev(`(()=>{const PF=window.__PF;const m=PF.GEN_PRESETS[${idx}];
    PF.applyGenerated(m);return m.name;})()`);
  // trigger render via zoom fit click
  await ev(`document.querySelector('[data-view="fit"]').click()`);await sleep(500);
  R['preset'+idx+'Render']=await ev(`({els:document.querySelectorAll('#stage .el').length,
    nan:document.getElementById('stage').innerHTML.includes('NaN'),
    title:document.getElementById('stageTitle').textContent})`);
  if(idx===123)await shot('desktop-v20-generated-preset.png');
}
// preset search UI
await ev(`(()=>{const inp=document.getElementById('presetSearch');inp.value='Hyderabadi';
 inp.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(400);
R.presetSearch=await ev(`({count:document.getElementById('presetCount').textContent,
 dom:document.querySelectorAll('#presetList [data-genpreset]').length})`);
await ev(`(()=>{const inp=document.getElementById('presetSearch');inp.value='';
 inp.dispatchEvent(new Event('input',{bubbles:true}));
 const f=document.getElementById('presetFloors');f.value='4';f.dispatchEvent(new Event('change',{bubbles:true}));})()`);
await sleep(400);
R.presetFloorFilter=await ev(`document.getElementById('presetCount').textContent`);
// iPad viewports
for(const [w,h,name] of [[1024,1366,'ipad129-portrait-v20'],[1366,1024,'ipad129-landscape-v20']]){
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:2,mobile:true},sessionId);
 await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5},sessionId);
 await sleep(700);
 R[name]=await ev(`({inner:[innerWidth,innerHeight],overflowX:document.documentElement.scrollWidth>innerWidth+1,
   svg:!!document.getElementById('sheet'),nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
 await shot(name+'.png');
}
// library sheet on iPad
await send('Emulation.setDeviceMetricsOverride',{width:1024,height:1366,deviceScaleFactor:2,mobile:true},sessionId);await sleep(500);
await ev(`document.getElementById('libToggle')?.click()`);await sleep(600);
await shot('ipad129-library-v20.png');
R.libSheet=await ev(`({bodyClass:document.body.className,
 dom:document.querySelectorAll('#libList [data-add]').length})`);
await send('Emulation.setDeviceMetricsOverride',{width:1400,height:1100,deviceScaleFactor:1,mobile:false},sessionId);
await ev(`window.__closeSheets&&window.__closeSheets()`);await sleep(500);
await ev(`document.getElementById('depthBtn').click()`);await sleep(600);
R.depthOff=await ev(`(()=>{const svg=document.getElementById('sheet').outerHTML;return {
 btn:document.getElementById('depthBtn').textContent,
 shadowFill:svg.includes('#3c3a36'),gradientFill:svg.includes('url(#'),
 nan:svg.includes('NaN')};})()`);
await shot('desktop-v20-depth-off.png');
await ev(`document.getElementById('depthBtn').click()`);await sleep(400);
R.depthOn=await ev(`document.getElementById('depthBtn').textContent`);
console.log('RESULTS',JSON.stringify(R,null,1));
console.log('ERRORS',JSON.stringify(errors));
fs.writeFileSync(path.join(here,'results-v20.json'),JSON.stringify({R,errors},null,1));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
