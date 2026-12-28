# Fusion 2.0 — the R’MiM identity

Fusion is the **fourth independently selectable visual theme**, alongside Nocturne, Terra and Velvet. It has its own Light and Dark appearances (and Auto follows the operating-system preference). Its underlying engine gives **every app its own coherent mix** of Nocturne, Terra and Velvet, so apps do not share the same combination or order. Fusion is the default for every new app. Smart Random is a separate navigation mode and never selects Fusion.

## Model
- **Roles** (what a piece of UI *is*): `shell` (navigation), `data` (stats, charts, tables), `list` (rows, content), `action` (forms, buttons, dialogs, payments, settings), `hero` (top feature).
- **Dimensions** (how it looks): `shape` (radii), `depth` (border vs flat vs soft shadow), `density` (padding/gap), `type` (tracking, weights), `motion` (duration/easing).
- **Recipe** (per app): for each role one *lead* personality and one *second*; every dimension of that role takes the lead or the second (never a third → each role is a true, coherent blend of exactly two). Plus app-wide genes: `palette` (8 purple hue families), `accents` (6 sets), `temp` (cool/neutral/warm), `chart` (bars/line/dots/rings), `list` (cards/lines/tiles), `nav` (pill/dock/capsule), `rhythm`, `hero` tile. **33 genes** in total.
- **Context-aware, not fixed:** each role has an *affinity* (data → Nocturne, list → Terra, action → Velvet) that wins about 55% of the time, tilted by app `kind` (`general finance health social commerce productivity`). The rest is decided by the app’s seed, so the order differs from app to app. Guarantees: every personality leads at least one role; no role mixes three personalities.
- Colours: one palette per app (HSL formulas in `tokens.json → fusion.semantic`, hue/temperature set by the recipe) so surfaces, text and primary always relate; all 48 palette × temperature combinations are contrast-checked in both modes.

## Uniqueness
`RMiM.fusion.recipe(id,{kind,salt})` is deterministic (FNV hash → PRNG). Different ids give different recipes: 3,000 generated ids → 3,000 distinct fingerprints, mean distance 22/33 (`node tools/check.mjs`). To *guarantee* separation from apps already shipped, register them:
```bash
node tools/new-app.mjs "Wallet" --kind finance   # picks a salt so the mix is ≥ 10 genes away from every registered app
```
`RMiM.fusion.unique(id, registry)` does the same in code. Keep `tokens/fusion-registry.json` in version control. Changing palettes/accent lists in `tokens.json` changes every recipe → treat as a major version.

## API
```js
RMiM.init('app-id',{kind,salt})            // Fusion default; restores saved style/theme/lang
RMiM.set({style:'fusion|nocturne|terra|velvet', theme:'light|dark|system', lang:'en|fa'})
RMiM.state.recipe                          // {fingerprint, palette, roles:{data:{lead,second,shape,…}}, chart, list, nav, …}
RMiM.fusion.recipe(id,{kind,salt,over})  RMiM.fusion.unique(id,registry,{min})  RMiM.fusion.distance(a,b)
RMiM.fusion.apply({root,style,theme,recipe})   // scope a recipe to any element (the showcase’s Lab does this)
```
## CSS contract
`apply` sets `data-style`, `data-fusion`, `data-palette|chart|list|nav|rhythm` and, per role, `--fx-<role>-rc|rt|rk|bd|sh|pad|gap|track|fw-h|fw-n|dur|ease`. CSS maps them with `[data-role="data"]{--rc:var(--fx-data-rc,var(--p-rc));…}`, so components only read `--rc --rt --rk --bd --sh --pad --gap --track --fw-h --fw-n --dur --ease`. Put `data-role` on a section to decide its personality; `RMiM.roles()` fills gaps from component classes (a `c-stat` is `data`, a `c-field` is `action`…). Without JS everything falls back to the active personality (`--p-*`).

Selecting a single personality sets every role to it, so the *same* components render as pure Nocturne, Terra or Velvet.

## Legacy
v1.x “mix mode” (`data-mode="fusion"` + `data-zone="nocturne|terra|velvet"`) still works. `preview/rmim-app.html` keeps it, but its page→style order now comes from the recipe: open `rmim-app.html?app=wallet&kind=finance` vs `?app=notes` to see different orders. (That sample maps whole pages; real Fusion blends per role.)


## Theme selection and Smart Random
- The four selectable themes are `fusion`, `nocturne`, `terra` and `velvet`. Each supports `light` and `dark`; `system` resolves to the current OS appearance.
- Fusion is a permanent combined theme with its own per-app recipe. It is not a temporary random state.
- Smart Random is persisted as `RMiM.state.smartRandom`, independently of `RMiM.state.style`. When enabled, the navigation controller chooses only Nocturne, Terra or Velvet after a successful route change, and avoids the previous page's personality when possible. It never changes because of rerenders, scrolling or ordinary control interactions.
