/* R’MiM Navigation 2.1 — shared-progress tab, stack and edge-swipe controller.
   Requires tokens.js + fusion.js. API: RMiM.navigation.create(options). */
(function (g) {
  'use strict';
  const R = g.RMiM = g.RMiM || {};
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const excluded = 'input,textarea,select,option,button,a,[contenteditable="true"],[data-no-swipe],.c-slider,.c-carousel,.carousel,.swiper,.draggable,[role="slider"]';
  const reduced = () => !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const personalities = ['nocturne', 'terra', 'velvet'];
  function nextRandom(previous) {
    const pool = personalities.filter(x => x !== previous);
    return pool[Math.floor(Math.random() * pool.length)] || personalities[0];
  }
  function create(options) {
    const o = options || {}, host = o.host, tabs = o.tabs;
    if (!host || typeof o.render !== 'function') throw new Error('RMiM.navigation: host and render(id) are required');
    const pages = (o.pages || []).map(p => typeof p === 'string' ? { id: p, label: p } : p);
    if (!pages.length) throw new Error('RMiM.navigation: at least one page is required');
    const byId = id => pages.find(p => p.id === id);
    const tabOf = id => { const p = byId(id); return p && p.tabId ? p.tabId : id; };
    const tabIds = o.tabsList || pages.filter(p => p.tab !== false).map(p => p.id);
    const directionBetween = (from, to) => { const a = tabIds.indexOf(tabOf(from)), b = tabIds.indexOf(tabOf(to)); const pa = pages.findIndex(p => p.id === from), pb = pages.findIndex(p => p.id === to); const logical = a >= 0 && b >= 0 && a !== b ? (b > a ? 1 : -1) : (pb >= pa ? 1 : -1); return logical * (document.documentElement.dir === 'rtl' ? -1 : 1); };
    const edge = o.edgeWidth || 26, threshold = o.commitRatio || .24, duration = o.duration || 280;
    const easing = 'cubic-bezier(.22,1,.36,1)';
    let current = o.initial || pages[0].id, stack = [], gesture = null, busy = false, active = null;
    const historyEnabled = o.history !== false && !!g.history && typeof g.history.pushState === 'function';
    let lastRandom = R.state && R.state.style;
    const state = { current, stack, progress: 0, direction: 0, gesture: null, smartRandom: !!(R.state && R.state.smartRandom) };
    let scrim = null;
    const node = (id, cls) => {
      const el = document.createElement('section'); el.className = 'rmim-nav-page ' + (cls || '');
      el.dataset.route = id; el.setAttribute('aria-label', (byId(id) || {}).label || id);
      const content = o.render(id); if (typeof content === 'string') el.innerHTML = content; else if (content) el.append(content);
      return el;
    };
    const initial = node(current, 'is-active');
    host.replaceChildren(initial); active = initial;
    host.classList.add('rmim-nav-host');
    const indicator = tabs && (tabs.querySelector('[data-rmim-indicator]') || (() => { const x = document.createElement('i'); x.className = 'rmim-tab-indicator'; x.dataset.rmimIndicator = ''; tabs.append(x); return x; })());
    const tabButtons = () => tabs ? Array.from(tabs.querySelectorAll('[data-route]')) : [];
    const positionIndicator = (from, to, progress) => {
      if (!indicator || !tabs) return;
      const fromTab = tabOf(from), toTab = tabOf(to);
      const a = tabButtons().find(b => b.dataset.route === fromTab), b = tabButtons().find(b => b.dataset.route === toTab);
      if (!a || !b) return;
      const ar = a.getBoundingClientRect(), br = b.getBoundingClientRect(), tr = tabs.getBoundingClientRect();
      const left = ar.left - tr.left + (br.left - ar.left) * progress;
      const width = ar.width + (br.width - ar.width) * progress;
      indicator.style.width = width + 'px'; indicator.style.transform = `translate3d(${left}px,0,0)`;
      tabs.style.setProperty('--rmim-tab-progress', progress);
    };
    const markTabs = id => { const selected = tabOf(id); tabButtons().forEach(b => { const on = b.dataset.route === selected; b.setAttribute('aria-selected', String(on)); b.setAttribute('aria-current', on ? 'page' : 'false'); }); };
    const setProgress = (from, to, progress, direction, kind) => {
      const p = clamp(progress, 0, 1), w = host.clientWidth || 1;
      state.progress = p; state.direction = direction; state.gesture = kind;
      const sign = direction > 0 ? 1 : -1;
      active.style.transition = 'none'; active.style.transform = `translate3d(${-sign * p * w}px,0,0)`;
      active.style.opacity = String(1 - p * .08);
      if (gesture && gesture.incoming) {
        gesture.incoming.style.transition = 'none';
        gesture.incoming.style.transform = `translate3d(${sign * (1 - p) * w}px,0,0)`;
        gesture.incoming.style.clipPath = 'inset(0 0 0 0)';
        if (scrim) scrim.style.opacity = String(p * .22);
        gesture.incoming.style.opacity = String(.88 + p * .12);
      }
      host.style.setProperty('--rmim-dim', String(p * .18));
      positionIndicator(from, to, p);
      host.dispatchEvent(new CustomEvent('rmim:navigation-progress', { detail: { from, to, progress: p, direction, kind } }));
    };
    const randomizeForPage = () => {
      if (!(R.state && R.state.smartRandom)) return;
      const choice = nextRandom(lastRandom); lastRandom = choice;
      R.set({ style: choice, smartRandom: true });
    };
    const finish = (to, direction, kind, push) => {
      if (busy || !byId(to) || to === current) return false;
      busy = true;
      const from = current, hasGestureIncoming = !!(gesture && gesture.incoming), incoming = hasGestureIncoming ? gesture.incoming : node(to, 'is-incoming');
      const w = host.clientWidth || 1, sign = direction > 0 ? 1 : -1;
      if (!hasGestureIncoming) { incoming.style.transform = `translate3d(${sign * w}px,0,0)`; incoming.style.opacity = '0'; host.append(incoming); }
      const ms = reduced() ? 1 : duration;
      active.style.transition = `transform ${ms}ms ${easing},opacity ${ms}ms ${easing}`;
      incoming.style.transition = `transform ${ms}ms ${easing},opacity ${ms}ms ${easing},clip-path ${ms}ms ${easing}`;
      active.style.transform = `translate3d(${-sign * w}px,0,0)`;
      active.style.opacity = '.92';
      incoming.style.transform = 'translate3d(0,0,0)'; incoming.style.opacity = '1'; incoming.style.clipPath = 'inset(0 0 0 0)';
      host.style.setProperty('--rmim-dim', '0');
      if (scrim) { scrim.remove(); scrim = null; }
      positionIndicator(from, to, 1);
      const done = () => {
        active.remove(); incoming.classList.remove('is-incoming'); incoming.classList.add('is-active');
        incoming.style.cssText = ''; active = incoming; current = to; state.current = to;
        if (push) stack.push(from);
        state.progress = 0; state.direction = 0; state.gesture = null; busy = false; gesture = null;
        markTabs(current); positionIndicator(current, current, 0); randomizeForPage();
        if (kind === 'back' && historyEnabled) g.history.back();
        else if (historyEnabled && !['browser-back', 'reset'].includes(kind)) g.history.pushState(Object.assign({}, g.history.state || {}, { __rmimRoute: to }), '', g.location.href);
        if (typeof o.onChange === 'function') o.onChange({ from, to, kind, stack: stack.slice() });
        host.dispatchEvent(new CustomEvent('rmim:navigation-change', { detail: { from, to, kind, stack: stack.slice() } }));
      };
      if (ms === 1) requestAnimationFrame(done); else { let settled = false; const settle = () => { if (settled) return; settled = true; done(); }; incoming.addEventListener('transitionend', settle, { once: true }); setTimeout(settle, ms + 60); }
      return true;
    };
    const cancel = () => {
      if (!gesture) return;
      const G = gesture, ms = reduced() ? 1 : 190;
      [active, G.incoming].filter(Boolean).forEach(el => { el.style.transition = `transform ${ms}ms ${easing},opacity ${ms}ms ${easing},clip-path ${ms}ms ${easing}`; });
      active.style.transform = 'translate3d(0,0,0)'; active.style.opacity = '1';
      if (G.incoming) { G.incoming.style.transform = `translate3d(${G.direction > 0 ? 100 : -100}%,0,0)`; G.incoming.style.opacity = '0'; }
      host.style.setProperty('--rmim-dim', '0'); if (scrim) { scrim.remove(); scrim = null; } positionIndicator(current, G.to, 0);
      setTimeout(() => { if (G.incoming) G.incoming.remove(); active.style.cssText = ''; if (scrim) { scrim.remove(); scrim = null; } gesture = null; state.progress = 0; state.gesture = null; positionIndicator(current, current, 0); }, ms + 10);
    };
    const begin = (to, direction, kind) => {
      if (busy || !byId(to) || to === current) return false;
      const incoming = node(to, 'is-incoming');
      const sign = direction > 0 ? 1 : -1;
      incoming.style.transform = `translate3d(${sign * 100}%,0,0)`; incoming.style.opacity = '0';
      host.append(incoming); gesture = { from: current, to, direction, kind, incoming, start: performance.now() };
      setProgress(current, to, 0, direction, kind); return true;
    };
    const navigate = (id, opts) => {
      opts = opts || {}; const idx = pages.findIndex(p => p.id === current), target = pages.findIndex(p => p.id === id);
      if (target < 0 || id === current) return false;
      const direction = opts.direction || directionBetween(current, id);
      if (opts.push !== false) stack.push(current);
      return finish(id, direction, opts.kind || 'push', false);
    };
    const tab = id => {
      const a = tabIds.indexOf(tabOf(current)), b = tabIds.indexOf(tabOf(id));
      if (b < 0 || busy) return false;
      if (a === b) {
        if (current === id || !byId(id)) return false;
        stack = [];
        return finish(id, directionBetween(current, id), 'tab', false);
      }
      const direction = (a < 0 ? 1 : (b > a ? 1 : -1)) * (document.documentElement.dir === 'rtl' ? -1 : 1);
      stack = [];
      begin(id, direction, 'tab');
      return finish(id, direction, 'tab', false);
    };
    const back = () => {
      if (!stack.length || busy) return false;
      if (historyEnabled && g.history.state && g.history.state.__rmimRoute === current) { g.history.back(); return true; }
      const previous = stack.pop(); return finish(previous, directionBetween(current, previous), 'back', false);
    };
    const pointerDown = e => {
      if (busy || gesture || e.button > 0 || e.target.closest(excluded)) return;
      const r = host.getBoundingClientRect(), x = e.clientX - r.left;
      gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, start: performance.now(), mode: '', from: current, to: null, direction: 0, edge: x <= edge, incoming: null, lastX: e.clientX };
    };
    const pointerMove = e => {
      if (!gesture || gesture.id !== e.pointerId || !('x' in gesture) || busy) return;
      const G = gesture, dx = e.clientX - G.x, dy = e.clientY - G.y;
      if (!G.mode && Math.hypot(dx, dy) >= 12) {
        if (Math.abs(dy) > Math.abs(dx) * 1.15) { gesture = null; return; }
        if (Math.abs(dx) < Math.abs(dy) * 1.35) return;
        G.mode = 'horizontal';
        if (G.edge && dx > 0) { if (stack.length) { G.kind = 'back'; G.to = stack[stack.length - 1]; G.direction = directionBetween(current, G.to); } else G.kind = 'blocked'; }
        else {
          const i = tabIds.indexOf(tabOf(current)), next = i + ((dx < 0 ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1));
          if (i < 0 || next < 0 || next >= tabIds.length) { G.kind = 'blocked'; return; }
          G.kind = 'tab'; G.to = tabIds[next]; G.direction = dx < 0 ? 1 : -1;
        }
        if (G.kind === 'blocked') return;
        const incoming = node(G.to, 'is-incoming'); G.incoming = incoming;
        scrim = document.createElement('i'); scrim.className = 'rmim-nav-scrim'; scrim.setAttribute('aria-hidden', 'true'); host.append(scrim, incoming);
      }
      if (G.mode !== 'horizontal' || G.kind === 'blocked') return;
      const width = Math.max(1, host.clientWidth), direction = G.direction;
      let p = G.kind === 'back' ? clamp(dx / width, 0, 1) : clamp(Math.abs(dx) / width, 0, 1);
      G.lastX = e.clientX; setProgress(G.from, G.to, p, direction, G.kind);
      if (e.cancelable) e.preventDefault();
      if (host.setPointerCapture) host.setPointerCapture(e.pointerId);
    };
    const pointerUp = e => {
      if (!gesture || gesture.id !== e.pointerId || !('x' in gesture)) return;
      const G = gesture, dx = e.clientX - G.x, dt = Math.max(1, performance.now() - G.start), velocity = Math.abs(dx) / dt;
      if (G.mode !== 'horizontal' || G.kind === 'blocked') { gesture = null; return; }
      const p = state.progress, commit = p >= threshold || (p > .12 && velocity > .55);
      if (commit) {
        if (G.kind === 'back') stack.pop();
        finish(G.to, G.direction, G.kind, G.kind !== 'back' && G.kind !== 'tab');
      } else cancel();
    };
    if (historyEnabled) {
      if (!g.history.state || g.history.state.__rmimRoute !== current) g.history.replaceState(Object.assign({}, g.history.state || {}, { __rmimRoute: current }), '', g.location.href);
      g.addEventListener('popstate', e => { const target = e.state && e.state.__rmimRoute; if (!target || target === current || !byId(target) || busy) return; const at = stack.lastIndexOf(target); if (at >= 0) stack.splice(at); else if (byId(current)) stack.push(current); const dir = directionBetween(current, target); finish(target, dir, 'browser-back', false); });
    }
    host.addEventListener('pointerdown', pointerDown);
    host.addEventListener('pointermove', pointerMove, { passive: false });
    host.addEventListener('pointerup', pointerUp); host.addEventListener('pointercancel', pointerUp);
    if (tabs) {
      let scrub = null, suppressClick = false;
      tabs.addEventListener('click', e => { const b = e.target.closest('[data-route]'); if (suppressClick) { e.preventDefault(); suppressClick = false; return; } if (b) tab(b.dataset.route); });
      tabs.addEventListener('pointerdown', e => { const b = e.target.closest('[data-route]'); if (b) scrub = { id: e.pointerId, x: e.clientX, from: current, target: current, progress: 0, moved: false }; });
      tabs.addEventListener('pointermove', e => {
        if (!scrub || scrub.id !== e.pointerId) return;
        if (Math.abs(e.clientX - scrub.x) > 8) scrub.moved = true;
        if (!scrub.moved) return;
        const bs = tabButtons(), fromIndex = tabIds.indexOf(scrub.from);
        if (fromIndex < 0) return;
        const target = bs.reduce((best, b) => { const r = b.getBoundingClientRect(), c = (r.left + r.right) / 2; return !best || Math.abs(c - e.clientX) < best.dist ? { b, dist: Math.abs(c - e.clientX) } : best; }, null)?.b;
        if (!target || target.dataset.route === scrub.from) { scrub.target = scrub.from; scrub.progress = 0; positionIndicator(scrub.from, scrub.from, 0); return; }
        const a = bs.find(b => b.dataset.route === scrub.from), ar = a.getBoundingClientRect(), br = target.getBoundingClientRect();
        const start = (ar.left + ar.right) / 2, end = (br.left + br.right) / 2, p = clamp((e.clientX - start) / (end - start || 1), 0, 1);
        scrub.target = target.dataset.route; scrub.progress = p; positionIndicator(scrub.from, scrub.target, p);
        if (e.cancelable) e.preventDefault();
      }, { passive: false });
      tabs.addEventListener('pointerup', e => {
        if (!scrub || scrub.id !== e.pointerId) return;
        const S = scrub; scrub = null;
        if (S.moved) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); if (S.target !== S.from && S.progress >= .2) tab(S.target); else positionIndicator(current, current, 0); }
      });
      tabs.addEventListener('pointercancel', e => { if (scrub && scrub.id === e.pointerId) { scrub = null; positionIndicator(current, current, 0); } });
    }
    markTabs(current); positionIndicator(current, current, 0);
    return {
      get current() { return current; }, get stack() { return stack.slice(); }, get state() { return Object.assign({}, state, { stack: stack.slice() }); },
      navigate, tab, back,
      reset(id) { const target = id || (tabIds[0] || pages[0].id); stack = []; if (target === current) return true; const a = tabIds.indexOf(current), b = tabIds.indexOf(target); return finish(target, directionBetween(current, target), 'reset', false); },
      setSmartRandom(enabled) { state.smartRandom = !!enabled; if (state.smartRandom) lastRandom = R.state && personalities.includes(R.state.style) ? R.state.style : null; R.set({ smartRandom: state.smartRandom }); return state.smartRandom; },
      destroy() { host.removeEventListener('pointerdown', pointerDown); host.removeEventListener('pointermove', pointerMove); host.removeEventListener('pointerup', pointerUp); host.removeEventListener('pointercancel', pointerUp); host.classList.remove('rmim-nav-host'); }
    };
  }
  R.navigation = { create, version: '2.1.0' };
})(typeof window === 'undefined' ? globalThis : window);
