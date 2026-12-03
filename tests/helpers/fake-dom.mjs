// Small helpers for the tests: read built pages and run a browser script
// (src/js/*.js) in a Node "vm" sandbox with a minimal fake DOM. Only the
// DOM parts the scripts really use are faked, so no test library is needed.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const dist = path.join(root, 'dist');
export const LANGS = ['kk', 'ru', 'en'];
export const PAGES = ['index', 'about', 'activities', 'projects', 'contact', 'privacy'];

export function readPage(rel) {
  return fs.readFileSync(path.join(dist, rel), 'utf8');
}

export function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
}

// An element with attributes, a class list, events and text.
export function fakeElement(attrs = {}) {
  const attributes = { ...attrs };
  const classes = new Set();
  const handlers = {};
  return {
    attributes,
    textContent: '',
    innerHTMLWasSet: false,
    focused: false,
    get innerHTML() { return ''; },
    set innerHTML(v) { this.innerHTMLWasSet = true; },
    getAttribute: (n) => (n in attributes ? attributes[n] : null),
    setAttribute: (n, v) => { attributes[n] = String(v); },
    removeAttribute: (n) => { delete attributes[n]; },
    hasAttribute: (n) => n in attributes,
    classList: {
      add: (c) => classes.add(c),
      contains: (c) => classes.has(c),
      toggle: (c, on) => { if (on) classes.add(c); else classes.delete(c); },
    },
    addEventListener: (type, fn) => { handlers[type] = fn; },
    dispatch(type, event = {}) { return handlers[type] && handlers[type](event); },
    focus() { this.focused = true; },
  };
}

// localStorage that works, or one that throws like in some private modes.
export function fakeStorage({ broken = false, data = {} } = {}) {
  const store = { ...data };
  return {
    store,
    getItem(k) { if (broken) throw new Error('blocked'); return k in store ? store[k] : null; },
    setItem(k, v) { if (broken) throw new Error('blocked'); store[k] = String(v); },
  };
}

// Runs src/js/<name> with the given globals. Returns the sandbox.
export function runScript(name, globals) {
  const code = fs.readFileSync(path.join(root, 'src/js', name), 'utf8');
  const sandbox = { ...globals };
  vm.runInNewContext(code, sandbox, { filename: name });
  return sandbox;
}

// Reads the data-* attributes of the contact form from a built page, so the
// form tests use the real messages of that language.
export function formAttributes(lang) {
  const html = readPage(`${lang}/contact.html`);
  const tag = html.match(/<form class="contact-form"[^>]*>/)[0];
  const attrs = {};
  for (const m of tag.matchAll(/(data-[\w-]+)="([^"]*)"/g)) {
    attrs[m[1]] = m[2].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  }
  return attrs;
}
