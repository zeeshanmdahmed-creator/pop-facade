# PopFacade v3.5 QA — ALL 524 presets revised with new design elements

Zeeshan: "NOW REVISE ALL THE PRESETS WITH NEW DESIGN ELEMENTS"

## Before (v3.4, audit-before.json)
- Presets used only **82 of 5,000 elements (1.6%)**, every one an Original —
  **zero** from hand-drawn Batches 1–11.
- Top repeats: floating-slab-brow 1,299 · portal-recess-bay 1,297 ·
  x-updown-wall-washer 780 · hanging-planter-spill 524 · low-hedge 524 ·
  wall-lantern-pair 524 · parapet-cap 484.
- Grass-named placements: 1,293. Curated avg 20.4 elements / 15.2 unique;
  generated avg 22.8 / 14.4 unique. Distorted foreground pieces: 524.

## After (v3.5, audit-after.json)
- **3,503 distinct elements used across presets (70.1% of the 5,000)**,
  Original + Batches 1–11 all represented, all 10 categories:
  Windows 626 · Balconies 556 · Cladding 524 · Signature 319 ·
  Railings 291 · Extras 278 · Gates 244 · Structural 237 · Roof 231 ·
  Doors 197 (unique per category).
- Every role drawn from the new catalogue by deterministic stratified
  picking: frame, balcony, window, cladding, tie (stacked per floor),
  railing, vent, roof, gate, door, shutter, pilotis, washer, lantern,
  totem. Curated keep hero element pinned top floor/ground, all other
  floors/roles new. Slab band + parapet strip stay clean originals.
- 524 unique names, 524 unique compositions, min 16 / avg 29.1 generated
  (27.5 unique per preset), curated avg 25.1 (24.0 unique).
- **Overlap pairs 0, distorted foreground 0, out-of-bounds 0** (all 524
  measured), roof + ground present in every preset, max 8 colours,
  grass-named placements **0**, Grass Off default.
- Browser QA (test.mjs): v3.5, search "#124", G+4 filter, Boss G+4 loads
  (41 items, no NaN), grips, Depth Off, 6 colourways no grass,
  iPad 1024×1366 + 1366×1024 no overflow, 0 console errors.
- Contact sheets: contact-curated-before/after.png,
  contact-gen-before/after.png (24 curated + 24 generated each).

Headless/emulated proof only — not device-approved, not claimed premium
until Zeeshan checks v3.5 on his real iPad.
