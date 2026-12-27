# PopFacade v2.1 QA — library organised like Facade Studio Pro
Organisation copied from Facade Studio Pro (ControlPanel.tsx): left-panel
tabs (Presets / Elements / Project / Layers, one section at a time),
search + favourites-count + Expand/Collapse row, collapsible category
accordion (chevron + label + count pill), 2-column thumbnail cards
(thumbnail, name, size, favourite button). Element designs/names/artwork
NOT copied — PopFacade elements stay unique.
Core category order = Facade exact (Windows 845, Doors 585,
Gates & Compound 304, Balconies 780, Railings & Parapet 306,
Cladding & Panels 497, Roof & Terrace 267, Structural & Projections 458,
Extras 381) + PopFacade Signature 577 = 5,000. Facade's Balcony Templates
and 3D Look / Depth have no Pop equivalent (balcony templates live inside
Balconies; all Pop elements are depth-look) — not faked as duplicate counts.
Approved new categories follow as 14 labelled collections (counts overlap
core; divider + summary say so).
Each open category: "Showing X of Y", infinite-scroll auto-load (+120,
DOM auto-cap 1,500 cards, Show more always works), obvious pink Show-more
button. Hand-built originals first in every category (real thumbnail,
★ Hand-built badge); variants labelled Parametric variant + code with a
light palette/pattern thumbnail (real draw ~16 KB/card would freeze iPad).
Search/favourites expand matching categories (Facade behaviour), 24/page.
Browser (qa-v21/test.mjs): v2.1, 5,000/500 gen presets, 24 headers in
Facade order, Windows Showing 48 of 845 -> scroll auto-load to 845,
Doors Show more 48->168, curated first, favourite count + fav-only,
search jaali 454 matches, variant added with stretch/visibility/flip/array
grips, Presets tab 524 + generated preset loaded (14 els), Depth Off flat,
iPad 1024x1366 category list (56px heads, no overflow) + Windows scroll
to 768 of 845, iPad landscape no overflow, zero console/page errors.
Screenshots: ipad129-category-list-v21.png, ipad129-windows-845-v21.png,
ipad129-landscape-v21.png. Headless only; Zeeshan iPad verdict pending —
not claimed device-approved.
