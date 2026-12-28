# No zoom, keyboard-safe (web / PWA apps)
**Why the page zooms or jumps:** (1) iOS zooms into any input whose font-size is below 16px when it gets focus; (2) pinch and double-tap; (3) when the keyboard opens, iOS shifts the visual viewport so the page jumps and can stay shifted/zoomed after you close it.

**Fix (all of it is in `tokens/base.css` + `tokens/base.js`, and already inlined in `preview/rmim-app.html`):**
1. Viewport: `width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover,interactive-widget=resizes-content`.
2. Every `input / textarea / select` is ≥ 16px (`font-size:max(16px,1em)!important`), including Persian text.
3. `touch-action: pan-x pan-y` on `html` (no pinch, no double-tap zoom); `manipulation` on buttons.
4. JS: cancel `gesturestart / gesturechange / gestureend`, `dblclick`, two-finger `touchmove`, Ctrl+wheel and Ctrl +/−/0.
5. Lock the document: `body{position:fixed}` with height = `visualViewport.height` and `translateY(visualViewport.offsetTop)`, re-measured on viewport resize/scroll, so the keyboard never pushes the page. Scroll only inside `main`.
6. On focus scroll the field into the middle of `main`; on blur re-apply the viewport meta to reset any zoom iOS applied.
7. Native apps (Flutter/Swift) don’t have this problem.

**Accessibility note:** blocking zoom conflicts with WCAG 1.4.4 for low-vision users. Compensate: body text ≥ 16px, contrast ≥ 4.5:1, and an in-app **Text size** setting (`--text-scale` 0.9–1.3). If an audience needs zoom, remove `maximum-scale` / `user-scalable=no` and the gesture guards but keep rule 2.

## 2.0 notes
- `tokens/base.css` + `tokens/base.js` are the canonical implementation. The no-zoom guard is always on; the **keyboard-safe viewport lock is opt-in**: `<html data-lock>` (use it for single-screen, app-like products; leave it off for long scrolling pages such as the showcase).
- `.press` (scale .96) is available for custom buttons; `.c-btn` already does it.
- Verified in Chromium: all inputs/selects/textareas compute ≥ 16px in both languages; the sample app’s fields keep 16px; no horizontal overflow at 390 / 820 / 1280px. Real-device iOS Safari behaviour (focus zoom, keyboard viewport) should be confirmed on a device before release.
