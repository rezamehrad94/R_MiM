# R’MiM Patterns · v1.1
References: `references/patterns/`. Every pattern reads colours, radii and shadows from tokens, so it works in all 3 styles, light/dark, Fusion and EN/فارسی (RTL mirrored). A working example of all of them: `preview/rmim-app.html`. Numbers live in `tokens.json → patterns`.

## Two rules (Gestalt slides)
1. **Closure – let the next card peek.** Horizontal lists never fit exactly: the next card shows **48px** (about 32% of a card). Card width = list width − 44px (16px side padding, 12px gap). 0% peek = nobody swipes.
2. **Figure–ground – dim the background.** Behind every dialog, sheet, drawer and speed dial put a scrim `--scrim` = `rgba(8,6,18,.70)`. The page behind drops from ~17:1 to ~2.5:1 contrast, so only the front layer competes for attention. Lock scroll behind it.

## The 9 patterns
| Pattern | Use for | Key spec |
|---|---|---|
| **Tab bar** | switch main sections | see `NAVIGATION.md` (+ swipe between tabs) |
| **Bottom sheet** | more options, same screen | top radius 28, handle 36×4, scrim 70%, drag down or tap scrim to close, ≤ 5 rows of ≥ 44px, opens from the bottom in 280ms |
| **Swipe actions** ★ | act on a list item fast | see below |
| **Pull to refresh** | reload a live feed | pull ≥ 72px (rubber-band ×0.5), spinner in `--primary`, then skeleton, then toast “updated” |
| **Carousel** | browse featured picks | scroll-snap, 48px peek, active dot = 18×6 pill, no autoplay |
| **Skeleton** | while content loads | same shapes as the final layout, `--raised` + shimmer 1.4s, show only if loading > 300ms and keep ≥ 400ms, never a spinner for page content |
| **Toast** | confirm without blocking | pill 48px, 92px from bottom (above the tab bar), one line + optional **Undo**, 2.5s (5s with Undo), replaces instead of stacking, `role=status` |
| **Stepper** ★ | split a long form | see below |
| **Speed dial** | expand one key action | FAB 56 → up to 4 mini actions (44) with labels, stagger 40ms, FAB rotates 45°, scrim 70%, origin = the FAB |

### Swipe actions ★
- Leading side (swipe toward the end): **one** positive action (Pin / Done) in `--primary`. Trailing side: up to two, destructive one last in `--danger`.
- Action width 88. Reveal threshold 40px, **full swipe ≥ 150px runs the first action** on that side. Rubber-band at 200px, haptic tick at the threshold.
- Delete = row collapses in 200ms + toast with **Undo** (5s). Only one row open at a time. Vertical scroll wins when the gesture is steeper than 30°.
- RTL: leading side is the right. Accessibility: every action must also exist outside the gesture (row menu / long-press).

### Stepper ★
- Top: back button (hidden on step 1) + “Step 2 of 4” + **segmented progress** (height 4, gap 6, filled = `--primary`). 2–6 steps, one idea per step.
- Content enters from the inline-end side in 260ms; primary pill button below, disabled until the step is valid (inline error text, never only colour).
- Last step = summary; after save: 84px `--primary` circle with ✓ scaling in with `--spring`, toast “saved”, button back home. Keep the draft if the user leaves.
- Inputs are ≥ 16px so the page never zooms (`NO-ZOOM.md`).

## Settings screen (ref. `04-settings-screen`)
Back + search buttons (44) → large title 30/700 → groups with small muted headings (Account / Preferences / Support). Group = card radius 24, rows 56px: icon tile 36 (radius 12, `--primary` at 16% + primary icon), label 15/500, optional muted value, chevron (flips in RTL), inset divider from the label. Log out = its own row card. **Delete account** = full-width pill, `--danger` text on `--danger` 11% tint, always asks for confirmation in a bottom sheet. Typical rows: Language, Appearance (Light/Dark), Theme (Nocturne / Terra / Velvet / Fusion), Notifications.

## 2.0 — flows by Fusion role
Plan based on Apple HIG conventions (no real-app UXKIN references were available). Which role/personality leads each step in Fusion: **onboarding** (hero + action: 3 screens max, skippable, one primary button; permission priming *before* the system prompt, only when the feature needs it) · **sign-in / sign-up** (action; Sign in with Apple first when other social logins exist; inline validation) · **paywall** (hero + action; price and trial length visible, restore purchases, close button) · **dashboard** (data + hero) · **lists / history** (list; swipe actions) · **settings** (action; grouped rows; **Delete account** must exist in-app and confirm in a sheet) · **empty / error states** (`.c-empty`, one clear next step). Components for each: `COMPONENTS.md`.
