// Runtime smoke tests for the navigation controller without third-party dependencies.
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
class Element {
  constructor(tag = 'div') {
    this.tagName = tag; this.children = []; this.parentNode = null; this.dataset = {}; this.attrs = {};
    this.style = { setProperty() {}, transform: '', cssText: '' }; this.listeners = {}; this.clientWidth = 360; this.innerHTML = '';
    this.classList = { add() {}, remove() {}, contains() { return false; } };
  }
  append(...nodes) { for (const n of nodes) { n.remove?.(); this.children.push(n); n.parentNode = this; } }
  replaceChildren(...nodes) { this.children.forEach(n => { n.parentNode = null; }); this.children = []; this.append(...nodes); }
  remove() { if (this.parentNode) { this.parentNode.children = this.parentNode.children.filter(n => n !== this); this.parentNode = null; } }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(k, fn) { (this.listeners[k] ||= []).push(fn); }
  removeEventListener(k, fn) { this.listeners[k] = (this.listeners[k] || []).filter(x => x !== fn); }
  dispatchEvent(e) { (this.listeners[e.type] || []).forEach(fn => fn(e)); return true; }
  querySelector() { return null; }
  querySelectorAll() { return this.children.filter(n => n.dataset.route); }
  getBoundingClientRect() { const i = this.parentNode ? this.parentNode.children.indexOf(this) : 0; return { left: i * 100, right: i * 100 + 100, width: 100 }; }
  closest() { return null; }
}
const document = { documentElement: { dir: 'ltr' }, createElement: tag => new Element(tag) };
const context = {
  document, CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
  performance: { now: () => Date.now() }, setTimeout, requestAnimationFrame: fn => setTimeout(fn, 0),
  matchMedia: () => ({ matches: false }), console, Math, Date
};
context.globalThis = context; context.window = context;
context.RMiM = { state: { style: 'fusion', smartRandom: false }, set(p) { Object.assign(this.state, p); return this.state; } };
vm.runInNewContext(fs.readFileSync(path.join(root, 'tokens/navigation.js'), 'utf8'), context);
const host = new Element(), tabs = new Element();
for (const id of ['home', 'activity', 'profile']) { const b = new Element('button'); b.dataset.route = id; tabs.append(b); }
const nav = context.RMiM.navigation.create({ host, tabs, pages: [{ id: 'home' }, { id: 'activity' }, { id: 'profile' }, { id: 'detail', tab: false }], initial: 'home', history: false, render: id => `<p>${id}</p>` });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const pointer = (type, x, y) => ({ type, pointerId: 1, button: 0, clientX: x, clientY: y, target: new Element(), cancelable: true, preventDefault() {} });
try {
  // Root edge-right gesture must be blocked rather than switching tabs.
  host.dispatchEvent(pointer('pointerdown', 5, 100)); host.dispatchEvent(pointer('pointermove', 150, 102));
  if (nav.state.progress !== 0 || nav.current !== 'home') throw new Error('root edge gesture was not blocked');
  host.dispatchEvent(pointer('pointerup', 150, 102));
  // A page swipe tracks the finger and commits the next page.
  host.dispatchEvent(pointer('pointerdown', 150, 100)); host.dispatchEvent(pointer('pointermove', 30, 102));
  if (Math.abs(nav.state.progress - 120 / 360) > .01) throw new Error('page progress did not follow the finger');
  host.dispatchEvent(pointer('pointerup', 30, 102)); await wait(370);
  if (nav.current !== 'activity') throw new Error('swipe tab commit failed');
  nav.navigate('detail'); await wait(370);
  if (nav.current !== 'detail' || nav.stack[0] !== 'activity') throw new Error('nested push failed');
  nav.back(); await wait(370);
  if (nav.current !== 'activity' || nav.stack.length) throw new Error('nested Back failed');
  nav.setSmartRandom(true); nav.tab('profile'); await wait(370);
  if (!['nocturne', 'terra', 'velvet'].includes(context.RMiM.state.style)) throw new Error('Smart Random selected an invalid theme');
  console.log('navigation smoke: root-edge priority, live swipe progress, tab commit, nested push, Back and Smart Random passed');
} catch (error) { console.error(error); process.exitCode = 1; }
