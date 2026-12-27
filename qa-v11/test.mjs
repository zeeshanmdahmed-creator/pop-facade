import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..');
const srv=spawn('python3',['-m','http.server','8962','--directory',root],{stdio:'ignore'});
const chrome=spawn(`${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
 ['--headless=new','--no-sandbox','--remote-debugging-port=0','--window-size=1500,1050','about:blank'],{stdio:['ignore','pipe','pipe']});
const wsUrl=await new Promise((res,rej)=>{let b='';chrome.stderr.on('data',d=>{b+=d;const m=b.match(/DevTools listening on (ws:\/\/\S+)/);if(m)res(m[1]);});setTimeout(()=>rej(new Error('chrome timeout')),20000);});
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
 if(r.result?.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0,800));return r.result?.result?.value;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shot=async name=>{const r=await send('Page.captureScreenshot',{format:'png'},sessionId);
 fs.writeFileSync(path.join(here,name),Buffer.from(r.result.data,'base64'));console.log('shot',name);};
await send('Page.navigate',{url:'http://127.0.0.1:8962/'},sessionId);await sleep(3000);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:'http://127.0.0.1:8962/'},sessionId);await sleep(3000);
const lib=await ev(`(()=>{const cats=[...document.querySelectorAll('#libList .cat')].map(c=>c.textContent);
 const items=document.querySelectorAll('#libList [data-add]').length;
 const presets=[...document.querySelectorAll('#presetList [data-preset]')].map(b=>b.textContent.trim());
 return {version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],cats,items,presets};})()`);
console.log(JSON.stringify(lib,null,1));
// all presets load
const presetResults=[];
for(let i=0;i<lib.presets.length;i++){
  await ev(`document.querySelectorAll('#presetList [data-preset]')[${i}].click()`);await sleep(350);
  const r=await ev(`({title:document.getElementById('stageTitle').textContent,els:document.querySelectorAll('#stage .el').length,
    nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
  presetResults.push({i,name:lib.presets[i],...r});
}
console.log('PRESETS',JSON.stringify(presetResults));
// boss presets are last 4 (20..23): screenshot G+4 (23) desktop
await ev(`document.querySelectorAll('#presetList [data-preset]')[23].click()`);await sleep(700);
await shot('desktop-v11-boss-g4.png');
await ev(`document.querySelectorAll('#presetList [data-preset]')[20].click()`);await sleep(700);
await shot('desktop-v11-boss-g1.png');
// COLOURWAYS: open, count cards, distinct fills, screenshot, apply #2 Navy/White, verify wall/accent changed
const before=await ev(`({wall:document.getElementById('pWall').value,accent:document.getElementById('pAccent').value})`);
await ev(`document.getElementById('colourwayBtn').click()`);await sleep(900);
const cw=await ev(`(()=>{const cards=[...document.querySelectorAll('.cw-card')];
 return {count:cards.length,names:cards.map(c=>c.querySelector('.cw-name').textContent),
   svgs:cards.map(c=>!!c.querySelector('svg')),modalHidden:document.getElementById('colourwayModal').hidden,
   distinct:new Set(cards.map(c=>c.querySelector('svg').innerHTML.length)).size,
   nan:document.getElementById('cwGrid').innerHTML.includes('NaN')};})()`);
console.log('COLOURWAYS',JSON.stringify(cw));
await shot('desktop-v11-colourways.png');
// export sheet PNG: intercept download via blob URL capture
const exp=await ev(`new Promise(res=>{const orig=URL.createObjectURL;let seen=null;
 URL.createObjectURL=b=>{seen={type:b.type,size:b.size};return orig(b);};
 document.getElementById('cwPng').click();
 setTimeout(()=>{URL.createObjectURL=orig;res({seen,status:document.getElementById('statusLine').textContent});},2500);})`);
console.log('EXPORT PNG',JSON.stringify(exp));
const expPdf=await ev(`new Promise(res=>{const orig=URL.createObjectURL;let seen=null;
 URL.createObjectURL=b=>{seen={type:b.type,size:b.size};return orig(b);};
 document.getElementById('cwPdf').click();
 setTimeout(()=>{URL.createObjectURL=orig;res({seen,status:document.getElementById('statusLine').textContent});},2500);})`);
console.log('EXPORT PDF',JSON.stringify(expPdf));
// apply variant 2
await ev(`document.querySelectorAll('.cw-card')[2].click()`);await sleep(700);
const after=await ev(`({wall:document.getElementById('pWall').value,accent:document.getElementById('pAccent').value,
 modalHidden:document.getElementById('colourwayModal').hidden,status:document.getElementById('statusLine').textContent,
 els:document.querySelectorAll('#stage .el').length})`);
console.log('APPLY',JSON.stringify({before,after}));
await shot('desktop-v11-applied-navy.png');
// new elements: add each via library search, select, grips present
const newEls=['X Up-Down Wall Washer','Twin Arched Balcony Void','Circular-Cutout Column','X-Groove Column','Roller Shutter Bay','Hanging Planter Spill','Checkerboard Corner Panel'];
const elResults=[];
for(const name of newEls){
  await ev(`(()=>{const i=document.getElementById('libSearch');i.value=${JSON.stringify(name)};i.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(250);
  const found=await ev(`document.querySelectorAll('#libList [data-add]').length`);
  await ev(`document.querySelector('#libList [data-add]').click()`);await sleep(450);
  const r=await ev(`({grips:[...document.querySelectorAll('.dyn-grip')].map(g=>g.dataset.grip),
    dyn:document.querySelector('.dyn-box')?.innerText.replace(/\\n/g,' | ')||'',
    nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
  elResults.push({name,found,...r});
  // visibility grip click cycles state
  const vis=await ev(`(()=>{const g=document.querySelector('[data-grip="visibility"]');if(!g)return null;const b=g.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2};})()`);
  if(vis){await send('Input.dispatchMouseEvent',{type:'mousePressed',x:vis.x,y:vis.y,button:'left',clickCount:1},sessionId);
   await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:vis.x,y:vis.y,button:'left',clickCount:1},sessionId);await sleep(350);}
  elResults[elResults.length-1].afterVis=await ev(`document.querySelector('.dyn-box')?.innerText.replace(/\\n/g,' | ')||''`);
}
console.log('NEW ELEMENTS',JSON.stringify(elResults,null,1));
await ev(`(()=>{const i=document.getElementById('libSearch');i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
// phone: boss G+3 + colourways
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true},sessionId);
await ev(`document.querySelectorAll('#presetList [data-preset]')[22].click()`);await sleep(800);
await shot('phone-v11-boss-g3.png');
await ev(`document.getElementById('colourwayBtn').scrollIntoView();document.getElementById('colourwayBtn').click()`);await sleep(900);
await shot('phone-v11-colourways.png');
console.log('ERRORS',JSON.stringify(errors));
fs.writeFileSync(path.join(here,'results.json'),JSON.stringify({lib,presetResults,cw,exp,expPdf,before,after,elResults,errors},null,1));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
