# Handoff / design QA

## While building
Tell Claude which style each screen uses (e.g. “home = Nocturne Bento, add-expense = Velvet Soft”). Claude builds from `tokens.json` only.

## When the app is finished
Zip this folder, give it back with the app (code, or screenshots of every screen in light+dark and EN+FA) and say:
“این پکیج R’MiM Design است. اپ را طبق HANDOFF.md بررسی کن و اختلاف‌ها را اصلاح کن.”

## Checklist
- [ ] Every screen declares one style, and matches its reference (`references/`) in layout, radii, spacing, type.
- [ ] No hard-coded colours, radii or shadows; everything comes from tokens.
- [ ] Light and dark both exist for every screen; purple is the lead colour in both.
- [ ] Persian: Vazirmatn, RTL mirrored, icons flipped, Persian digits, no letter-spacing or uppercase.
- [ ] Contrast ≥ 4.5:1 for text, touch targets ≥ 44, visible focus states.
- [ ] Nav pattern is the same across the app; no mixed styles on one screen.
- [ ] Navigation follows `NAVIGATION.md`: one root pattern, stack nav for depth, shapes/sizes from `tokens.json → nav`, RTL mirrored.
- [ ] If Fusion mode exists: it follows `FUSION.md` (toggle, zones, light/dark untouched).
- [ ] Patterns follow `PATTERNS.md` (peek 48px, scrim 70%, toast with Undo, stepper, swipe actions); motion follows `MOTION.md`.
- [ ] No zoom anywhere, including when typing in a field (`NO-ZOOM.md`); inputs ≥ 16px; swipe between tabs works from page and bar, mirrored in RTL.
- [ ] Fonts are self-hosted from `fonts/` (no Google Fonts call in production).

## 2.0 additions
- [ ] New app registered with `node tools/new-app.mjs "<name>" --kind <kind>`; `tokens/fusion-registry.json` committed.
- [ ] `node tools/build.mjs && node tools/check.mjs` pass (contrast, Fusion uniqueness, CSS vars, docs ↔ code).
- [ ] Components come from `components.css` only; sections carry the right `data-role`; no hard-coded colours.
- [ ] Fusion, Nocturne, Terra and Velvet are independently selectable; Light / Dark / Auto and fa/RTL checked. Smart Random is a separate page-navigation mode and excludes Fusion.

- [ ] Navigation 2.1: Closure peek, Figure-ground scrim, live tab indicator, nested stack and physical left-edge Back tested on iOS Safari and Android.
