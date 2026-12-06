// Tests of the built pages in dist/ (npm test runs the build first).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { dist, LANGS, PAGES, readPage, readJson } from './helpers/fake-dom.mjs';

const texts = Object.fromEntries(LANGS.map((l) => [l, readJson(`content/${l}.json`)]));
const shared = readJson('content/shared.json');

function allPages() {
  return LANGS.flatMap((lang) => PAGES.map((page) => ({ lang, page, html: readPage(`${lang}/${page}.html`) })));
}

function visibleText(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
}

test('T-04 every page has the lang of its folder and exactly one h1 (AC-02, NFR-09, NFR-03)', () => {
  for (const { lang, page, html } of allPages()) {
    assert.ok(html.includes(`<html lang="${lang}">`), `${lang}/${page}`);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${lang}/${page}`);
  }
});

test('T-05 the language switcher opens the same page in the other languages (AC-01, FR-03)', () => {
  for (const { lang, page, html } of allPages()) {
    for (const other of LANGS) {
      assert.ok(html.includes(`href="../${other}/${page}.html" hreflang="${other}"`), `${lang}/${page} -> ${other}`);
    }
  }
});

test('T-06 education shows KBTU, Information Systems, 3rd year, Lyceum No. 134 and plans (AC-03, FR-04, FR-08)', () => {
  const text = visibleText(readPage('en/about.html'));
  for (const fact of ['KBTU', 'Information Systems, 3rd year', 'Lyceum No. 134', "master's degree abroad"]) {
    assert.ok(text.includes(fact.replace("'", '&#39;')) || text.includes(fact), fact);
  }
  for (const lang of LANGS) {
    const html = readPage(`${lang}/about.html`);
    assert.ok(html.includes('KBTU') && html.includes('134'), lang);
  }
});

test('T-07 each completed subject has a name and a one-line description in every language (AC-04, FR-05)', () => {
  for (const lang of LANGS) {
    const subjects = texts[lang].about.subjects;
    assert.equal(subjects.length, 5, lang);
    const html = readPage(`${lang}/about.html`);
    for (const s of subjects) {
      assert.ok(s.name.trim() && s.text.trim(), `${lang}: ${s.name}`);
      assert.ok(!s.text.includes('\n'), `${lang}: one line`);
      assert.ok(html.includes(s.name.replace(/'/g, '&#39;')), `${lang}: ${s.name} on page`);
    }
  }
});

test('T-08 project links are public HTTPS pages that open safely in a new tab; no empty links (AC-05, AC-06, FR-07)', () => {
  for (const lang of LANGS) {
    const html = readPage(`${lang}/projects.html`);
    const links = [...html.matchAll(/<li class="card project">[\s\S]*?<a ([^>]*)>/g)].map((m) => m[1]);
    assert.equal(links.length, texts[lang].projects.items.length, lang);
    for (const a of links) {
      assert.match(a, /href="https:\/\/github\.com\/[\w-]+\/[\w-]+"/);
      assert.ok(a.includes('target="_blank"') && a.includes('rel="noopener noreferrer"'), a);
    }
    assert.ok(!/href=""|href="#"/.test(html), `${lang}: empty or placeholder link`);
  }
});

test('T-09 contact page shows the public email, GitHub and LinkedIn (FR-09)', () => {
  for (const lang of LANGS) {
    const html = readPage(`${lang}/contact.html`);
    assert.ok(html.includes(`href="mailto:${shared.email}"`), lang);
    assert.ok(html.includes(`href="${shared.github}"`), lang);
    assert.ok(html.includes(`href="${shared.linkedin}"`), lang);
  }
});

test('T-10 privacy statement exists in every language and names localStorage (AC-10, FR-12)', () => {
  for (const lang of LANGS) {
    const html = readPage(`${lang}/privacy.html`);
    assert.ok(html.includes('localStorage'), lang);
    assert.ok(readPage(`${lang}/index.html`).includes('href="privacy.html"'), `${lang}: footer link`);
  }
});

test('T-11 no private data in pages (text and attributes) or content files: no phone, IIN, address, tel: link (NFR-04)', () => {
  const phone = /(\+7|8)[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/;
  const iin = /\b\d{12}\b/;
  const address = /\b(ул\.|улица|көшесі|street|кв\.|apt\.)/i;
  // Raw HTML, so meta, alt, aria-label and data-* attributes are scanned too (review R-05).
  const sources = [
    ...allPages().map(({ lang, page, html }) => ({ where: `${lang}/${page}`, text: html })),
    { where: 'entry', text: readPage('index.html') },
    ...['kk', 'ru', 'en', 'shared'].map((f) => ({ where: `content/${f}.json`, text: JSON.stringify(readJson(`content/${f}.json`)) })),
  ];
  for (const { where, text } of sources) {
    assert.ok(!phone.test(text), `${where}: phone`);
    assert.ok(!iin.test(text), `${where}: IIN`);
    assert.ok(!address.test(text), `${where}: address`);
    assert.ok(!/href="tel:/i.test(text), `${where}: tel link`);
  }
});

test('T-12 no external scripts, no inline event handlers, no trackers (NFR-05, scope)', () => {
  for (const { lang, page, html } of [...allPages(), { lang: '', page: 'entry', html: readPage('index.html') }]) {
    for (const m of html.matchAll(/<script[^>]*src="([^"]+)"/g)) {
      assert.ok(!/^(https?:)?\/\//.test(m[1]), `${lang}/${page}: external script ${m[1]}`);
    }
    assert.ok(!/\son[a-z]+="/i.test(html), `${lang}/${page}: inline handler`);
    assert.ok(!/google-analytics|gtag\(|googletagmanager|metrika/i.test(html), `${lang}/${page}: tracker`);
  }
});

test('T-13 home page with its CSS, JS and photo weighs under 1 MB (NFR-06)', () => {
  let bytes = 0;
  for (const lang of LANGS) bytes = Math.max(bytes, fs.statSync(path.join(dist, lang, 'index.html')).size);
  for (const dir of ['css', 'js']) {
    for (const f of fs.readdirSync(path.join(dist, dir))) bytes += fs.statSync(path.join(dist, dir, f)).size;
  }
  // The browser loads one photo size from srcset; count the largest.
  bytes += fs.statSync(path.join(dist, 'assets/photo-1200.jpg')).size;
  assert.ok(bytes < 1024 * 1024, `${bytes} bytes`);
});

test('T-14 the menu on every page links to all sections, so each is one click away (FR-14, NFR-02)', () => {
  for (const { lang, page, html } of allPages()) {
    const nav = html.match(/id="site-nav">\s*<nav[\s\S]*?<\/nav>/);
    assert.ok(nav, `${lang}/${page}: no nav`);
    for (const target of ['about', 'activities', 'projects', 'contact']) {
      assert.ok(nav[0].includes(`href="${target}.html"`), `${lang}/${page} -> ${target}`);
    }
    assert.ok(html.includes('class="menu-button"') && html.includes('aria-controls="site-nav"'), `${lang}/${page}: menu button`);
  }
});

test('T-15 activities show football, volunteering and school events in every language (FR-06)', () => {
  for (const lang of LANGS) {
    const html = readPage(`${lang}/activities.html`);
    assert.equal(texts[lang].activities.items.length, 3, lang);
    for (const item of texts[lang].activities.items) assert.ok(html.includes(item.title), `${lang}: ${item.title}`);
  }
});

test('T-25 every page has a Content-Security-Policy that allows only own scripts and styles (NFR-05)', () => {
  for (const { lang, page, html } of [...allPages(), { lang: '', page: 'entry', html: readPage('index.html') }]) {
    const csp = (html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/) || [])[1] || '';
    assert.match(csp, /default-src 'self'/, `${lang}/${page}`);
    assert.match(csp, /object-src 'none'/, `${lang}/${page}`);
    assert.ok(!csp.includes('unsafe-inline') && !csp.includes('unsafe-eval'), `${lang}/${page}`);
  }
});

test('T-26 home page photo is local, has alt text in every language and keeps its size (NFR-03, NFR-06)', () => {
  for (const lang of LANGS) {
    const img = (readPage(`${lang}/index.html`).match(/<img [^>]*>/) || [''])[0];
    assert.ok(img.includes('src="../assets/photo-1200.jpg"') && img.includes('photo-800.jpg 800w'), lang);
    assert.ok(img.includes(`alt="${texts[lang].home.photoAlt}"`) && texts[lang].home.photoAlt.trim(), `${lang}: alt`);
    assert.match(img, /width="\d+" height="\d+"/, `${lang}: size set to avoid layout shift`);
  }
  assert.ok(fs.statSync(path.join(dist, 'assets/photo-800.jpg')).size < 200 * 1024, 'phone size');
  assert.ok(fs.statSync(path.join(dist, 'assets/photo-1200.jpg')).size < 400 * 1024, 'desktop size');
});

test('T-29 hreflang links are absolute URLs of the public site for kk, ru, en and x-default (NFR-09, review R-07)', () => {
  const site = readJson('content/shared.json').siteUrl;
  assert.match(site, /^https:\/\/.+\/$/);
  for (const { lang, page, html } of allPages()) {
    for (const code of LANGS) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${code}" href="${site}${code}/${page}.html">`), `${lang}/${page} -> ${code}`);
    }
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${site}">`), `${lang}/${page} x-default`);
  }
});

test('T-30 animations: page transitions are on, and all motion stops for prefers-reduced-motion (NFR-03, NFR-08)', () => {
  const css = fs.readFileSync(path.join(dist, 'css/style.css'), 'utf8');
  assert.match(css, /@view-transition\s*{\s*navigation: auto;/, 'cross-page transition');
  const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
  assert.match(reduced, /@view-transition\s*{\s*navigation: none;/, 'page transition off');
  assert.match(reduced, /animation: none !important;/, 'animations off');
  assert.match(reduced, /transition: none !important;/, 'transitions off');
  // Entrance animations must not hold a value after they end (would block hover).
  for (const m of css.matchAll(/animation: [^;]*(rise-in|name-in|photo-in)[^;]*;/g)) {
    assert.ok(m[0].includes('backwards'), m[0]);
  }
});
