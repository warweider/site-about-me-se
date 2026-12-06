// Tests of the build script (scripts/build.mjs). Broken content is tried in
// a temporary copy of the project, so the real files are never changed.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root } from './helpers/fake-dom.mjs';

function copyProject() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-test-'));
  for (const sub of ['content', 'src', 'scripts']) {
    fs.cpSync(path.join(root, sub), path.join(dir, sub), { recursive: true });
  }
  return dir;
}

function build(dir) {
  return spawnSync(process.execPath, [path.join(dir, 'scripts/build.mjs')], { encoding: 'utf8' });
}

function editJson(dir, file, change) {
  const full = path.join(dir, 'content', file);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  change(data);
  fs.writeFileSync(full, JSON.stringify(data));
}

test('T-01 build creates the entry page and 6 pages in each of kk, ru, en (FR-02)', () => {
  const dir = copyProject();
  const result = build(dir);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Built 19 HTML pages/);
  for (const lang of ['kk', 'ru', 'en']) {
    assert.equal(fs.readdirSync(path.join(dir, 'dist', lang)).filter((f) => f.endsWith('.html')).length, 6);
  }
  fs.rmSync(dir, { recursive: true, force: true });
});

test('T-02 build stops with a clear error if a text is missing in one language (NFR-07)', () => {
  const dir = copyProject();
  editJson(dir, 'kk.json', (d) => { delete d.contact.errors.emailInvalid; });
  const result = build(dir);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /content\/kk\.json differs from en\.json/);
  assert.match(result.stderr, /contact\.errors\.emailInvalid/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('T-03 text with HTML from content files is escaped, not run (NFR-05)', () => {
  const dir = copyProject();
  editJson(dir, 'en.json', (d) => { d.about.plans = '<script>alert(1)</script> & "quotes"'; });
  const result = build(dir);
  assert.equal(result.status, 0, result.stderr);
  const html = fs.readFileSync(path.join(dir, 'dist/en/about.html'), 'utf8');
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;quotes&quot;'));
  fs.rmSync(dir, { recursive: true, force: true });
});

test('T-27 placeholders inside content text stay plain text, also in lists (NFR-05, review R-03)', () => {
  const dir = copyProject();
  editJson(dir, 'en.json', (d) => { d.about.subjects[0].text = 'raw {{{icons.mail}}} and {{shared.email}}'; });
  const result = build(dir);
  assert.equal(result.status, 0, result.stderr);
  const html = fs.readFileSync(path.join(dir, 'dist/en/about.html'), 'utf8');
  assert.ok(!html.includes('raw <svg'), 'raw placeholder was filled in');
  assert.ok(html.includes('raw &#123;&#123;&#123;icons.mail&#125;&#125;&#125;'), 'braces shown as text');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('T-28 build stops if a text is empty in one language (NFR-07, review R-04)', () => {
  const dir = copyProject();
  editJson(dir, 'ru.json', (d) => { d.contact.formNote = '  '; });
  const result = build(dir);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /content\/ru\.json has empty texts: contact\.formNote/);
  fs.rmSync(dir, { recursive: true, force: true });
});
