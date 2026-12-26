import { ELEMENTS, byId, CATEGORIES } from './elements/registry.js';
import { shade, foliage, woodSlats, f } from './depth/engine.js';

const PRESET = [
  // id, x, y, w, h, depth, c1, c2
  ['parapet-cap-light-slot', 6, 2.6, 16.8, 2.3, 6, '#f0e7d6', '#ffb45e'],
  ['pergola-raft', 6.6, 5.4, 11.5, 1.6, 72, '#8a5a33', '#3a3f46'],
  ['tray-balcony', 6.6, 6.6, 11.5, 6.6, 48, '#f4eee1', '#8a5a33'],
  ['screened-loggia', 19.4, 5.2, 13.6, 8, 42, '#a85f36', '#f0e7d6'],
  ['planter-lip-cascading-green', 6.6, 12.6, 11.5, 2.4, 15, '#ece4d2', '#3e7d3a'],
  ['portal-recess-bay', 6.6, 14.6, 9.5, 6.9, 30, '#f2ead9', '#b5763a'],
  ['stepped-reveal-window', 17.2, 15.2, 4.8, 4.8, 18, '#efe6d4', '#7a4a28'],
  ['shadow-gap-stone-field', 23.2, 13.9, 4.6, 7.6, 4, '#c9b393', '#6e5a44'],
  ['folded-plate-cladding', 28.6, 14.6, 4.4, 6.9, 7, '#d8cfc0', '#8d99a6'],
  ['glass-fin-railing', 16.6, 18.2, 6, 3.3, 8, '#39424c', '#bfe0ea'],
  ['floating-slab-brow', 6.2, 22.2, 8.6, 1.1, 36, '#3a3f46', '#b5763a'],
  ['pivot-entry-portal', 7.2, 23.2, 5.6, 6.8, 24, '#8a5a33', '#3a3f46'],
  ['deep-fin-screen', 15.2, 22.9, 6.4, 7.1, 10, '#b5763a', '#8fb4c4'],
  ['corner-wrap-window', 22.6, 22.9, 6.2, 6.4, 14, '#2e3742', '#9fc6d8'],
  ['ribbon-window-deep-mullions', 23.4, 2.75, 10.6, 2.0, 12, '#2e3742', '#9fc6d8'],
];
let uid = 0;
const mk = (a) => ({ uid: ++uid, type: a[0], x: a[1], y: a[2], w: a[3], h: a[4], depth: a[5], c1: a[6], c2: a[7] });
let items = PRESET.map(mk);
let selected = null, showDims = false;
try { const s = JSON.parse(localStorage.getItem('popfacade-v01') || 'null');
  if (Array.isArray(s) && s.length) { items = s; uid = Math.max(...s.map(i => i.uid)); } } catch (e) {}

function host() {
  let s = `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bfe3f5"/><stop offset="0.55" stop-color="#eaf6fb"/><stop offset="1" stop-color="#fff6e8"/></linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f7f1e3"/><stop offset="0.8" stop-color="#efe5d2"/><stop offset="1" stop-color="#d9cbb0"/></linearGradient>
  </defs>
  <rect x="0" y="0" width="40" height="34" fill="url(#sky)"/>
  <circle cx="35.5" cy="3.4" r="1.5" fill="#fff3c4" opacity="0.9"/>
  ${foliage(0.2, 12, 4.6, 9, '#5d9a52', 5)}${foliage(35.4, 11, 4.4, 10, '#4c8a42', 9)}
  <rect x="1.9" y="20" width="0.35" height="10" fill="#6b4a2f"/><rect x="37.4" y="19" width="0.35" height="11" fill="#6b4a2f"/>
  <!-- host building -->
  <rect x="6" y="4.6" width="28" height="25.4" fill="url(#wall)"/>
  <rect x="33.4" y="4.6" width="0.6" height="25.4" fill="#c4b294"/>
  <rect x="6" y="13.2" width="28" height="0.55" fill="#3a3f46"/>
  <rect x="6" y="13.75" width="28" height="0.5" fill="#000" opacity="0.14"/>
  <rect x="6" y="21.5" width="28" height="0.55" fill="#3a3f46"/>
  <rect x="6" y="22.05" width="28" height="0.5" fill="#000" opacity="0.14"/>
  <!-- compound + gate -->
  <rect x="3.4" y="26.4" width="3.4" height="3.6" fill="#efe5d2"/><rect x="33.2" y="26.4" width="3.4" height="3.6" fill="#efe5d2"/>
  ${woodSlats(29.6, 26.9, 3.4, 3.1, '#5a4632', 'gate', 0.34)}
  <!-- ground -->
  <rect x="0" y="30" width="40" height="4" fill="#d8cfc0"/>
  <polygon points="6,30 34,30 37,34 3,34" fill="#e6ddcb"/>
  ${[31,32,33].map(y=>`<line x1="${f(6-(y-30)*0.75)}" y1="${y}" x2="${f(34+(y-30)*0.75)}" y2="${y}" stroke="#c2b49a" stroke-width="0.05"/>`).join('')}
  ${foliage(4.2, 28.9, 3.4, 1.1, '#3e7d3a', 31)}${foliage(13.4, 29.1, 4.4, 1, '#4c8a42', 41)}${foliage(33.4, 28.9, 3.2, 1.1, '#3e7d3a', 51)}
  `;
  if (showDims) s += `<g stroke="#ff2e88" stroke-width="0.045" fill="#c4005f" font-size="0.72" font-family="Inter,sans-serif" font-weight="700">
    <line x1="6" y1="32.6" x2="34" y2="32.6"/><line x1="6" y1="32.2" x2="6" y2="33"/><line x1="34" y1="32.2" x2="34" y2="33"/>
    <text x="18.4" y="32.2" stroke="none">30'-0"</text>
    <line x1="4.6" y1="4.6" x2="4.6" y2="30"/><text x="2.6" y="17.6" stroke="none" transform="rotate(-90 3.2 17.6)">G+2 · 25'-5"</text>
    <text x="6" y="1.7" stroke="none" font-size="0.85">FRONT ELEVATION</text></g>`;
  return s;
}

function render() {
  const els = items.map((it, i) => {
    const e = byId[it.type]; if (!e) return '';
    const p = { ...it, id: 'el' + it.uid };
    return `<g class="el ${selected === i ? 'sel' : ''}" data-i="${i}">${e.draw(p)}
      <rect class="selbox" x="${it.x - 0.18}" y="${it.y - 0.18}" width="${it.w + 0.36}" height="${it.h + 0.36}" fill="transparent"/></g>`;
  }).join('');
  document.getElementById('stage').innerHTML =
    `<svg id="sheet" viewBox="0 0 40 34" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PopFacade proof elevation">${host()}${els}</svg>`;
  bindDrag(); renderInspector();
  try { localStorage.setItem('popfacade-v01', JSON.stringify(items)); } catch (e) {}
}

function bindDrag() {
  const svg = document.getElementById('sheet');
  svg.querySelectorAll('g.el').forEach(g => {
    g.addEventListener('pointerdown', (ev) => {
      const i = +g.dataset.i; selected = i;
      const pt = svgPt(svg, ev), it = items[i], dx = pt.x - it.x, dy = pt.y - it.y;
      const move = (e2) => { const q = svgPt(svg, e2);
        it.x = Math.round((q.x - dx) * 4) / 4; it.y = Math.round((q.y - dy) * 4) / 4; render(); };
      const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
      render(); ev.preventDefault();
    });
  });
}
function svgPt(svg, ev) {
  const r = svg.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * 40, y: (ev.clientY - r.top) / r.height * 34 };
}

function renderInspector() {
  const b = document.getElementById('inspBody');
  if (selected === null || !items[selected]) {
    b.innerHTML = '<p class="hint">Select an element on the sheet to tune its depth, size and colours.</p>'; return;
  }
  const it = items[selected], e = byId[it.type];
  b.innerHTML = `<div class="insp-name">${e.name}</div><div class="insp-cat">${e.cat} · Library → ${e.cat} → ${e.name}</div>
    <label>Depth <span class="val">${it.depth}"</span></label>
    <input type="range" id="inDepth" min="0" max="72" step="1" value="${it.depth}">
    <label>Width <span class="val">${it.w.toFixed(1)} ft</span></label>
    <input type="range" id="inW" min="1.5" max="30" step="0.25" value="${it.w}">
    <label>Height <span class="val">${it.h.toFixed(1)} ft</span></label>
    <input type="range" id="inH" min="0.6" max="14" step="0.25" value="${it.h}">
    <label>Front colour</label><input type="color" id="inC1" value="${it.c1}">
    <label>Accent colour</label><input type="color" id="inC2" value="${it.c2}">
    <div class="row"><button id="dupBtn">Duplicate</button><button id="delBtn" class="pink">Delete</button></div>`;
  const on = (id, fn) => document.getElementById(id).addEventListener('input', (ev) => { fn(ev.target.value); render(); });
  on('inDepth', v => it.depth = +v); on('inW', v => it.w = +v); on('inH', v => it.h = +v);
  on('inC1', v => it.c1 = v); on('inC2', v => it.c2 = v);
  document.getElementById('dupBtn').onclick = () => {
    items.push({ ...it, uid: ++uid, x: it.x + 0.75, y: it.y + 0.75 }); selected = items.length - 1; render(); };
  document.getElementById('delBtn').onclick = () => { items.splice(selected, 1); selected = null; render(); };
}

// Library
const lib = document.getElementById('libList');
lib.innerHTML = CATEGORIES.map(cat => `<div class="cat">${cat}</div>` +
  ELEMENTS.filter(e => e.cat === cat).map(e =>
    `<button class="lib-item" data-add="${e.id}">${e.name}<small>Library → ${cat} → ${e.name} · depth ${e.depth}"</small></button>`).join('')
).join('');
lib.querySelectorAll('[data-add]').forEach(btn => btn.onclick = () => {
  const e = byId[btn.dataset.add];
  items.push({ uid: ++uid, type: e.id, x: 20 - e.w / 2, y: 15 - e.h / 2, w: e.w, h: e.h, depth: e.depth, c1: e.c1, c2: e.c2 });
  selected = items.length - 1; render();
  document.getElementById('stageWrap').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('resetBtn').onclick = () => { items = PRESET.map(mk); selected = null; render(); };
document.getElementById('dimsBtn').onclick = (ev) => { showDims = !showDims; ev.target.classList.toggle('on', showDims); render(); };

function sheetSvgString() {
  const svg = document.getElementById('sheet').cloneNode(true);
  svg.setAttribute('width', '1600'); svg.setAttribute('height', '1360');
  svg.querySelectorAll('.selbox').forEach(n => n.remove());
  return new XMLSerializer().serializeToString(svg);
}
function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
document.getElementById('svgBtn').onclick = () =>
  download(new Blob([sheetSvgString()], { type: 'image/svg+xml' }), 'popfacade-elevation.svg');
document.getElementById('pngBtn').onclick = () => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 2000; c.height = 1700;
    c.getContext('2d').drawImage(img, 0, 0, 2000, 1700);
    c.toBlob(b => download(b, 'popfacade-elevation.png'), 'image/png');
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sheetSvgString());
};
render();
