# PopFacade v1.1 QA (headless Chromium, local server)
- Node sweep: all 107 elements draw at dyn min/def/max × every state — 0 NaN/errors.
  Categories: Windows 13, Doors 9, Balconies 12, Structural 12, Cladding 13,
  Extras 10, Gates 8, Roof 7, Railings 8, Signature 15 = 107.
- Browser: v1.1 header, 107 library items, 24 presets; ALL 24 presets loaded
  (9–16 elements each, no NaN). Boss presets = last 4 in Presets list.
- Colourways: modal opened from toolbar, 6 variant cards rendered (all distinct,
  no NaN), sheet PNG export blob 1,624,837 bytes, sheet PDF 809,436 bytes,
  tap Navy/White applied (wall #f4efe2→#ffffff, accent #3a3a3e→#24406e, modal closed).
- 7 new elements: each found by library search, added, grips
  stretch:<param>/visibility/flip/array present, visibility grip cycled state
  (status line confirmed, e.g. Checkerboard → Flat).
- Zero console/page errors. Screenshots: desktop boss G+1/G+4, colourways modal,
  applied Navy, phone boss G+3 + colourways.
Limits: headless only, device verdict pending; colour remap by role — hardcoded
material tints inside some elements (glass, foliage, glow) stay fixed by design.
