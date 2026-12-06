// Build script: fills HTML templates with texts from content/*.json
// and writes a static site to dist/. Node 18+, no dependencies.
//
// Template syntax (kept small on purpose):
//   {{path.to.value}}      inserts the value, HTML-escaped
//   {{{path}}}             inserts the value as is (only for values made by this script)
//   {{#each path}}...{{/each}}   repeats the block for every item of an array;
//                          inside it {{.field}} is a field of the item and {{.}} the item itself

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const LANGS = ['kk', 'ru', 'en'];
const SHORT = { kk: 'KK', ru: 'RU', en: 'EN' };
const PAGES = ['index', 'about', 'activities', 'projects', 'contact', 'privacy'];
const NAV = ['about', 'activities', 'projects', 'contact'];

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}

function readTemplate(name) {
  return fs.readFileSync(path.join(root, 'src/templates', name + '.html'), 'utf8');
}

// Icons are SVG files in src/icons, inlined into the pages so no extra
// request is needed. They are decorative, so screen readers skip them.
function readIcons() {
  const dir = path.join(root, 'src/icons');
  const icons = {};
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.svg'))) {
    const key = file.replace('.svg', '').replace(/-(\w)/g, (m, c) => c.toUpperCase());
    icons[key] = fs.readFileSync(path.join(dir, file), 'utf8')
      .replace(/\s+/g, ' ')
      .replace(/class="[^"]*"/, 'class="icon" aria-hidden="true" focusable="false"')
      .trim();
  }
  return icons;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    // Braces too, so text from content can never become a {{placeholder}}
    // in a later pass (review R-03).
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

function lookup(data, keyPath, where) {
  let value = data;
  for (const part of keyPath.split('.')) {
    if (value === null || typeof value !== 'object' || !(part in value)) {
      throw new Error(`Missing value "${keyPath}" in ${where}`);
    }
    value = value[part];
  }
  return value;
}

function render(template, data, where) {
  // 1. loops
  let out = template.replace(/\{\{#each ([\w.]+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, keyPath, block) => {
    const list = lookup(data, keyPath, where);
    if (!Array.isArray(list)) throw new Error(`"${keyPath}" is not a list in ${where}`);
    return list.map((item) =>
      block
        .replace(/\{\{\{\.([\w]*)\}\}\}/g, (m, field) => (field ? lookup(item, field, where) : item))
        .replace(/\{\{\.([\w]*)\}\}/g, (m, field) => escapeHtml(field ? lookup(item, field, where) : item))
    ).join('');
  });
  // 2. raw values, then escaped values
  out = out.replace(/\{\{\{([\w.]+)\}\}\}/g, (_, keyPath) => lookup(data, keyPath, where));
  out = out.replace(/\{\{([\w.]+)\}\}/g, (_, keyPath) => escapeHtml(lookup(data, keyPath, where)));
  const left = out.match(/\{\{[^}]*\}\}/);
  if (left) throw new Error(`Unresolved placeholder ${left[0]} in ${where}`);
  return out;
}

// Every language file must have exactly the same keys (and list lengths).
function shape(value, prefix = '') {
  if (Array.isArray(value)) {
    return [`${prefix}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${prefix}[${i}]`))];
  }
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().flatMap((k) => shape(value[k], prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

// Paths of strings that are empty or only spaces (review R-04).
function emptyKeys(value, prefix = '') {
  if (typeof value === 'string') return value.trim() ? [] : [prefix];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => emptyKeys(v, prefix ? `${prefix}.${k}` : k));
  }
  return [];
}

function checkSameKeys(texts) {
  const base = new Set(shape(texts.en));
  for (const lang of LANGS) {
    const keys = new Set(shape(texts[lang]));
    const missing = [...base].filter((k) => !keys.has(k));
    const extra = [...keys].filter((k) => !base.has(k));
    if (missing.length || extra.length) {
      throw new Error(`content/${lang}.json differs from en.json.\n  missing: ${missing.join(', ') || '-'}\n  extra: ${extra.join(', ') || '-'}`);
    }
    const empty = emptyKeys(texts[lang]);
    if (empty.length) throw new Error(`content/${lang}.json has empty texts: ${empty.join(', ')}`);
  }
}

function pageFile(page) {
  return page + '.html';
}

function build() {
  const shared = readJson('content/shared.json');
  const texts = Object.fromEntries(LANGS.map((l) => [l, readJson(`content/${l}.json`)]));
  checkSameKeys(texts);

  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });

  const layout = readTemplate('layout');
  const icons = readIcons();
  let count = 0;

  for (const lang of LANGS) {
    const t = texts[lang];
    fs.mkdirSync(path.join(dist, lang), { recursive: true });

    for (const page of PAGES) {
      const where = `${lang}/${pageFile(page)}`;
      const data = {
        lang,
        t,
        shared,
        icons,
        name: shared.name[lang],
        page: t.pages[page],
        navItems: NAV.map((p) => ({
          href: pageFile(p),
          label: t.nav[p],
          current: p === page ? ' aria-current="page"' : '',
        })),
        languages: LANGS.map((l) => ({
          code: l,
          short: SHORT[l],
          name: texts[l].langName,
          href: `../${l}/${pageFile(page)}`,
          current: l === lang ? ' aria-current="true"' : '',
        })),
        // hreflang links: every language version including this one, plus
        // x-default pointing to the language entry page. Absolute URLs, as
        // search engines expect (review R-07).
        alternates: [
          ...LANGS.map((l) => ({ code: l, href: `${shared.siteUrl}${l}/${pageFile(page)}` })),
          { code: 'x-default', href: shared.siteUrl },
        ],
        projectItems: t.projects.items.map((item) => ({ ...item, url: lookup(shared.projects, item.id, where) })),
        scripts: page === 'contact' ? '  <script src="../js/form.js"></script>' : '',
      };
      const content = render(readTemplate(page), data, where);
      const html = render(layout, { ...data, content }, where);
      fs.writeFileSync(path.join(dist, lang, pageFile(page)), html);
      count++;
    }
  }

  const entry = render(readTemplate('entry'), {
    shared,
    entryDescription: LANGS.map((l) => texts[l].pages.index.description).join(' / '),
    alternates: [
      ...LANGS.map((l) => ({ code: l, href: `${shared.siteUrl}${l}/index.html` })),
      { code: 'x-default', href: shared.siteUrl },
    ],
    languages: LANGS.map((l) => ({
      code: l,
      name: texts[l].langName,
      choose: texts[l].entry.choose,
      href: `${l}/index.html`,
    })),
  }, 'index.html');
  fs.writeFileSync(path.join(dist, 'index.html'), entry);
  count++;

  for (const dir of ['css', 'js', 'assets']) {
    fs.cpSync(path.join(root, 'src', dir), path.join(dist, dir), { recursive: true });
  }

  console.log(`Built ${count} HTML pages into dist/`);
}

try {
  build();
} catch (error) {
  console.error('Build failed: ' + error.message);
  process.exit(1);
}
