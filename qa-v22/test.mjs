import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path'; import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(process.env.HOME,'workspace/goals/facade-studio/files/facade-studio-pro/src/package.json'));
const WebSocket=require('ws');
const root=path.join(here,'..');
const srv=spawn('python3',['-m','http.server','8966','--directory',root],{stdio:'ignore'});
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
const assert=(cond,msg)=>{if(!cond)throw new Error('ASSERT '+msg);console.log('ok',msg);};
await send('Page.navigate',{url:'http://127.0.0.1:8966/'},sessionId);await sleep(500);
await ev(`localStorage.clear()`);await send('Page.navigate',{url:'http://127.0.0.1:8966/'},sessionId);await sleep(3000);
const R={};
R.initial=await ev(`(()=>{const PF=window.__PF;
 return {version:document.querySelector('header').innerText.match(/v[0-9.]+/)?.[0],
 elements:PF.ELEMENTS.length,genPresets:PF.GEN_PRESETS.length,
 tabs:[...document.querySelectorAll('[data-left-tab-btn]')].map(b=>b.textContent.trim()+(b.classList.contains('on')?'*':'')),
 elementsPanelVisible:!document.querySelector('[data-left-tab-panel="elements"]').hidden,
 presetsPanelHidden:document.querySelector('[data-left-tab-panel="presets"]').hidden,
 headers:[...document.querySelectorAll('.lib-cat-head')].map(h=>h.innerText.replace(/\\s+/g,' ').trim()),
 libCount:document.getElementById('libCount').textContent,
 windowsCards:document.querySelectorAll('[data-lib-grid="cat:Windows"] [data-add]').length,
 windowsShowing:document.querySelector('[data-showing="cat:Windows"]')?.textContent,
 firstCard:document.querySelector('[data-lib-grid="cat:Windows"] .lib-card')?.innerText.replace(/\\s+/g,' '),
 nan:document.getElementById('stage').innerHTML.includes('NaN')};})()`);
console.log('INITIAL',JSON.stringify(R.initial,null,1));
assert(R.initial.version==='v2.2','version v2.2');
assert(R.initial.elements===5000&&R.initial.genPresets===500,'5000 elements / 500 gen presets');
assert(R.initial.headers[0].includes('Boss Essentials'),'Boss Essentials pinned first: '+R.initial.headers[0]);
assert(R.initial.headers[1].includes('Windows')&&R.initial.headers[1].includes('845'),'Windows 845 second');
assert(R.initial.headers[2].includes('Doors')&&R.initial.headers[3].includes('Gates'),'Facade order Doors,Gates');
assert(R.initial.headers.length===25,'essentials + 10 core + 14 collections = 25 headers, got '+R.initial.headers.length);
R.ess=await ev(`(()=>{const PF=window.__PF;return{
 count:PF.BOSS_ESSENTIAL_ITEMS.length,
 unique:new Set(PF.BOSS_ESSENTIAL_ITEMS.map(e=>e.id)).size,
 groups:PF.BOSS_ESSENTIAL_GROUPS.map(g=>g[0]+':'+g[1].length),
 groupHeads:[...document.querySelectorAll('.lib-subhead')].map(h=>h.textContent.replace(/\\s+/g,' ').trim()),
 cards:document.querySelectorAll('[data-lib-grid="essentials:boss"] [data-add]').length,
 whyBadges:document.querySelectorAll('.lib-why').length,
 firstWhy:document.querySelector('.lib-why')?.textContent,
 note:document.querySelector('.lib-ess-note')?.textContent.slice(0,80),
 showing:document.querySelector('[data-showing="essentials:boss"]')?.textContent,
 coreSum:PF.LIB_SECTIONS.filter(x=>x.kind==='core').reduce((a,x)=>a+x.items.length,0),
 variants:PF.BOSS_ESSENTIAL_ITEMS.filter(e=>e.variant).map(e=>e.id),
 hand:PF.BOSS_ESSENTIAL_ITEMS.filter(e=>!e.variant).length};})()`);
console.log('ESSENTIALS',JSON.stringify(R.ess,null,1));
assert(R.ess.count===60&&R.ess.unique===60,'60 unique essentials');
assert(R.ess.cards===60&&R.ess.whyBadges===60,'all 60 cards + why badges shown');
assert(R.ess.groupHeads.length===8,'8 subhead groups');
assert(R.ess.coreSum===5000,'core still sums 5000');
assert(/Showing 60 of 60/.test(R.ess.showing),'essentials all shown footer');
await shot('desktop-v22-boss-essentials.png');
// open Windows for scroll test
await ev(`document.querySelector('[data-cat-toggle="cat:Windows"]').click()`);await sleep(600);
R.winOpen=await ev(`({cards:document.querySelectorAll('[data-lib-grid="cat:Windows"] [data-add]').length,
 showing:document.querySelector('[data-showing="cat:Windows"]')?.textContent})`);
assert(R.winOpen.cards===48&&/Showing 48 of 845/.test(R.winOpen.showing),'showing 48 of 845');
// infinite scroll: scroll aside to bottom repeatedly
for(let i=0;i<4;i++){await ev(`document.getElementById('left').scrollTop=1e9`);await sleep(700);}
R.afterScroll=await ev(`({cards:document.querySelectorAll('[data-lib-grid="cat:Windows"] [data-add]').length,
 showing:document.querySelector('[data-showing="cat:Windows"]')?.textContent})`);
console.log('SCROLL',R.afterScroll);
assert(R.afterScroll.cards>48,'auto-load on scroll -> '+R.afterScroll.cards);
// Show more button (fresh Doors category)
await ev(`document.querySelector('[data-cat-toggle="cat:Doors"]').click()`);await sleep(500);
R.doors=await ev(`({cards:document.querySelectorAll('[data-lib-grid="cat:Doors"] [data-add]').length,
 showing:document.querySelector('[data-showing="cat:Doors"]')?.textContent,
 firstBadge:document.querySelector('[data-lib-grid="cat:Doors"] .lib-badge')?.textContent})`);
console.log('DOORS',R.doors);assert(/Hand-built/.test(R.doors.firstBadge),'curated first in Doors');
R.showMore=await ev(`(()=>{const b=document.querySelector('[data-more="cat:Doors"]');
 const before=document.querySelectorAll('[data-lib-grid="cat:Doors"] [data-add]').length;
 const label=b?.textContent.replace(/\s+/g,' ');b?.click();
 return {before,after:document.querySelectorAll('[data-lib-grid="cat:Doors"] [data-add]').length,label};})()`);
console.log('SHOWMORE',R.showMore);assert(R.showMore.after>R.showMore.before,'show more button loads');
// favourite + favOnly
await ev(`document.querySelector('[data-lib-grid="cat:Doors"] [data-fav]').click()`);await sleep(400);
await ev(`document.getElementById('favOnlyBtn').click()`);await sleep(500);
R.fav=await ev(`({count:document.getElementById('libCount').textContent,
 cards:document.querySelectorAll('#libList [data-add]').length,
 favCount:document.getElementById('favCount').textContent})`);
console.log('FAV',R.fav);assert(R.fav.favCount==='1','fav count 1');
await ev(`document.getElementById('favOnlyBtn').click()`);await sleep(400);
// search
await ev(`(()=>{const i=document.getElementById('libSearch');i.value='jaali';
 i.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(700);
R.search=await ev(`({count:document.getElementById('libCount').textContent.slice(0,120),
 headers:[...document.querySelectorAll('.lib-cat-head')].length,
 cards:document.querySelectorAll('#libList [data-add]').length})`);
console.log('SEARCH',R.search);assert(R.search.cards>0,'search jaali cards');
await ev(`(()=>{const i=document.getElementById('libSearch');i.value='';
 i.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(700);
// essentials search by why/group
await ev(`(()=>{const i=document.getElementById('libSearch');i.value='boss essentials';i.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(700);
R.essSearch=await ev(`({essCards:document.querySelectorAll('[data-lib-grid="essentials:boss"] [data-add]').length,
 firstHead:document.querySelector('.lib-cat-head')?.textContent.replace(/\\s+/g,' ').trim()})`);
console.log('ESS SEARCH',R.essSearch);assert(R.essSearch.essCards===60,'search boss essentials -> 60');
await ev(`(()=>{const i=document.getElementById('libSearch');i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));})()`);await sleep(700);
// add an essential, grips
R.addEss=await ev(`(()=>{const b=document.querySelector('[data-lib-grid="essentials:boss"] [data-add="x-updown-wall-washer"]');b.click();return b.querySelector('.lib-name').textContent;})()`);
await sleep(600);
R.essGrips=await ev(`({grips:[...document.querySelectorAll('.dyn-grip')].map(g=>g.dataset.grip),
 insp:document.querySelector('.insp-name')?.textContent,nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
console.log('ESS GRIPS',R.essGrips);assert(R.essGrips.grips.length>=3&&!R.essGrips.nan,'essential grips, no NaN');
// add a variant, grips
R.addVariant=await ev(`(()=>{const b=document.querySelector('#libList [data-add^="var-"]');
 const n=b.querySelector('.lib-name').textContent;b.click();return n;})()`);
await sleep(600);
R.grips=await ev(`({grips:[...document.querySelectorAll('.dyn-grip')].map(g=>g.dataset.grip),
 insp:document.querySelector('.insp-name')?.textContent,
 nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
console.log('GRIPS',R.grips);assert(R.grips.grips.length>=3&&!R.grips.nan,'variant grips, no NaN');
// presets tab + generated preset
await ev(`document.querySelector('[data-left-tab-btn="presets"]').click()`);await sleep(500);
R.presets=await ev(`({visible:!document.querySelector('[data-left-tab-panel="presets"]').hidden,
 count:document.getElementById('presetCount').textContent,
 dom:document.querySelectorAll('#presetList [data-preset],[data-genpreset]').length})`);
console.log('PRESETS',R.presets);
await ev(`document.querySelector('[data-genpreset]')?.click()`);await sleep(600);
R.presetLoaded=await ev(`({els:document.querySelectorAll('#stage .el').length,
 nan:document.getElementById('stage').innerHTML.includes('NaN')})`);
assert(R.presetLoaded.els>=14&&!R.presetLoaded.nan,'generated preset full, no NaN');
// depth off
await ev(`document.getElementById('depthBtn').click()`);await sleep(500);
R.depth=await ev(`({btn:document.getElementById('depthBtn').textContent,
 shadow:document.getElementById('sheet').outerHTML.includes('#3c3a36')})`);
assert(/Off/.test(R.depth.btn)&&!R.depth.shadow,'depth off flat');
await ev(`document.getElementById('depthBtn').click()`);await sleep(400);
// iPad portrait: sheet, elements tab, collapse Windows -> category list
await send('Emulation.setDeviceMetricsOverride',{width:1024,height:1366,deviceScaleFactor:2,mobile:true},sessionId);
await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5},sessionId);
await sleep(600);
await ev(`document.getElementById('libToggle').click()`);await sleep(500);
await ev(`document.querySelector('[data-left-tab-btn="elements"]').click()`);await sleep(400);
await ev(`(()=>{const e=document.querySelector('[data-cat-toggle="essentials:boss"]');
 if(e.getAttribute('aria-expanded')==='true')e.click();
 const h=document.querySelector('[data-cat-toggle="cat:Windows"]');
 if(h.getAttribute('aria-expanded')==='true')h.click();
 const d=document.querySelector('[data-cat-toggle="cat:Doors"]');
 if(d.getAttribute('aria-expanded')==='true')d.click();
 document.getElementById('left').scrollTop=0;})()`);await sleep(600);
R.ipadList=await ev(`({overflowX:document.documentElement.scrollWidth>innerWidth+1,
 headers:[...document.querySelectorAll('.lib-cat-head')].slice(0,10).map(h=>h.innerText.replace(/\\s+/g,' ').trim()),
 headH:document.querySelector('.lib-cat-head').getBoundingClientRect().height})`);
console.log('IPAD LIST',JSON.stringify(R.ipadList,null,1));
assert(!R.ipadList.overflowX&&R.ipadList.headH>=44,'iPad no overflow, 44px heads');
await shot('ipad129-category-list-v22.png');
await ev(`(()=>{const e=document.querySelector('[data-cat-toggle="essentials:boss"]');
 if(e.getAttribute('aria-expanded')!=='true')e.click();
 document.getElementById('left').scrollTop=0;})()`);await sleep(700);
R.ipadEss=await ev(`({cards:document.querySelectorAll('[data-lib-grid="essentials:boss"] [data-add]').length,
 cols:getComputedStyle(document.querySelector('[data-lib-grid="essentials:boss"]')).gridTemplateColumns.split(' ').length,
 overflowX:document.documentElement.scrollWidth>innerWidth+1})`);
console.log('IPAD ESS',R.ipadEss);assert(R.ipadEss.cards===60&&!R.ipadEss.overflowX,'iPad essentials 60, no overflow');
await shot('ipad129-boss-essentials-v22.png');
// expand Windows, scroll -> showing count grows
await ev(`document.querySelector('[data-cat-toggle="cat:Windows"]').click()`);await sleep(600);
for(let i=0;i<3;i++){await ev(`document.getElementById('left').scrollTop+=2600`);await sleep(700);}
R.ipadWin=await ev(`({cards:document.querySelectorAll('[data-lib-grid="cat:Windows"] [data-add]').length,
 showing:document.querySelector('[data-showing="cat:Windows"]')?.textContent,
 scrollTop:document.getElementById('left').scrollTop})`);
console.log('IPAD WINDOWS',R.ipadWin);
assert(R.ipadWin.cards>48,'iPad Windows auto-load '+R.ipadWin.cards);
await shot('ipad129-windows-845-v22.png');
// iPad landscape
await send('Emulation.setDeviceMetricsOverride',{width:1366,height:1024,deviceScaleFactor:2,mobile:true},sessionId);
await sleep(600);
R.ipadLand=await ev(`({overflowX:document.documentElement.scrollWidth>innerWidth+1,svg:!!document.getElementById('sheet')})`);
await shot('ipad129-landscape-v22.png');
console.log('RESULTS',JSON.stringify(R,null,1));
console.log('ERRORS',JSON.stringify(errors));
fs.writeFileSync(path.join(here,'results-v22.json'),JSON.stringify({R,errors},null,1));
chrome.kill();srv.kill();process.exit(errors.length?2:0);
