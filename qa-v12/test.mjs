import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..');
const tag=process.argv[2]||'v12';
const srv=spawn('python3',['-m','http.server','8963','--directory',root],{stdio:'ignore'});
const chrome=spawn(`${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
 ['--headless=new','--no-sandbox','--remote-debugging-port=0','--window-size=1400,1100','about:blank'],{stdio:['ignore','pipe','pipe']});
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
const metrics=()=>ev(`(()=>{const r=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();
  const cs=getComputedStyle(e);return{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height),
  display:cs.display,visibility:cs.visibility};};
 const btns=[...document.querySelectorAll('.toolbar button,.toolbar select,header button')].filter(b=>b.offsetParent!==null||getComputedStyle(b).position==='fixed');
 return {version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],
  inner:[innerWidth,innerHeight],scrollW:document.documentElement.scrollWidth,
  overflowX:document.documentElement.scrollWidth>innerWidth+1,
  stage:r('#stage'),svg:r('#sheet'),left:r('#left'),right:r('#right'),toolbar:r('.toolbar'),
  colourway:r('#colourwayBtn'),els:document.querySelectorAll('#stage .el').length,
  libItems:document.querySelectorAll('#libList [data-add]').length,
  presets:document.querySelectorAll('#presetList [data-preset]').length,
  smallTargets:btns.filter(b=>b.getBoundingClientRect().height<40).map(b=>b.textContent.trim().slice(0,24)+':'+Math.round(b.getBoundingClientRect().height)),
  nan:document.getElementById('stage').innerHTML.includes('NaN')};})()`);
const viewports=[[1024,1366,'ipad129-portrait'],[1366,1024,'ipad129-landscape'],[1180,820,'ipad11-landscape'],[820,1180,'ipad11-portrait']];
const results={};
await send('Page.navigate',{url:'http://127.0.0.1:8963/'},sessionId);await sleep(2500);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:'http://127.0.0.1:8963/'},sessionId);await sleep(2500);
for(const [w,h,name] of viewports){
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:2,mobile:true},sessionId);
 await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5},sessionId);
 await sleep(700);
 results[name]=await metrics();
 console.log(name,JSON.stringify(results[name]));
 await shot(`${name}-${tag}.png`);
}
// interactions at 1024x1366
await send('Emulation.setDeviceMetricsOverride',{width:1024,height:1366,deviceScaleFactor:2,mobile:true},sessionId);await sleep(600);
const interact={};
// library sheet toggle if present
await ev(`document.getElementById('libToggle')?.click()`);await sleep(500);
interact.libToggle=await ev(`(()=>{const b=document.getElementById('libToggle');if(!b)return 'absent';
 return {btnVisible:b.offsetParent!==null,left:(()=>{const l=document.getElementById('left').getBoundingClientRect();return{x:Math.round(l.x),y:Math.round(l.y),w:Math.round(l.width),h:Math.round(l.height)};})(),presetVisible:!!document.querySelector('#presetList [data-preset]'),bodyClass:document.body.className};})()`);
await sleep(400);await shot(`ipad129-library-${tag}.png`);
// load Boss G+4 preset (last) via tap coords if visible else click
interact.preset=await ev(`(()=>{const bs=document.querySelectorAll('#presetList [data-preset]');
 bs[bs.length-1].click();return bs[bs.length-1].textContent.trim();})()`);
await sleep(700);
interact.afterPreset=await metrics();
// colourways modal
await ev(`document.getElementById('colourwayBtn').click()`);await sleep(900);
interact.colourways=await ev(`(()=>{const m=document.getElementById('colourwayModal');const b=m.querySelector('.cw-box').getBoundingClientRect();
 return {hidden:m.hidden,cards:document.querySelectorAll('.cw-card').length,
  box:{x:Math.round(b.x),w:Math.round(b.width),h:Math.round(b.height)},fitsW:b.width<=innerWidth};})()`);
await shot(`ipad129-colourways-${tag}.png`);
await ev(`document.getElementById('cwClose').click()`);await sleep(300);
// select element, grips, drag via touch events (pointer)
interact.select=await ev(`(()=>{const el=document.querySelector('#stage .el');const b=el.getBoundingClientRect();
 return {x:b.x+b.width/2,y:b.y+b.height/2};})()`);
await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:interact.select.x,y:interact.select.y,id:1}]},sessionId);
await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]},sessionId);await sleep(500);
interact.grips=await ev(`({grips:[...document.querySelectorAll('.dyn-grip')].map(g=>g.dataset.grip),
 handles:document.querySelectorAll('#stage .handle').length,
 insp:document.querySelector('.insp-name')?.textContent||null})`);
await shot(`ipad129-selected-${tag}.png`);
// zoom buttons
interact.zoomBefore=await ev(`document.getElementById('zoomVal').textContent`);
await ev(`document.querySelector('[data-view="zoomIn"]').click()`);await sleep(400);
interact.zoomAfter=await ev(`document.getElementById('zoomVal').textContent`);
await ev(`document.querySelector('[data-view="fit"]').click()`);await sleep(400);
interact.zoomFit=await ev(`document.getElementById('zoomVal').textContent`);
// inspector sheet
await ev(`document.getElementById('inspToggle')?.click()`);await sleep(500);
interact.inspToggle=await ev(`(()=>{const b=document.getElementById('inspToggle');if(!b)return 'absent';
 const r=document.getElementById('right').getBoundingClientRect();
 return {btnVisible:b.offsetParent!==null,right:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}};})()`);
await sleep(400);await shot(`ipad129-inspector-${tag}.png`);
console.log('INTERACT',JSON.stringify(interact,null,1));
console.log('ERRORS',JSON.stringify(errors));
fs.writeFileSync(path.join(here,`results-${tag}.json`),JSON.stringify({results,interact,errors},null,1));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
