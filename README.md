# PopFacade v1.2 — iPad optimised
Canvas-first on iPad (≤1180px): Library/Presets + Inspector are bottom sheets (toolbar ☰ Library · Presets / Inspector), 44px touch targets, single-row scrolling toolbar with Colourways visible, pinch-to-zoom + zoom buttons, colourway modal fits, bad saved zoom/pan clamped so canvas never blanks. Network-first service worker popfacade-v1.2 + ?v=1.2 cache-bust. Headless iPad QA in qa-v12/; Zeeshan iPad verdict pending.

# PopFacade v1.1 — 107 Elements + 24 Presets + Colourways
v1.1 (boss G+1..G+4 grammar): **Colourways** toolbar button — current elevation in
6 colourways (Sage/Cream, Maroon/Cream, Navy/White, Terracotta/Wood, Pink/Maroon,
Blue/Gold), tap to apply (Undo restores), export variant sheet PNG/PDF.
4 Boss Grammar presets (G+1 Hero Box, G+2 Stacked, G+3 Rental Repeat, G+4 Alternating
Frame) + 7 new elements: X Up-Down Wall Washer, Twin Arched Balcony Void,
Circular-Cutout Column, X-Groove Column, Roller Shutter Bay, Hanging Planter Spill,
Checkerboard Corner Panel. Colour remap is by role (base/warm/bold/dark; glass and
planting kept) — hardcoded material tints inside some elements stay fixed.
2D elevation studio, Technical Sheet look (aged paper, dimension chains, leader labels,
level markers, grid bubbles, title block, material hatches, ink + sepia value shading).
**107 true-depth-in-2D elements** (none copied from Facade Studio Pro or boss designs):
Windows 13 · Doors 9 · Balconies 12 · Structural & Projections 12 · Cladding & Panels 13 ·
Extras 10 · Gates & Compound 8 · Roof & Terrace 7 · Railings & Parapet 8 · Signature 15.
Every element: depth returns/soffit/cast shadow/highlight, dynamic-block grips
(◆ stretch named parameter, ▶ visibility states, ⇋ flip, ▦ array ×1–6),
Inspector Dynamic Properties sliders, front/accent colour controls, search + favourites.
**24 presets**: original 5 + V1–V15 + 4 Boss Grammar. Presets list → tap name to load.
Kept: Technical Sheet default + Sketch/Day sky/Sunset/White/Blueprint backgrounds, render modes,
project controls, drag + 8 resize handles + rotate, multi-select, pan/zoom/grid/snap/dims/labels/
leaders/car/human, measure, undo/redo, command palette, layers, sun/shadow/depth sliders,
reference overlay, autosave (v10 key, v05 carried over), PNG/SVG/PDF/DXF/BOQ CSV/Project JSON.
Pure SVG, no WebGL, black + vibrant pink UI.
Honest limits: SVG approximation, stylised foliage; dynamic grips are single-parameter stretch
(not full AutoCAD parameter/action authoring); array copies offset right, not separate layer items;
some preset compositions are showcase-dense with overlaps; DXF layered outlines; BOQ indicative.
Headless-verified; device verdict pending Zeeshan. Not claimed premium/exact.
