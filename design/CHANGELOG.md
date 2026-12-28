# Changelog
## 2.0.0
**Added** Fusion 2.0 engine (`fusion.js`): role-based blending, 33 genes, 8 purple palette families × 3 temperatures × 6 accent sets, app-kind affinities, deterministic uniqueness and a registry (`fusion-registry.json`, `tools/new-app.mjs`) · component library (`components.css` / `components.js`, ~60 classes) · layered tokens (primitive → semantic → component → theme → motion → typography → layout) with a generator (`tools/build.mjs`) and `tokens.js` for JS · adaptive shell with container queries · interactive showcase (`preview/showcase.html`, standalone `dist/RMiM-Showcase.html`) · checks (`tools/check.mjs`) · status colours (danger / success / warning) · Persian digits + Jalali date helpers.
**Changed** `tokens.css` is now generated (no Google Fonts import; Latin fonts are optional via `fonts-latin.css`; Fusion uses bundled Vazirmatn) · `base.css` / `base.js` keyboard lock is opt-in (`data-lock`) · `rmim-app.html` mix order now comes from the Fusion recipe (`?app=`), default style = mix · docs rewritten (README, FUSION, TOKENS, COMPONENTS) and extended (MOTION, NO-ZOOM, PATTERNS, NAVIGATION, HANDOFF, APP-RULES).
**Fixed (WCAG AA)** nocturne/light muted `#6F6882→#625B75` · terra/light muted `#7B6F8D→#5F5372`, tile 5 text white→ink · terra/dark tile 2 `#8D77D1/#FFF → #A08EDC/ink` · velvet/light muted `#7A6EA0→#5E5288` · status colours darkened in light (`#C8402F→#9E2F21` danger, success `#176342`, warning `#754A00`) and danger lightened in dark (`#F28B82→#FFA59C`).
**Removed** the old fusion.css and fusion-studio.html files (superseded by `components.css` and the showcase Fusion Lab).
**Compatibility** v1.x variable names, `[data-style][data-theme]` selectors and `data-zone` mix mode are preserved.


## 2.1.0 — Navigation & Smart Random
- Added a reusable navigation controller with live page dragging, edge-swipe Back, nested stack navigation, tab scrubbing and a synchronized active indicator.
- Added Closure progressive page peek and a figure-ground dimming layer driven by shared gesture progress.
- Added persistent Smart Random mode as a navigation behavior, separate from the four selectable themes; it selects only Nocturne, Terra or Velvet and avoids the previous page theme when possible.
- Added a Navigation Motion Lab to the showcase and updated the handoff documentation.
