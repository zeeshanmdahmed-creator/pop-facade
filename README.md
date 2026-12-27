# PopFacade v3.5 — ALL 524 presets revised with new design elements
Before: presets used only 82/5,000 elements (1.6%), all Originals, zero
from Batches 1-11, grass-named placements 1,293. After: **3,503 distinct
elements (70.1%)** across presets, all 10 categories, Original + Batches
1-11, every role (frame/balcony/window/clad/tie/railing/vent/roof/gate/
door/shutter/washer/lantern/totem) drawn from the new hand-drawn
catalogue by deterministic stratified picking; curated heroes pinned top
floor/ground. 524 unique compositions, min 16 elements, overlap 0,
distortion 0, out-of-bounds 0, grass-named 0, Grass Off default.
QA + before/after contact sheets: qa-v35/. Headless only; Zeeshan iPad
verdict pending — not claimed premium/device-approved.

# PopFacade v2.4 — Batch 1 hand-drawn (240) + Grass toggle
Zeeshan rejected parametric elements. Batch 1: 240 individually authored
hand-drawn elements (no grass), hand-drawn total 347/5,000 (6.9%),
parametric remaining 4,653 and hidden by default (toggle in library).
🌿 Grass: Off by default in toolbar — foliage/planter/hedge layers
stripped from elements, presets, colourways and exports; persists.
524 presets + Boss Essentials 60 verified hand-drawn only.
QA: qa-v24/ (validate.mjs, test.mjs, contact-batch1.svg).
Headless only; Zeeshan iPad verdict pending.

# PopFacade v2.3 — all 524 presets analysed + corrected
Every preset rebuilt on one aligned boss-grammar builder
(`src/presets-v23.js`): balcony bay in portal frame + solid window bay on
one colour-zone panel + one full-height tie, slab band per floor, recessed
ground (gate/shutter/pilotis), designed parapet/roof, hedge/lantern/totem
once, max 3 large colour zones, aspect-fit, no vertical squash, no random
filler. Audit of all 524 before->after: generated overlaps 489 presets/
1,406 pairs -> 0; curated out-of-bounds 25 items -> 0; colours curated avg
16.8/max 23 -> 7.2/8; every preset >=15 elements. Preset search/filter
wired (was dead). Names/order/seeds unchanged, compositions changed.
5,000 elements / Boss Essentials 60 / Depth / colourways intact.
QA + before/after contact sheets: qa-v23/. Headless only; Zeeshan iPad
verdict pending — not claimed premium/device-approved.

# PopFacade v2.2 — ★ Boss Essentials pinned category
Elements tab now opens with **📌 ★ Boss Essentials — Use Every Time (60)**
pinned before Windows: the repeat-use kit from the G+1–G+4 boss PDF
analysis (81 elevation images), grouped Massing & Frame / Balcony Void /
Windows & Vents / Vertical Tie & Texture / Lighting & Glow / Green &
Planters / Gate, Ground & Entry / Commercial & Rails, each card with a
why/frequency badge. 56 hand-built + 4 colourway-ready variants; collection
only (also in core categories, overlap labelled), core still exactly 5,000,
524 presets / Depth / colourways unchanged. QA: qa-v22/. Headless only;
Zeeshan iPad verdict pending.

# PopFacade v2.1 — library organised like Facade Studio
Left panel now copies Facade Studio Pro organisation: tabs
(Presets · 524 / Elements · 5,000 / Project / Layers, one section at a
time — Elements no longer buried under Project + presets), search +
favourites + Expand/Collapse, collapsible category accordion in exact
Facade order (Windows 845, Doors 585, Gates & Compound 304, Balconies 780,
Railings & Parapet 306, Cladding & Panels 497, Roof & Terrace 267,
Structural & Projections 458, Extras 381) + Signature 577 = 5,000, then
14 approved new categories as labelled collections. Tap a category:
"Showing X of Y", scroll auto-loads more, pink Show-more button, 2/3-column
thumbnail cards, hand-built first, variants labelled. Organisation only —
no Facade designs/names/artwork copied. QA: qa-v21/. Headless only;
Zeeshan iPad verdict pending.

# PopFacade v2.0 — 5,000 elements + 524 presets
**5,000 design elements total** = 107 hand-built originals + 4,893 parametric
variants (style × curated material palette × pattern × profile trim system,
depth/size/dynamic-default/start-state varied). Honestly labelled in UI as
parametric variants — NOT 5,000 hand-drawn artworks, and nothing copied from
Facade Studio Pro (categories mirror a facade catalogue; artwork/names are
PopFacade-original). Windows 845 · Balconies 780 · Doors 585 · Signature 577 ·
Cladding & Panels 497 · Structural & Projections 458 · Extras 381 ·
Railings & Parapet 306 · Gates & Compound 304 · Roof & Terrace 267.
Every element keeps ◆ stretch / ▶ visibility / ⇋ flip / ▦ array + colours.
**524 presets** = 24 curated + 500 generated (#001–#500, seeded deterministic
boss-grammar compositions, G+1–G+4, 20–50 ft, 16 styles × 12 archetypes ×
10 colourways, unique composition hashes, items built on demand).
Library + presets are paginated (60/40 shown, Show more) with search and
category/floors/width filters so iPad does not freeze. APPROVED new categories (Zeeshan approved all, may add more): Lighting &
Glow, Green & Planters, Screens & Jaali, Frames & Portals, Corner
Treatments, Stair Towers, Commercial Frontage, Signage & Nameplates,
Boundary & Streetscape, Skyline & Parapet Art, Texture & Groove Bands,
Heritage & Arches, Vastu & Entrance, Balcony Life — alongside core
Doors/Windows/Balconies/Cladding/Gates/Roof/Railings/Structural/Signature,
as category filters with live counts. Depth On/Off switch in toolbar:
Off = flat pure 2D (no shadows/recess/glow/gradients), exports + colourways
respect it, choice persists in autosave.
QA: qa-v20/ (counts, search 4ms, grips, preset samples, iPad viewports,
zero console errors). Headless only; Zeeshan device verdict pending.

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

Proper presets: curated 24 audited (were 9–16 elements) and enriched to >=15 each (lighting/green/signage fill); generated 500 min 14, avg 21.2, max 29 elements — no empty/near-empty presets. Category chips (core Facade-style categories + approved new) with counts above the library, bottom-sheet friendly.

# PopFacade v2.5 — Batch 2 hand-drawn (480)
Hand-drawn 827/5,000 (16.5%), parametric 4,173 hidden by default. Batch 2: 480 individually authored, no grass. Grass toggle default Off. QA qa-v25/.

# PopFacade v2.6 — Batch 3 hand-drawn (480)
Hand-drawn 1,307/5,000 (26.1%), parametric 3,693 hidden by default. No grass in Batch 3. QA qa-v26/.

# PopFacade v2.7 — Batch 4 hand-drawn (480)
Hand-drawn 1,787/5,000 (35.7%), parametric 3,213 hidden by default. Template-jitter drafts rejected and re-authored. QA qa-v27/.

# PopFacade v2.8 — Batch 5 hand-drawn (480)
Hand-drawn 2,267/5,000 (45.3%), parametric 2,733 hidden by default. QA qa-v28/.

# PopFacade v2.9 — Batch 6 hand-drawn (480)
Hand-drawn 2,747/5,000 (54.9%), parametric 2,253 hidden by default. QA qa-v29/.

# PopFacade v3.0 — Batch 7 hand-drawn (480)
Hand-drawn 3,227/5,000 (64.5%), parametric 1,773 hidden by default. QA qa-v30/.

# PopFacade v3.1 — Batch 8 hand-drawn (480)
Hand-drawn 3,707/5,000 (74.1%), parametric 1,293 hidden by default. QA qa-v31/.

# PopFacade v3.2 — Batch 9 hand-drawn (480)
Hand-drawn 4,187/5,000 (83.7%), parametric 813 hidden by default. QA qa-v32/.

# PopFacade v3.3 — Batch 10 hand-drawn (480)
Hand-drawn 4,667/5,000 (93.3%), parametric 333 hidden by default. QA qa-v33/.

# PopFacade v3.4 — FINAL Batch 11 (333) — 5,000/5,000 hand-drawn
All parametric variants retired. Parametric: None left. QA qa-v34/.
