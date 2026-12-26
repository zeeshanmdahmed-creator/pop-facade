# PopFacade v0.5 — Signature Elements + Dynamic Blocks
2D elevation studio, Technical Sheet look (aged paper, dimension chains, leader labels,
level markers, grid bubbles, title block, material hatches, ink + sepia value shading).
**30 elements**: original 15 + **15 Signature Elements** (Library → Signature Elements):
Origami Fold Facade, Wave Ribbon Balcony, Mashrabiya Geometric Screen, Cantilevered Cube Room,
Spiral Stair Tower, Tree-Trunk Column Porch, Moon Gate Portal, Kinetic Fin Wall,
Terraced Step Balcony, Floating Ring Window, Zigzag Brick Weave, Glass Waterfall Corner,
Sun-Path Louvre Fan, Courtyard Void Frame, Sculpted Wave Parapet.
**AutoCAD-style dynamic blocks** on Signature Elements (front view): blue grips on selection —
◆ stretch grip drags a named parameter (fin count, wave amplitude, screen density, fold density,
step count, trunk count, ring thickness/size, tiers, courses, flow lines, louvres, tree size,
cube projection, angle sweep), ▶ visibility grip cycles states (Open/Closed, Screen/Open,
Glass/Solid, Lit/Unlit, Planted/Bare, Flowing/Dry, Morning/Noon, Tree/Empty…),
⇋ flip grip, ▦ array grip drags repeat count ×1–6. Inspector "Dynamic Properties (block)"
sliders + visibility select mirror the grips. Existing 15 get flip + array grips + array slider.
New preset first: **Signature 15 — Dynamic Blocks** (40 ft sheet, all 15 signature).
Kept: Dimensioned/Sepia/Brick/Compact presets, all v0.4 controls (project, library search/favourites,
drag, 8 resize handles + rotate, multi-select, pan/zoom/grid/snap/dims/labels/leaders/car/human,
measure, undo/redo, command palette, inspector, layers, sun/shadow, backgrounds, render modes,
reference overlay, autosave v05 key with favourites/presets carried over, PNG/SVG/PDF/DXF/BOQ/JSON).
Pure SVG, no WebGL, black + vibrant pink UI.
Honest limits: SVG approximation; dynamic grips are single-parameter stretch (not full AutoCAD
parameter/action authoring), array copies render offset right and are not separate layer items,
DXF layered outlines, BOQ indicative. Device verdict pending Zeeshan.
