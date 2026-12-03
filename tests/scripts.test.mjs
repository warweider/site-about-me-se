// Tests of the browser scripts in src/js, run with a small fake DOM.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fakeElement, fakeStorage, runScript, formAttributes, readJson } from './helpers/fake-dom.mjs';

const shared = readJson('content/shared.json');

// ---------- contact form (form.js) ----------

function setupForm(lang, values) {
  const form = fakeElement(formAttributes(lang));
  const status = fakeElement();
  form.querySelector = () => status;
  const boxes = {};
  form.elements = {};
  for (const name of ['name', 'email', 'message']) {
    form.elements[name] = Object.assign(fakeElement(), { id: name, name, value: values[name] || '' });
    boxes[name + '-error'] = fakeElement();
  }
  const window = { location: { href: '' } };
  const document = {
    querySelector: (sel) => (sel === '.contact-form' ? form : null),
    getElementById: (id) => boxes[id],
  };
  runScript('form.js', { document, window, encodeURIComponent });
  let prevented = false;
  form.dispatch('submit', { preventDefault: () => { prevented = true; } });
  return { form, status, boxes, window, prevented };
}

const valid = { name: 'Aigerim', email: 'aigerim@example.com', message: 'Hello, I liked your projects.' };

test('T-16 empty email shows the error of the current language and nothing is sent (AC-07, FR-10)', () => {
  for (const lang of ['kk', 'ru', 'en']) {
    const r = setupForm(lang, { ...valid, email: '' });
    const expected = formAttributes(lang)['data-err-email-required'];
    assert.equal(r.boxes['email-error'].textContent, expected);
    assert.equal(r.form.elements.email.getAttribute('aria-invalid'), 'true');
    assert.ok(r.form.elements.email.focused, 'focus moves to the field');
    assert.equal(r.window.location.href, '', 'no mail draft opened');
    assert.ok(r.prevented);
  }
});

test('T-17 invalid email, too short name and too short message are rejected (AC-07, FR-10)', () => {
  const attrs = formAttributes('en');
  const r = setupForm('en', { name: 'A', email: 'not-an-email', message: 'short' });
  assert.equal(r.boxes['name-error'].textContent, attrs['data-err-name-length']);
  assert.equal(r.boxes['email-error'].textContent, attrs['data-err-email-invalid']);
  assert.equal(r.boxes['message-error'].textContent, attrs['data-err-message-length']);
  assert.ok(r.form.elements.name.focused, 'focus goes to the first invalid field');
  assert.equal(r.window.location.href, '');
});

test('T-18 valid input opens a mailto draft to the public address with the message (AC-08, FR-11)', () => {
  const r = setupForm('ru', valid);
  const url = r.window.location.href;
  assert.ok(url.startsWith(`mailto:${shared.email}?subject=`), url);
  const body = decodeURIComponent(url.split('&body=')[1]);
  assert.ok(body.includes(valid.message) && body.includes(valid.email));
  assert.equal(r.status.textContent, formAttributes('ru')['data-success']);
  for (const box of Object.values(r.boxes)) assert.equal(box.textContent, '');
});

test('T-19 input with HTML is never inserted as HTML and cannot add mail headers (NFR-05)', () => {
  const evil = { name: '<img src=x onerror=alert(1)>', email: 'a@b.co', message: 'Hi\r\nBcc: spam@evil.test <b>bold</b>' };
  const r = setupForm('en', evil);
  for (const box of Object.values(r.boxes)) assert.equal(box.innerHTMLWasSet, false);
  assert.equal(r.status.innerHTMLWasSet, false);
  const url = r.window.location.href;
  assert.ok(!/[<>\r\n]/.test(url), 'special characters are encoded');
  assert.equal(url.split('&').length, 2, 'only subject and body parameters');
});

// ---------- theme (theme.js) ----------

function loadTheme(storage, systemDark = false) {
  const root = fakeElement();
  root.dataset = {};
  const button = fakeElement();
  const listeners = {};
  const document = {
    documentElement: root,
    querySelector: (sel) => (sel === '[data-theme-toggle]' ? button : null),
    addEventListener: (type, fn) => { listeners[type] = fn; },
  };
  const window = { matchMedia: () => ({ matches: systemDark }) };
  runScript('theme.js', { document, window, localStorage: storage });
  listeners.DOMContentLoaded();
  return { root, button };
}

test('T-20 the chosen theme is saved and applied again on the next page or reload (AC-11, FR-13)', () => {
  const storage = fakeStorage();
  const first = loadTheme(storage, false);
  assert.equal(first.button.getAttribute('aria-pressed'), 'false');
  first.button.dispatch('click');
  assert.equal(first.root.dataset.theme, 'dark');
  assert.equal(storage.store.theme, 'dark');
  const next = loadTheme(storage, false);
  assert.equal(next.root.dataset.theme, 'dark', 'dark theme stays after reload');
  assert.equal(next.button.getAttribute('aria-pressed'), 'true');
});

test('T-21 theme toggle still works if localStorage is blocked (private mode)', () => {
  const page = loadTheme(fakeStorage({ broken: true }), true);
  assert.equal(page.button.getAttribute('aria-pressed'), 'true', 'system dark theme is used');
  page.button.dispatch('click');
  assert.equal(page.root.dataset.theme, 'light');
});

// ---------- language (lang.js) ----------

function loadLang(storage, isEntry) {
  const replaced = [];
  let clickHandler = null;
  const document = {
    currentScript: fakeElement(isEntry ? { 'data-entry': '' } : {}),
    addEventListener: (type, fn) => { clickHandler = fn; },
  };
  const window = { location: { replace: (url) => replaced.push(url) } };
  runScript('lang.js', { document, window, localStorage: storage });
  return { replaced, click: (lang) => clickHandler({ target: { closest: () => fakeElement({ 'data-lang-link': lang }) } }) };
}

test('T-22 chosen language is remembered and the entry page opens it next time (FR-03)', () => {
  const storage = fakeStorage();
  loadLang(storage, false).click('kk');
  assert.equal(storage.store.lang, 'kk');
  assert.deepEqual(loadLang(storage, true).replaced, ['kk/index.html']);
});

test('T-23 an unknown saved language is ignored, so the entry page stays (FR-03)', () => {
  assert.deepEqual(loadLang(fakeStorage({ data: { lang: 'javascript:alert(1)' } }), true).replaced, []);
  assert.deepEqual(loadLang(fakeStorage({ broken: true }), true).replaced, []);
});

// ---------- mobile menu (menu.js) ----------

test('T-24 menu button opens and closes the menu; Esc closes it and returns focus (FR-14, AC-09)', () => {
  const button = fakeElement({ 'aria-expanded': 'false' });
  const panel = fakeElement();
  let keydown = null;
  const document = {
    querySelector: () => button,
    getElementById: () => panel,
    addEventListener: (type, fn) => { keydown = fn; },
  };
  runScript('menu.js', { document });
  button.dispatch('click');
  assert.equal(button.getAttribute('aria-expanded'), 'true');
  assert.ok(panel.classList.contains('is-open'));
  keydown({ key: 'Escape' });
  assert.equal(button.getAttribute('aria-expanded'), 'false');
  assert.ok(!panel.classList.contains('is-open'));
  assert.ok(button.focused);
});
