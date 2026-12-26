# PopFacade v0.4 — Technical Sheet restyle
2D elevation studio. Default render: **Technical Sheet** — aged paper sheet with double border,
dimension chains (inches top/sides, ft bottom), leader labels, level markers (+m), grid bubbles
1/2/3 + A/B/C/D, title block (project/client/drawing no/scale editable in Project panel),
material hatches (wood vertical, brick, concrete speckle, glass diagonal, perforated dots, slats),
ink outlines + grey/sepia value shading + selective warm wood/brick, ink trees/hedges,
car + human scale silhouettes (toolbar toggles), gate/compound.
- 3 proof presets: Dimensioned 30 ft Sheet (all 15) · Sepia 30 ft G+2 Sheet · Brick Curved Sheet + Details
  (detail callout sections A/B on brick preset). Plus Compact 23 ft G+1.
- All 15 depth elements refined to sheet language; perforated screen full panel, brick field true brick hatch.
- All controls kept: project/presets/library search+favourites, drag-move, 8 resize handles + rotate
  (Shift ratio, Alt centre, live ft-in), multi-select, pan/zoom/grid/snap/dimensions/labels/leaders/car/human,
  measure, undo/redo, command palette, inspector (depth/size/rotation/opacity/colours/materials/flip/lock/hide/
  align/array/copy-up), layers, sun/shadow, backgrounds, render modes Technical/Sketch/Marker/Ink/Clay/Hand,
  reference overlay, autosave (v04 key, favourites/presets carried over), export PNG/SVG/PDF/DXF/BOQ CSV/JSON.
- Pure SVG, no WebGL, no build step. Black + vibrant pink UI.
Honest limits: SVG approximation — hatch/wash procedural, foliage stylised ink blobs, car/human are
simple outlines, dimension segments are proportional (not per-element measured), DXF layered outlines,
BOQ indicative. Device verdict pending Zeeshan.
