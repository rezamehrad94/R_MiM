# Token architecture
`tokens/tokens.json` is the only place values live. `node tools/build.mjs` generates `tokens.css` (CSS variables) and `tokens.js` (`RMiM.tokens`) from it.

| Layer | In `tokens.json` | CSS variables |
|---|---|---|
| 1 Primitive | `brand`, `accent`, `layout.space`, `typography.scale` | `--brand-*`, `--accent-*`, `--accent-*-fg`, `--space-*`, `--fs-*`, `--lh-*` |
| 2 Semantic | `styles.*.light/dark`, `fusion.semantic`, `semantic` | `--bg --surface --raised --line --text --muted --primary --on-primary --t1…t5 --t1-fg… --hero --danger --success --warning` |
| 3 Component | `component` | `--c-btn-h --c-input-h --c-switch-w --c-check-size --c-avatar-md --c-badge-h --c-toast-h --c-sheet-radius --c-modal-w` |
| 4 Theme / personality | `traits`, `styles.*`, `fusion` | `--rc --rt --rk --bd --sh --pad --gap --track --fw-h --fw-n --dur --ease` (+ `--p-*` fallbacks, `--fx-<role>-*`) |
| 5 Motion | `motion` | `--dur-fast/base/slow --stagger --press-scale --ease-out --spring` |
| 6 Typography | `typography`, `font_fa` | `--font`, `--font-fa`, `--font-fusion` |
| 7 Spacing & layout | `layout` | `--touch --sidebar --topbar --bottomnav --content-max`, breakpoints sm 480 / md 768 / lg 1100 |

Rules: components never contain colour literals (only `var(--…)` and `color-mix`), never reference primitives directly, and read personality only through layer 4. Selectors `[data-style][data-theme]`, descendant `[data-theme] [data-style]` and legacy `[data-zone]` are generated for every personality, so any element can be scoped.
Old v1.x names (`--r-card --r-tile --r-control --border --shadow`) are still emitted.
