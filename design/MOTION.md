# Motion rules (micro-interactions)
1. **Never linear** – ease-out: fast start, soft stop. `--ease-out: cubic-bezier(.2,.8,.2,1)`. Only endless loops (shimmer, spinner) may be linear.
2. **Stagger lists** a few ms apart (`--stagger` 40ms, max 8 items) instead of dropping everything at once.
3. **Buttons need a press** – scale to `.96` in 100ms, then spring back (`--spring`).
4. **Keep it short** – 200–300ms (`--dur-fast` 200, `--dur-base` 260, `--dur-slow` 300). Never a full second; page-level moves ≤ 400ms.
5. **Open menus from the button you tapped** – transform-origin = trigger (popover), FAB (speed dial), bottom edge (sheet), inline-end edge (stack).
Also: respect `prefers-reduced-motion` (instant); motion shows what changed, it never decorates.

Paste into Figma/CSS notes or when prompting Claude / v0 / Lovable:
> Use R’MiM motion rules: ease-out `cubic-bezier(.2,.8,.2,1)`, never linear; stagger lists 40ms; buttons scale .96 then spring back; 200–300ms; menus open from the tapped button; honour reduced motion.

## 2.0 — motion is token-driven
Each personality has its own timing (Fusion uses the role's): **crisp** (Nocturne) 200ms `cubic-bezier(.2,.8,.2,1)` · **friendly** (Terra) 260ms `cubic-bezier(.25,1,.5,1)` · **soft** (Velvet) 320ms `cubic-bezier(.22,.61,.36,1)` → `--dur` / `--ease` (components read only these). Shared: `--dur-fast 200 / base 260 / slow 300`, `--stagger 40ms`, `--press-scale .96`, `--spring`.

| Interaction | Behaviour |
|---|---|
| Button / icon button | press `scale(.96)` 100ms, release with `--ease`; hover tint via `color-mix` |
| Interactive card | hover lift 2px, press `scale(.985)` |
| Page transition | `.c-page`: fade + 24px slide from the inline-end side (mirrors in RTL) |
| Dialog / sheet | `c-pop` (scale .94 → 1) / `c-up` (slide 40px), backdrop 70% scrim |
| Toast | slide 16px + fade |
| Tabs, switch, checkbox | colour / inset transitions with `--ease` |
| Lists | `.c-stagger` 40ms steps, max 8 |
| Loading | `.c-skeleton` shimmer 1.4s, `.c-spinner`, `aria-busy` buttons |
| Focus | 2px `--primary` ring, never animated away |

**Reduced motion:** the OS setting and `<html data-motion="reduce">` (used by the showcase toggle) shorten every transition/animation to ~0ms (`base.css`).


## 2.1 · Navigation principles
- **Closure:** keep the next page at 0% visibility at rest; progressively reveal it during a drag, using ~32% as the intermediate peek reference, then finish at 100%.
- **Figure-ground:** progressively dim the outgoing/background page to strengthen the incoming focus. The 17.4:1 → 2.5:1 notation is a visual reference, not a literal text-contrast target; preserve accessible contrast for all text and controls.
- Page, tab indicator, incoming-page reveal and scrim must be driven by one shared gesture-progress value.
- Use transform/opacity/clip-path, avoid layout reflow, and honour `prefers-reduced-motion`.
