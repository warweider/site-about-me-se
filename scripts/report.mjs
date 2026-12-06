// Builds the submission documents as HTML from the Markdown files in docs/:
//   submission/01_Report.html and submission/03_AI_Evidence.html
// They are then printed to PDF with Chrome (see docs/launch/launch-evidence.md).
// Node 18+, no dependencies. The Markdown support is small on purpose:
// headings, paragraphs, lists, tables, code blocks, bold, code and links.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'submission');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (m, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${esc(codes[i])}</code>`);
}

function markdown(md, shift = 0) {
  const lines = md.replace(/\r/g, '').split('\n');
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      const body = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]); i++) body.push(lines[i]);
      html.push(`<pre><code>${esc(body.join('\n'))}</code></pre>`);
      i++;
    } else if (/^#{1,6} /.test(line)) {
      const level = Math.min(6, line.match(/^#+/)[0].length + shift);
      html.push(`<h${level}>${inline(line.replace(/^#+ /, ''))}</h${level}>`);
      i++;
    } else if (/^\|/.test(line)) {
      const rows = [];
      for (; i < lines.length && /^\|/.test(lines[i]); i++) rows.push(lines[i]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => inline(c.trim()));
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      html.push(`<table><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    } else if (/^\s*([-*]|\d+\.) /.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items = [];
      for (; i < lines.length && (/^\s*([-*]|\d+\.) /.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length)); i++) {
        if (/^\s*([-*]|\d+\.) /.test(lines[i])) items.push({ depth: lines[i].match(/^\s*/)[0].length, text: lines[i].replace(/^\s*([-*]|\d+\.) /, '') });
        else items[items.length - 1].text += ' ' + lines[i].trim();
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>${items.map((it) => `<li${it.depth ? ' class="sub"' : ''}>${inline(it.text)}</li>`).join('')}</${tag}>`);
    } else if (/^> /.test(line)) {
      const body = [];
      for (; i < lines.length && /^> /.test(lines[i]); i++) body.push(lines[i].slice(2));
      html.push(`<blockquote>${inline(body.join(' '))}</blockquote>`);
    } else if (line.trim() === '') {
      i++;
    } else {
      const body = [];
      for (; i < lines.length && lines[i].trim() && !/^(#|```|\||\s*([-*]|\d+\.) |> )/.test(lines[i]); i++) body.push(lines[i]);
      html.push(`<p>${inline(body.join(' '))}</p>`);
    }
  }
  return html.join('\n');
}

const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

function page(title, subtitle, sections) {
  const toc = sections.filter((s) => s.title).map((s, n) => `<li>${n + 1}. ${esc(s.title)}</li>`).join('');
  const body = sections.map((s, n) => (s.title ? `<section class="part"><h1>${n + 1}. ${esc(s.title)}</h1>${s.html}</section>` : s.html)).join('\n');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
@page { size: A4; margin: 16mm 14mm; }
body { font: 10.5pt/1.45 -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #111; }
h1 { font-size: 18pt; margin: 0 0 8pt; } h2 { font-size: 13.5pt; margin: 14pt 0 6pt; } h3 { font-size: 11.5pt; margin: 12pt 0 4pt; } h4,h5,h6 { font-size: 10.5pt; }
.part { break-before: page; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; }
.cover h1 { font-size: 30pt; } .cover p { font-size: 12pt; margin: 2pt 0; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 8.5pt; break-inside: auto; }
th, td { border: 1px solid #bbb; padding: 3pt 4pt; vertical-align: top; text-align: left; }
th { background: #eee; } tr { break-inside: avoid; }
pre { background: #f4f4f4; padding: 6pt; font-size: 8pt; white-space: pre-wrap; word-break: break-word; border-radius: 4pt; }
code { font: 8.5pt Menlo, Consolas, monospace; } blockquote { color: #555; margin: 2pt 0 2pt 10pt; font-size: 9pt; }
li.sub { margin-left: 14pt; list-style: circle; } a { color: #1a56db; word-break: break-all; }
img.wire { width: 100%; border: 1px solid #ddd; margin: 6pt 0; } .toc li { list-style: none; }
</style></head><body>
<div class="cover"><h1>${esc(title)}</h1>${subtitle}<h2>Contents</h2><ol class="toc">${toc}</ol></div>
${body}
</body></html>`;
}

const md = (f, shift = 1) => markdown(read(f), shift);
const svg = (f, alt) => `<img class="wire" alt="${alt}" src="data:image/svg+xml;base64,${Buffer.from(read(f)).toString('base64')}">`;
const mermaid = (dir) => fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.mmd'))
  .map((f) => `<h3>${f}</h3><pre><code>${esc(read(path.join(dir, f)))}</code></pre>`).join('');

const subtitle = `<p>TSIS #01 — Vibe-Coded Personal Website, Software Engineering, KBTU</p>
<p>Author: Akshabayev Emil</p><p>Public site: https://24b031615.freedev.app/</p>
<p>Repository: https://github.com/warweider/site-about-me-se (release tag v1.0)</p>
<p>Vibe coding tool: Claude Code (desktop app), model Claude Opus 5.5</p><p>Date: 2026-12-06</p>`;

fs.mkdirSync(out, { recursive: true });

fs.writeFileSync(path.join(out, '01_Report.html'), page('Personal Website — Report', subtitle, [
  { title: 'Overview', html: md('README.md') },
  { title: 'Requirements, stories and acceptance criteria (T1)', html: md('docs/requirements.md') },
  { title: 'Backlog and iterations (T1)', html: md('docs/backlog.md') },
  { title: 'Content inventory (T2)', html: md('docs/content-inventory.md') },
  { title: 'Privacy classification (T2)', html: md('docs/privacy-classification.md') },
  { title: 'Privacy and ethical risk assessment (T2)', html: md('docs/risk-assessment.md') },
  { title: 'Sitemap and wireframes (T3)', html: md('docs/design/sitemap.md') + md('docs/design/design-direction.md') + svg('docs/design/wireframes/desktop.svg', 'Desktop wireframe') + svg('docs/design/wireframes/mobile.svg', 'Mobile wireframe') },
  { title: 'Architecture and design decisions (T3)', html: md('docs/design/architecture.md') },
  { title: 'Diagrams, Mermaid source (T3)', html: md('docs/design/diagrams.md') + mermaid('docs/design/diagrams') },
  { title: 'Initial prompt and first output (T4)', html: md('docs/prompts/01-initial-generation.md') },
  { title: 'Translation review (T5)', html: md('docs/translation-review.md') },
  { title: 'Test report and traceability (T6)', html: md('docs/testing/test-report.md') },
  { title: 'Manual test with another person (T6)', html: md('docs/testing/manual-test.md') },
  { title: 'Security review (T6)', html: md('docs/testing/security-review.md') },
  { title: 'Agentic code review (T7)', html: md('docs/review/agentic-review.md') },
  { title: 'AI exchange log (T7)', html: ['README.md', ...fs.readdirSync(path.join(root, 'docs/ai-log')).filter((f) => /^\d/.test(f)).sort()].map((f) => md(`docs/ai-log/${f}`, 1)).join('') },
  { title: 'Launch evidence (T8)', html: md('docs/launch/launch-evidence.md') },
  { title: 'Reflection (T8)', html: md('docs/launch/reflection.md') },
]));

fs.writeFileSync(path.join(out, '03_AI_Evidence.html'), page('AI Evidence', subtitle, [
  { title: 'Exact prompts, complete responses and evaluation', html: md('docs/ai-evidence/exchanges.md') },
  { title: 'AI log with verification notes', html: ['README.md', ...fs.readdirSync(path.join(root, 'docs/ai-log')).filter((f) => /^\d/.test(f)).sort()].map((f) => md(`docs/ai-log/${f}`, 1)).join('') },
]));

console.log('Wrote submission/01_Report.html and submission/03_AI_Evidence.html');
