# Components
One set, themed by tokens. Variants are `data-*` attributes. Behaviour (`components.js`) is optional except tabs, dialogs, toast, charts. Every example below is rendered in `preview/showcase.html`.

## Navigation
`.c-topbar` (+ `.c-topbar__title`, `.c-iconbtn`) · `.c-bottomnav` + `.c-navitem[aria-current="page"]` (style from `data-nav`: pill / dock / capsule) · `.c-sidebar` (+ `.c-navitem`) · `.c-tabs[role=tablist]` + `.c-tab[role=tab][aria-selected]` (arrow keys, RTL aware) · `.c-crumbs` (`<ol>`, last `aria-current`) · `.c-menu` + `.c-menu__item` (`data-tone="danger"`).

## Buttons
`.c-btn` `data-variant="secondary|tertiary|ghost|danger"` `data-size="sm|lg"` `data-block` · loading `aria-busy="true"` · disabled `disabled` · `.c-iconbtn` (`data-variant="filled"`), 44px.

## Surfaces
`.c-card` (`data-elev="2"`, `data-interactive`) · `.c-stat` (+ `.c-stat__label`, `.c-stat__value`, `data-tint="1-5"`) · `.c-hero` · `dialog.c-modal` (+ `.c-modal__body`, `.c-modal__actions`) · `dialog.c-sheet` (+ `.c-sheet__grab`) opened with `RMiM.open(el)`; backdrop = `--scrim` (70%).

## Forms
`.c-field` (label + control + `.c-hint[data-tone]`) · `.c-input` · `.c-search` · `.c-textarea` · `.c-select` · `.c-check` · `.c-radio` · `.c-switch` (`role="switch"`) · `.c-slider` · validation `aria-invalid="true"` / `data-valid="true"`. All controls ≥ 16px text and 44px target.

## Feedback
`RMiM.toast(msg,{tone,action,onAction})` → `.c-toast` · `.c-alert` `data-tone="info|success|warning|danger"` · confirmation = `dialog.c-modal` with a `data-variant="danger"` button · `.c-empty` (+ `.c-empty__icon`, `data-tone`) for empty/error/success · `.c-spinner` · `.c-progress` · `.c-ring` · `.c-skeleton`.

## Data display
`.c-tablewrap` + `.c-table` (`td[data-num]`) · `.c-list` + `.c-row` (+ `.c-row__main`, `.c-row__title`, `.c-row__sub`, `.c-txn__amt[data-sign]`), layout from `data-list` (cards / lines / tiles) · `.c-badge` (`data-tone`) · `.c-avatar` (`data-size`) · `.c-chart` rendered by `RMiM.chart(svg, values, type)` (bars / line / dots / rings, default from the recipe).

## Layout & motion helpers
`.c-shell` (container) > `.c-shell__grid` > `.c-sidebar` / `.c-topbar` / `.c-shell__main` > `.c-shell__content` / `.c-bottomnav` · `.c-split` · `.c-stack` · `.c-row-flex` · `.c-page` (page transition) · `.c-stagger` (`RMiM.stagger(el)`) · `.c-icon` / `.c-flip`.

## Roles
Elements get their personality from the nearest `data-role` (`shell data list action hero`). Auto-assigned: topbar/nav/tabs/crumbs/menu → shell; stat/chart/table/progress/ring → data; list/card/empty/avatar/badge → list; field/button/check/radio/switch/slider/alert/toast/modal/sheet → action; hero → hero. Set `data-role` yourself on any section to override.

## Accessibility
Focus ring on every control, 44px targets, labels for inputs, `role=status` toast, native `<dialog>` focus trap/Esc, colours verified by `tools/check.mjs`, reduced motion honoured (OS setting or `data-motion="reduce"`).
