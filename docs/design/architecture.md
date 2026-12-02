# Architecture and design decisions

Version 0.1, 2026-12-02. Diagrams: [diagrams.md](diagrams.md).
Sitemap: [sitemap.md](sitemap.md). Wireframes: [wireframes/](wireframes/README.md).

## 1. Architecture overview

The site is a set of static HTML files. There is no server code, no database
and no login. A small build script runs on the author's computer and
produces the files that are uploaded to InfinityFree.

```
content/{kk,ru,en}.json  ─┐
src/templates/*.html     ─┼─> scripts/build.mjs ─> dist/  ─> InfinityFree (HTTPS)
src/css, src/js, assets  ─┘                    (copied)
```

| Layer | What it contains | Why |
|-------|------------------|-----|
| Content | `content/kk.json`, `ru.json`, `en.json`: every visible string, page titles, meta descriptions, validation messages | Content separate from presentation (NFR-07); translations in one place |
| Templates | `src/templates/`: one layout (header, footer) and one template per page with `{{key}}` placeholders | One layout for 18 pages; no copy-paste |
| Styles | `src/css/style.css`: CSS custom properties (colors, spacing), light and dark theme, responsive rules | One file the author can explain |
| Behaviour | `src/js/theme.js`, `menu.js`, `lang.js`, `form.js` | Small scripts with one job each; site still readable without JS |
| Build | `scripts/build.mjs`, Node 18, no npm dependencies | Fills templates with each language's JSON and writes `dist/` |
| Output | `dist/index.html`, `dist/{kk,ru,en}/*.html`, `dist/css`, `dist/js`, `dist/assets` | Uploaded as is through the InfinityFree file manager |

## 2. Navigation

- Header on every page: logo (Home), About, Activities, Projects, Contact,
  language switcher, theme toggle. The link of the current page is marked
  with `aria-current="page"`.
- Footer on every page: Privacy and contact links.
- On screens narrower than 768 px the links collapse into a menu button
  (`menu.js`). The button uses `aria-expanded`; Esc closes the menu. Without
  JS the links are shown as a normal list, so navigation never breaks.

## 3. Language switching

- Each language has its own folder: `/kk/`, `/ru/`, `/en/`. Each page has
  `<html lang="..">`, `<meta charset="utf-8">` and its own `<title>` and
  description from the JSON file (NFR-09).
- The build script writes the switcher links for every page, so the switcher
  always opens **the same page** in another language, for example
  `/ru/projects.html` to `/kk/projects.html` (FR-03, AC-01). These are plain
  links and work without JS.
- `lang.js` saves the chosen language in `localStorage` when a switcher link
  is clicked. The entry page `/index.html` reads it and opens that language;
  if nothing is saved it shows three buttons.
- Every page has `<link rel="alternate" hreflang="..">` to the other two
  languages.

## 4. Storage

| What | Where | Why |
|------|-------|-----|
| Site content | JSON files in the repo, built into HTML | Static; versioned in git |
| Chosen language | Visitor's browser, `localStorage` key `lang` | Remember the choice for the entry page |
| Chosen theme | Visitor's browser, `localStorage` key `theme` | FR-13, AC-11 |
| Contact messages | Not stored | The form opens the visitor's email app (mailto) |
| Backups | GitHub repository | Source backup (T6 security review) |

`localStorage` holds no personal data. If it is unavailable (private mode),
the site uses the system theme and shows the language buttons; it does not
fail. This is stated in the privacy statement (AC-10).

## 5. Design decisions and trade-offs

### DD-01. Separate static pages per language instead of JS translation on one page

- Chosen: build 6 HTML pages per language from JSON.
- Alternative: one set of pages that swaps texts with JavaScript.
- Pros: correct `lang`, title and description per page; works without JS;
  every language has its own URL that can be shared; easier to test.
- Cons: 18 generated files; a build step is needed after every text change.
- Why: the assignment checks `lang`, metadata and the switcher on every
  page, and static pages satisfy all of them without JS.

### DD-02. Contact form opens a mailto draft instead of sending through a server

- Chosen: client-side validation, then `mailto:` to the public email.
- Alternatives: PHP `mail()` on InfinityFree; a third-party form service
  (for example Formspree).
- Pros: no server code to secure; no visitor data stored anywhere; no third
  party receives messages; works on free hosting, which often blocks mail.
- Cons: the visitor needs an email app or webmail set as default; no
  confirmation that the message was sent. Mitigation: the email address and
  LinkedIn are also shown as plain links.
- Why: fewer risks for privacy and security (NFR-04, NFR-05).
- Checked on 2026-12-02: InfinityFree forum staff say PHP `mail()` is not
  supported or heavily filtered on free hosting, and suggest PHPMailer with
  an external SMTP account (for example a Gmail app password). That would
  put an email password on the server, which we avoid. Sources:
  https://forum.infinityfree.com/t/is-mailing-function-blocked-on-free-version/118354 ,
  https://forum.infinityfree.com/t/how-is-the-correct-way-to-use-php-mail-on-this-hosting-platform/36674 .
  These are forum posts, not official documentation.

### DD-03. System fonts instead of a web font (changed on 2026-12-02)

- First plan (Day 2): self-host Poppins (OFL) instead of linking Google
  Fonts, so visitors' IP addresses are not sent to Google.
- Problem found on Day 3: the Google Fonts API lists only `latin`,
  `latin-ext` and `devanagari` subsets for Poppins. It has no Cyrillic, so
  Russian and Kazakh text (ә, ғ, қ, ң, ө, ұ, ү, һ, і) would fall back to
  another font and the pages would mix two fonts.
- Chosen: the system font stack (`system-ui`, San Francisco, Segoe UI,
  Roboto). Pros: full Cyrillic and Kazakh support, zero download (NFR-06),
  no third party (NFR-04), nothing to license. Cons: the site looks slightly
  different on macOS, Windows and Android.
- Rejected alternative: self-hosting Inter (has Cyrillic). It adds about
  100 KB and a manual update process for a small visual gain.

### DD-04. Plain HTML, CSS and JS with a tiny build script instead of a framework

- Alternative: React or Vue with Vite.
- Pros: no dependencies to install or update; files upload directly to
  InfinityFree; the author can explain every line in the demo.
- Cons: no components, so the layout must be kept consistent by the
  template; the build script is our own code and must be tested.

## 6. Reused components and licenses

| Component | Used for | Source | License | Status |
|-----------|----------|--------|---------|--------|
| System fonts (system-ui) | All text | Visitor's operating system | Not distributed by the site | Used |
| Tabler Icons v3.19.0 (menu-2, x, moon, sun, arrow-up-right, mail) | UI icons, inlined by the build | tabler.io/icons, files in src/icons/ | MIT | Used (added 2026-12-02 with the author's approval) |
| Tabler brand icons v3.19.0 (brand-github, brand-linkedin) | Contact links | tabler.io/icons, files in src/icons/ | MIT; logos are trademarks of their owners, used only to link to the author's profiles | Used |
| Mermaid | Diagrams in docs only (rendered by GitHub) | mermaid.js.org | MIT | Used in docs, not on the site |

No CSS framework, JS library, template or code from the style reference is
used. The license text of each bundled asset will be stored next to it
(`src/icons/LICENSE`).
