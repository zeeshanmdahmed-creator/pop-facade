# PopFacade v0.1
2D elevation studio where flat drawings read as 3D renders. 15 brand-new true-depth elements, one proof preset (30 ft G+2), black + vibrant pink UI, bright canvas.
- Tap path: Library → category → element to add; drag on sheet; tap to select; Inspector tunes depth (0–72"), width, height, front/accent colours.
- Export PNG / SVG. Dimensions toggle. Autosave in browser.
- Pure SVG, no WebGL, no build step. `src/depth/engine.js` shared depth stack; one file per element in `src/elements/`.
