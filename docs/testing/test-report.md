# Test report (T6)

Version 0.1, 2026-12-03. Requirements: [../requirements.md](../requirements.md).

## 1. How to run

```
npm test
```

This builds the site, runs the 30 automated tests in `tests/` with the
built-in Node test runner (`node:test`, Node 18+, no npm packages) and then
runs the 485 page checks of `scripts/check.mjs`.

Result on 2026-12-06 for release v1.0: **30 tests passed,
0 failed; 485 checks passed, 0 failed.** (543 before: 72 checks of relative
hreflang links were replaced by test T-29 when the links became absolute.)

## 2. Automated tests

| ID | File | What is tested | Requirements |
|----|------|----------------|--------------|
| T-01 | build.test.mjs | Build creates the entry page and 6 pages in kk, ru, en | FR-02 |
| T-02 | build.test.mjs | Build stops with a clear error if a text is missing in one language | NFR-07 |
| T-03 | build.test.mjs | HTML in content files is escaped, not run | NFR-05 |
| T-04 | pages.test.mjs | `lang` of each page matches its folder; exactly one h1 | AC-02, NFR-09, NFR-03 |
| T-05 | pages.test.mjs | Switcher opens the same page in the other languages | AC-01, FR-03 |
| T-06 | pages.test.mjs | Education: KBTU, Information Systems, 3rd year, Lyceum No. 134, plans | AC-03, FR-04, FR-08 |
| T-07 | pages.test.mjs | Each subject has a name and a one-line description | AC-04, FR-05 |
| T-08 | pages.test.mjs | Project links are HTTPS GitHub pages, new tab with `rel="noopener noreferrer"`, no empty links | AC-05, AC-06, FR-07 |
| T-09 | pages.test.mjs | Contact page shows public email, GitHub, LinkedIn | FR-09 |
| T-10 | pages.test.mjs | Privacy statement in every language, mentions localStorage, linked in footer | AC-10, FR-12 |
| T-11 | pages.test.mjs | No phone number, IIN, street address or tel: link in pages (text and attributes) or content files | NFR-04 |
| T-12 | pages.test.mjs | No external scripts, inline event handlers or trackers | NFR-05 |
| T-13 | pages.test.mjs | Home page with CSS, JS and the largest photo under 1 MB | NFR-06 |
| T-14 | pages.test.mjs | Menu on every page links to all sections; menu button present | FR-14, NFR-02 |
| T-15 | pages.test.mjs | Activities: football, volunteering, school events | FR-06 |
| T-16 | scripts.test.mjs | Empty email: error in the current language (kk, ru, en), focus, nothing sent | AC-07, FR-10 |
| T-17 | scripts.test.mjs | Invalid email, short name, short message rejected | AC-07, FR-10 |
| T-18 | scripts.test.mjs | Valid input opens a mailto draft to the public address | AC-08, FR-11 |
| T-19 | scripts.test.mjs | HTML in input never inserted as HTML; no extra mail headers | NFR-05 |
| T-20 | scripts.test.mjs | Chosen theme saved and applied after reload | AC-11, FR-13 |
| T-21 | scripts.test.mjs | Theme toggle works when localStorage is blocked | FR-13, AC-10 |
| T-22 | scripts.test.mjs | Chosen language remembered; entry page opens it | FR-03 |
| T-23 | scripts.test.mjs | Unknown saved language ignored | FR-03, NFR-05 |
| T-24 | scripts.test.mjs | Menu opens and closes; Esc closes and returns focus | FR-14, AC-09 |
| T-25 | pages.test.mjs | Every page has a Content-Security-Policy without unsafe-inline | NFR-05 |
| T-27 | build.test.mjs | Placeholders inside content text stay plain text, also in lists (review R-03) | NFR-05 |
| T-28 | build.test.mjs | Build stops if a text is empty in one language (review R-04) | NFR-07 |
| T-29 | pages.test.mjs | hreflang links are absolute URLs for kk, ru, en and x-default (review R-07) | NFR-09 |
| T-30 | pages.test.mjs | Page transitions and entrance animations exist and are turned off for `prefers-reduced-motion` | NFR-03 |
| T-26 | pages.test.mjs | Home photo: local file, alt text in kk, ru, en, width and height set, phone and desktop sizes | NFR-03, NFR-06 |

The scripts in `src/js` are run in a Node `vm` sandbox with a small fake DOM
(`tests/helpers/fake-dom.mjs`). The form tests read the error messages from
the built contact pages, so they test the real translated texts.

### Do the tests catch bugs?

Each change below was made on purpose, the tests were run, and the file was
restored with `git checkout`:

| Change to the code | Tests that failed |
|--------------------|-------------------|
| form.js: `box.textContent` replaced by `box.innerHTML` | T-16, T-17, T-19 |
| theme.js: `save(next)` removed | T-20 |
| lang.js: any saved value accepted as a language | T-23 |

Bugs found by the tests themselves: none in the site. One test (T-14) failed
at first because the test looked for `<nav id="site-nav">`, while the id is
on the wrapper `div`; the test was corrected, not the site.

## 3. Other automated checks

| Check | Tool | Result | Requirements |
|-------|------|--------|--------------|
| Page checks C1-C10 | `npm run check` | 540 passed, 0 failed | NFR-02, NFR-05, NFR-09, FR-03 |
| HTML validation of all 19 pages | W3C Nu HTML Checker (validator.w3.org/nu), 2026-12-03 | 0 errors. First run: 6 warnings "Section lacks heading" (home and privacy, 3 languages); fixed in `83342ee`, then 0 messages | NFR-03, NFR-09 |
| Contrast of every visible text, light and dark theme, 18 pages | Script in the browser (WCAG 2.1 formula) | Lowest ratio 7.46:1 (light), 8.13:1 (dark); required 4.5:1 | NFR-03 |
| Images without alt, inputs without label, links without name, skip link | Same script | 0 / 0 / 0; skip link on every page | NFR-03 |
| Live site files | Browser on https://24b031615.freedev.app | 18 pages, CSS, 4 JS files: HTTP 200; no console errors | NFR-05, NFR-08 |

Notes:

- After the CSP tag was added (`9efb04a`), the W3C checker in "text input"
  mode shows 5 info warnings that `'self'` blocks `style.css` and the scripts.
  This is because a pasted document has no address, so nothing matches
  `'self'`. In a real browser the CSS, scripts and icons load and the console
  is empty (checked on localhost). The live URL cannot be given to the
  checker because InfinityFree shows a bot check to non-browser clients.
- axe-core was not run: it is not installed (no npm dependencies by project
  rule), and loading it from a CDN into the page was not allowed in the AI
  session. Lighthouse was run by the author in Chrome DevTools on
  2026-12-06: Performance 95, Accessibility 100, Best Practices 92; SEO was
  not scored because of the host's redirect (manual test, step M-12).

## 4. Manual checks done by the AI agent (in the browser)

| ID | Check | Result | Requirements |
|----|-------|--------|--------------|
| A-01 | 320, 360 and 1280 px: no horizontal scroll (Day 3 and 2026-12-03 at 360 px) | Pass | NFR-01, AC-09 |
| A-02 | Keyboard only on /en/contact.html at 360 px: Tab to "Skip to content", logo, menu button; Enter opens menu, Esc closes and focus returns; focus outline visible | Pass | NFR-03, FR-14 |
| A-03 | Form with invalid email on /ru/contact.html shows the Russian error | Pass | AC-07 |
| A-04 | Theme toggle, switcher and entry-page redirect after the CSP change | Pass | FR-13, FR-03, NFR-05 |

## 5. Manual test with another person

See [manual-test.md](manual-test.md). Done on 2026-12-06 with a classmate
on an iPhone 16 and a MacBook Air M5: **all steps M-01..M-13 passed**. No
defects were found. One suggestion (more personal information) was not
applied, because the author decides which facts are public.

## 6. Traceability matrix

| Requirement | Covered by |
|-------------|------------|
| FR-01 Home page: name, intro, language selector | T-04, T-05, C3, M-01 |
| FR-02 Pages in kk, ru, en | T-01, C1 |
| FR-03 Language switcher | T-05, T-22, T-23, C5, C6, M-02 |
| FR-04 Education | T-06, M-03 |
| FR-05 Subjects | T-07, M-03 |
| FR-06 Activities | T-15, M-03 |
| FR-07 Projects, safe links | T-08, C9, M-04 |
| FR-08 Future plans | T-06 |
| FR-09 Contacts | T-09, M-05 |
| FR-10 Form validation | T-16, T-17, A-03, M-06 |
| FR-11 mailto draft | T-18, M-07 |
| FR-12 Privacy statement | T-10, M-08 |
| FR-13 Theme | T-20, T-21, M-09 |
| FR-14 Menu | T-14, T-24, A-02, M-10 |
| NFR-01 Responsive 320-1920 px | A-01, M-10 |
| NFR-02 Max 2 clicks | T-14, C7 |
| NFR-03 Accessibility | T-04, T-26, W3C, contrast script, A-02, M-11, M-12 |
| NFR-04 Privacy | T-11, security review S-06 |
| NFR-05 Security | T-03, T-12, T-19, T-23, T-25, C9, security review |
| NFR-06 Performance | T-13, T-26, M-12 |
| NFR-07 Texts separate from templates | T-02 |
| NFR-08 Browsers | Live check (Chromium), M-13 (other browser or phone) |
| NFR-09 Localization metadata | T-04, C1-C3, C10, W3C |

| Acceptance criterion | Tests |
|----------------------|-------|
| AC-01 | T-05, C5, M-02 |
| AC-02 | T-04, C1 |
| AC-03 | T-06 |
| AC-04 | T-07 |
| AC-05 | T-08, M-04 |
| AC-06 | T-08 |
| AC-07 | T-16, T-17, A-03, M-06 |
| AC-08 | T-18, M-07 |
| AC-09 | T-24, A-01, M-10 |
| AC-10 | T-10, T-21 |
| AC-11 | T-20, M-09 |

## 7. Limitations

- The fake DOM only covers what the scripts use; real rendering is covered
  by the browser checks, not by `npm test`.
- Texts in kk and ru are checked for presence, not for language quality;
  that is the author's review (docs/translation-review.md).
- hreflang links are absolute since the review (T-29).
