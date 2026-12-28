# R’MiM Navigation Patterns

Source: 6 slides from the “NAV PATTERNS” series (pattern 04 of 7 was not provided yet). Folder: `references/nav/`.
The slides use teal on cream. In R’MiM Design **teal is replaced by purple**: `--primary` for active states, `--brand-100` (light) / `--raised` (dark) for tinted tiles. Shapes, proportions and behaviour stay exactly as in the slides. All values live in `tokens.json → nav`.

| # | Pattern | Idea | Real-world examples |
|---|---------|------|---------------------|
| 01 | Tab bar | Key screens one tap away | Instagram, WhatsApp, Swiggy |
| 02 | Hamburger menu (drawer) | Extras neatly tucked away | Gmail, Amazon, Flipkart |
| 03 | Top tabs | Flip views without leaving the page | Play Store, WhatsApp, Zomato |
| 05 | Hub & spoke | One home that leads to every tool | PhonePe, Paytm, GPay |
| 06 | Gesture nav | The swipe itself is the button | Reels, Shorts, Tinder |
| 07 | Stack nav | Go a level deeper, then step back | Settings, Mail, Notes |

## 01 · Tab bar (`references/nav/01-tab-bar_IMG_2232.png`)
- What the slide shows: a **floating pill** bar at the bottom of a Feed screen: 5 icons (home, search, add, heart, profile). The active tab is a **filled circle** with a white icon; the bar has a thin highlight outline and sits above the home indicator.
- Spec: height 64, side/bottom inset 16, radius pill, 3–5 items, active circle 46 in `--primary` with `--on-primary` icon, inactive icons `--muted`, bar `--surface` + `--shadow`. Ripple on tap, 280ms.
- Use for: the 3–5 destinations people use daily. Never more than 5.

## 02 · Hamburger menu / drawer (`…02-hamburger-drawer_IMG_2233.png`)
- Shows: a white panel slides in over the screen; the screen behind is **dimmed, scaled down and pushed aside** (depth effect). Panel: profile header (rounded-square avatar + two text lines), then rows Home (active), Orders, Wishlist, Offers, Settings, Help — each with a small rounded icon square. Active row = **filled primary pill** with white text.
- Spec: width 82%, outer radius 28, scrim `--nav-drawer-scrim`, background screen scale .92, rows 52 high, row radius pill, icon square 28/radius 10.
- Use for: secondary destinations (settings, help, offers). Don’t duplicate tab-bar destinations here.

## 03 · Top tabs (`…03-top-tabs_IMG_2234.png`)
- Shows: large title (“Store”) with a **segmented pill** under it: For you / Top charts / Kids. Active segment = filled primary pill; container is a recessed pill. Below: a list of rows (rounded icon, two text lines, rank number at the end).
- Spec: height 48, container `--raised`, active pill `--primary`, 2–4 tabs, content switches with horizontal swipe, label 14/600.
- Use for: switching views of the same content inside one screen.

## 05 · Hub & spoke (`…05-hub-and-spoke_IMG_2235.png`)
- Shows: “Home” with a **4×3 grid of tool tiles** (Pay, Scan, Bills, Recharge, Bank, Rewards, Travel, Insure, Loans, Gold, History, More). Each tile = pale tinted rounded square with a dark icon, label underneath. Lines radiating from a centre point are only the slide’s way of explaining the concept — **do not draw them in the app**. Content cards continue below the grid.
- Spec: 4 columns, tile 60 / radius 20, tint `--brand-100` (light) or `--raised` (dark), icon `--primary`, label 12/500, max 12 tiles, last one is always “More”.
- Use for: apps with many equal tools. Every tool returns to the hub (back / home), not sideways.

## 06 · Gesture nav (`…06-gesture-nav_IMG_2236.png`)
- Shows: full-bleed immersive screen (no bars). A “SWIPE UP” hint pill with chevrons, a vertical **action rail** at the end side (heart, comment, share in glassy rounded squares), creator row + title lines and a thin progress bar at the bottom, white home indicator; the next card peeks from below.
- Spec: rail buttons 44 radius 14 (translucent white 18%), progress 3px, hint pill shown only on first use, vertical swipe = next/previous, tap = pause. Hide the tab bar.
- Use for: feeds of one-item-at-a-time media. Rail goes to the left in RTL.

## 07 · Stack nav (`…07-stack-nav_IMG_2237.png`)
- Shows: Notifications screen sliding in from the side over the previous one (previous screen stays visible as a dark strip). Top: **back chevron** button, small breadcrumb (SETTINGS / NOTIFICATIONS), large title, then grouped rows (Push notifications, Email, SMS, Sound, Vibration, Do not disturb) as white rounded rows.
- Spec: push = slide from inline-end 280ms, previous screen shifts 30% and dims; back button 40 circle; title 30/700; breadcrumb 11 caps muted; rows 56 high, radius 20; edge-swipe back.
- Use for: every “go deeper” step (details, settings, forms).

## Combining patterns
- Pick **one root pattern per app**: tab bar, hub & spoke, or drawer. Stack nav is always available for depth; top tabs live inside a screen; gesture nav only for media feeds.
- Per style: **Nocturne Bento** → tab bar with active pill + label; **Terra Retro** → tab bar with tinted capsule, FAB allowed; **Velvet Soft** → raised soft pill buttons, soft-UI shadow on the floating bar.
- Persian/RTL: drawer enters from the right, stack pushes from the left, back chevron points right, action rail and progress mirror, tab order mirrors. Use logical properties.
- Light/dark: same shapes; only colours switch through tokens.

## Swipe between tabs (added v1.1)
Tabs switch by swiping left/right — from **inside the page** and from **the bar itself**.
- Page swipe: the page follows the finger (×0.3 resistance); release past **25% of the width** or faster than 0.5px/ms and over 40px → next/previous tab, new content slides in from the swiped side in 260ms (ease-out); otherwise it springs back.
- Bar swipe: drag a finger along the tab bar (tab bar, top tabs, segmented control) and the active tab follows it live; release keeps it. A plain tap still works.
- Direction mirrors in RTL: in LTR swipe left = next; in RTL swipe right = next (tab order starts from the right).
- Vertical scroll wins if the gesture is steeper than 30°. Reserve 20px at the screen edge for back / drawer. Gestures that start on a swipe-action row, a carousel, a slider or an input are ignored by the tab swipe. Disabled while a drawer, sheet, stack screen or reel is open. No wrap-around; haptic tick on change.
- Works with `NAVIGATION.md` patterns 01 and 03; not for the drawer.

## 2.0 — adaptive shell
`.c-shell` adapts to its container: **< 768px** bottom navigation (`.c-bottomnav`, style from the recipe: pill / dock / capsule); **≥ 768px** `.c-sidebar` replaces it and content gets 24px padding; **≥ 1100px** content is capped at `--content-max` (1080px). Same markup, no JavaScript.


## 2.1 · Premium interactive navigation controller

`tokens/navigation.js` is the reusable implementation layer. Load it after `fusion.js` and create a controller:

```js
const nav = RMiM.navigation.create({
  host: document.querySelector('#page-host'),
  tabs: document.querySelector('#main-tabs'),
  pages: [
    { id: 'home', label: 'Home' },
    { id: 'activity', label: 'Activity' },
    { id: 'details', label: 'Details', tab: false }
  ],
  initial: 'home',
  render: id => renderPage(id),
  onChange: ({ from, to, kind }) => updateBreadcrumb(from, to, kind)
});
```

Controller methods: `navigate(id)` pushes a nested route; `tab(id)` switches a main tab without adding stack history; `back()` returns to the previous nested route; `reset(id)` clears the stack; `setSmartRandom(boolean)` toggles page-based theme selection. The host owns the gesture surface; tab buttons use `data-route` attributes. Interactive descendants matching inputs, buttons, links, sliders, carousels, draggable elements or `[data-no-swipe]` are excluded from page swipes.

### Shared progress and gesture rules
- One progress value drives the active page, incoming page, Closure peek, figure-ground scrim and active tab indicator.
- Closure: 0% incoming page at rest; progressive reveal during drag; approximately 32% visible at the reference intermediate state; 100% on commit.
- Figure-ground: the outgoing page is progressively dimmed behind the incoming focus. The 17.4:1 → 2.5:1 notation is a visual reference only; actual text and control contrast must remain accessible.
- Left-edge Back is checked before ordinary horizontal tab swipes. It only activates when a nested history entry exists.
- Horizontal intent locks after recognition; vertical intent is left to native scrolling. Cancelled gestures spring back.
- Tab changes commit at 24% viewport travel or a short high-velocity flick. Default edge zone is 26px; completion motion is 280ms with `cubic-bezier(.22,1,.36,1)`.
- RTL mirrors tab order and swipe direction. The physical left-edge Back gesture remains explicitly left-edge-to-right.
- Reduced-motion preferences shorten transitions.

### Smart Random is a mode, not a theme
Four themes remain independently selectable: Fusion, Nocturne, Terra and Velvet. Each supports Light and Dark; Auto follows the system appearance. Smart Random is a separate navigation mode that chooses Nocturne, Terra or Velvet after each successful page change, avoids repeating the previous page theme when possible, and never selects Fusion. It does not randomize on rerenders, scroll, typing or ordinary component interactions.
