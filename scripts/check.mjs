// Automated checks of the built site in dist/ (run `npm run build` first).
// Node 18+, no dependencies. Exit code 1 if any check fails.
//
// Checks for every language page:
//   C1 <html lang> matches the folder          (NFR-09, AC-02)
//   C2 UTF-8 charset and viewport meta          (NFR-09, NFR-01)
//   C3 non-empty <title> and meta description   (NFR-09)
//   C4 exactly one <h1>                         (NFR-03)
//   C5 switcher links to the same page in kk, ru, en (FR-03, AC-01)
//   C6 the current language is marked aria-current (FR-03)
//   C7 all local links and files exist          (NFR-02)
//   C8 no unresolved {{placeholders}}           (build)
//   C9 external links in new tabs have rel="noopener noreferrer" (NFR-05)
//   C10 titles differ between languages (text is really translated)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const LANGS = ['kk', 'ru', 'en'];
const PAGES = ['index', 'about', 'activities', 'projects', 'contact', 'privacy'];

const failures = [];
let passed = 0;

function check(id, file, ok, message) {
  if (ok) passed++;
  else failures.push(`${id} ${file}: ${message}`);
}

if (!fs.existsSync(dist)) {
  console.error('dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

const titles = {};

for (const lang of LANGS) {
  for (const page of PAGES) {
    const rel = `${lang}/${page}.html`;
    const file = path.join(dist, rel);
    if (!fs.existsSync(file)) {
      failures.push(`C0 ${rel}: page is missing`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');

    check('C1', rel, html.includes(`<html lang="${lang}">`), `lang is not "${lang}"`);
    check('C2', rel, /<meta charset="utf-8">/i.test(html) && /name="viewport"/.test(html), 'charset or viewport missing');

    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    check('C3', rel, title.trim() && desc.trim(), 'empty title or description');
    titles[page] = titles[page] || {};
    titles[page][lang] = title;

    check('C4', rel, (html.match(/<h1[\s>]/g) || []).length === 1, 'must have exactly one h1');

    for (const other of LANGS) {
      check('C5', rel, html.includes(`href="../${other}/${page}.html" hreflang="${other}"`), `no switcher link to ${other}/${page}.html`);
    }
    check('C6', rel, new RegExp(`data-lang-link="${lang}" aria-current="true"`).test(html), 'current language not marked');

    for (const m of html.matchAll(/(?:href|src)="([^"#:?]+)"/g)) {
      check('C7', rel, fs.existsSync(path.join(dist, lang, m[1])), `broken local link ${m[1]}`);
    }

    // srcset files too (review R-09)
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const part of m[1].split(',')) {
        const f = part.trim().split(/\s+/)[0];
        check('C7', rel, fs.existsSync(path.join(dist, lang, f)), `broken srcset ${f}`);
      }
    }

    check('C8', rel, !/\{\{/.test(html), 'unresolved placeholder');

    for (const m of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
      check('C9', rel, m[0].includes('rel="noopener noreferrer"'), 'target=_blank without rel');
    }
  }
}

for (const page of PAGES) {
  const t = titles[page] || {};
  check('C10', page, new Set(Object.values(t)).size === LANGS.length, 'the same title in two languages');
}

const entry = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// The entry page gets the same basic checks as the other pages (review R-09).
check('C2', 'index.html', /<meta charset="utf-8">/i.test(entry) && /name="viewport"/.test(entry), 'charset or viewport missing');
check('C4', 'index.html', (entry.match(/<h1[\s>]/g) || []).length === 1, 'must have exactly one h1');
for (const m of entry.matchAll(/(?:href|src)="([^"#:?]+)"/g)) {
  check('C7', 'index.html', fs.existsSync(path.join(dist, m[1])), `broken local link ${m[1]}`);
}
for (const lang of LANGS) {
  check('C7', 'index.html', entry.includes(`href="${lang}/index.html"`), `entry page has no link to ${lang}`);
}

console.log(`${passed} checks passed, ${failures.length} failed.`);
if (failures.length) {
  console.log(failures.join('\n'));
  process.exit(1);
}
