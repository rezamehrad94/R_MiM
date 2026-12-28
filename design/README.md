# R’MiM Design 2.1

My personal design language for every app I build: **one component set, four independent visual themes (Fusion, Nocturne, Terra, Velvet), Light + Dark + Auto appearance, optional Smart Random page mode, Persian (RTL) + English (LTR)**, zero build dependencies.

| Personality | Feel | Best for |
|---|---|---|
| **Fusion ★ (default)** | one coherent system whose every *role* blends two of the three personalities — **a different mix for every app** | everything |
| **Nocturne** | dark, minimal, precise, 1px lines | dashboards, analytics, finance |
| **Terra** | warm, organic, flat, friendly | lists, content, history, lifestyle |
| **Velvet** | soft, tactile, premium depth | forms, payments, settings, onboarding |

See it live: open `preview/showcase.html` (or the one-file `dist/RMiM-Showcase.html`). The older v1.1 mockups stay in `preview/index.html`; the full working sample app is `preview/rmim-app.html`.

## Use it in a new app (3 minutes)
```bash
node tools/new-app.mjs "My App" --kind finance     # registers a UNIQUE Fusion mix for this app
```
```html
<link rel="stylesheet" href="tokens/tokens.css"><link rel="stylesheet" href="tokens/base.css"><link rel="stylesheet" href="tokens/components.css">
<script src="tokens/base.js"></script><script src="tokens/tokens.js"></script><script src="tokens/fusion.js"></script><script src="tokens/components.js"></script>
<script>RMiM.init('My App', {kind:'finance'});   // Fusion by default · remembers theme/language
RMiM.set({style:'velvet'});  RMiM.set({theme:'light'});  RMiM.set({lang:'fa'});  // switch any time</script>

<button class="c-btn">Pay</button>
<section class="c-card" data-role="action">…form…</section>
```

## Folder map
| Path | What |
|---|---|
| `tokens/tokens.json` | **single source of truth** (all layers) |
| `tokens/tokens.css`, `tokens/tokens.js` | generated from the JSON by `tools/build.mjs` (CSS + JS consumers) |
| `tokens/components.css`, `tokens/components.js` | the component library and its behaviour |
| `tokens/fusion.js` | Fusion 2.1 engine (recipes, uniqueness, theme/lang state, Smart Random preference) |
| `tokens/navigation.js` | Shared-progress navigation controller (tab swipes, stack navigation, edge Back, synchronized indicator) |
| `tokens/base.css`, `tokens/base.js` | reset, safe areas, no-zoom guard, opt-in keyboard-safe lock |
| `tokens/fusion-registry.json` | the apps you already shipped (keeps new mixes different) |
| `tools/` | `build.mjs`, `check.mjs`, `new-app.mjs`, `standalone.mjs` |
| `preview/` | `showcase.html`, `rmim-app.html` (sample app), `index.html` (v1.1 mockups) |
| `fonts/` | Vazirmatn Regular/Medium/SemiBold (bundled, OFL) |
| `references/` | the design screenshots this language was built from |

## Documentation
`FUSION.md` (engine) · `TOKENS.md` (architecture) · `COMPONENTS.md` · `PATTERNS.md` · `MOTION.md` · `NAVIGATION.md` · `NO-ZOOM.md` · `STYLES.md` (original three) · `HANDOFF.md` · `APP-RULES.md` (فارسی) · `CHANGELOG.md`.

## RTL / LTR
`RMiM.set({lang:'fa'})` sets `lang`, `dir`, Vazirmatn, zero letter-spacing, no uppercase labels, Persian digits and the Jalali calendar for `data-n` / `data-d` elements (`RMiM.fmt`). Components use logical properties only (`inline-start/end`, `padding-inline`), tabs and sliders mirror, directional icons use `.c-flip`, Latin/phone fragments in Persian text use `<bdi>`.

## Responsive
The shell uses **container queries** (not viewport queries): bottom navigation below 768px, sidebar from 768px, wider content from 1100px — so it also works inside previews, split views and tablets. Safe areas (`--sa-t/b/l/r`), 44px touch targets and 16px inputs are built in.

## Quality gates
```bash
node tools/build.mjs      # tokens.json → tokens.css / tokens.js (+ syncs the sample app)
node tools/check.mjs      # WCAG contrast, Fusion uniqueness/coherence, CSS variable integrity, docs ↔ code and navigation contracts
node tools/test-navigation.mjs # runtime smoke tests for gestures, stack navigation and Smart Random
node tools/standalone.mjs # dist/RMiM-Showcase.html (one offline file)
```

## Navigation 2.1
Load `tokens/navigation.js` after `fusion.js`. Create a controller with `RMiM.navigation.create({host, tabs, pages, initial, render, onChange})`. The controller shares one progress value across page transforms, the 32% Closure peek, the figure-ground scrim and the tab indicator. `controller.navigate(id)` pushes a nested route, `controller.back()` pops it, and `controller.setSmartRandom(true)` enables page-change theme selection. Smart Random selects only Nocturne, Terra or Velvet, avoids the previous page theme when possible, and keeps the selected Light/Dark/Auto appearance. Fusion remains a separate selectable theme and is never a Smart Random candidate.
