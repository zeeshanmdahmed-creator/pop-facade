# PopFacade v2.0 QA
- Node: base 107 + variants 4,893 = 5,000; unique IDs 5,000; unique names 5,000.
  Categories: Windows 845, Balconies 780, Doors 585, Signature 577,
  Cladding & Panels 497, Structural & Projections 458, Extras 381,
  Railings & Parapet 306, Gates & Compound 304, Roof & Terrace 267.
- Generated presets: 500, unique names 500, unique composition hashes 500,
  all item types exist, avg ~15 items/preset.
- Draw sweep: 1,557 renders (all bases + every 37th variant, all states,
  dyn min/def/max), 0 NaN/undefined.
- Browser (qa-v20/test.mjs): v2.0 header, library DOM capped at 60,
  preset DOM 64 (24 curated + 40 generated), search 'jaali' 454 matches in
  ~4ms, Windows filter 845, Show more 60→180, variant added with
  stretch/visibility/flip/array grips, generated presets #001/#124/#251/#500
  loaded editable with no NaN, preset search/floor filters work,
  iPad 1024x1366 + 1366x1024 no overflow, zero console/page errors.
- Screenshots: desktop-v20-generated-preset.png, ipad129-portrait-v20.png,
  ipad129-landscape-v20.png, ipad129-library-v20.png.
- Honest limits: variants share base artwork with different trim/palette/
  pattern/profile (labelled); generated presets are compositions, some dense
  at G+4; headless proof only, Zeeshan iPad verdict pending; approved new categories as filters; Depth On/Off flat mode verified.

Proper presets: curated 24 audited (were 9–16 elements) and enriched to >=15 each (lighting/green/signage fill); generated 500 min 14, avg 21.2, max 29 elements — no empty/near-empty presets. Category chips (core Facade-style categories + approved new) with counts above the library, bottom-sheet friendly.
