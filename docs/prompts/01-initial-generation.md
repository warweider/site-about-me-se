# Initial generation prompt

Saved on 2026-12-02 (Day 2), before any site code exists. On Day 3 this
exact text is sent to the AI tool to generate the first version. The first
usable output is committed unchanged, and later fixes go in separate commits
(T4).

- Tool: Claude Code (desktop app)
- Model: Claude Opus 5.5
- Context given: the repository with AGENTS.md and the docs listed below

## Prompt (exact text)

```text
Build the first version of my personal website in this repository.

Read first, and follow strictly:
- AGENTS.md (rules)
- docs/content-source.md (the ONLY source of facts about me)
- docs/requirements.md (FR, NFR, acceptance criteria)
- docs/design/sitemap.md, docs/design/architecture.md,
  docs/design/design-direction.md, docs/design/wireframes/*.svg

What to build:
1. content/en.json, content/ru.json, content/kk.json with every visible
   string: navigation, page texts, buttons, form labels, validation
   messages, footer, page titles and meta descriptions. Same keys in all
   three files. Use only facts from content-source.md. Write the Russian and
   English texts; write a first Kazakh draft and mark it clearly for my
   review in a top-level "_review" note. Do not invent facts, dates,
   awards, grades or skills.
2. src/templates/: one layout (header with logo, links, KK/RU/EN switcher,
   theme toggle; footer with Privacy and contact links) and templates for
   6 pages: index, about, activities, projects, contact, privacy.
   Semantic HTML (header, nav, main, section, footer, one h1 per page).
3. src/css/style.css: CSS custom properties, light and dark theme,
   light gray background, very large name on the home page, photo in a
   capsule frame, pill labels, white cards, mobile layout from 320 px,
   menu button below 768 px, visible focus styles, prefers-reduced-motion.
4. src/js/: theme.js (toggle, saved in localStorage, defaults to system
   theme), menu.js (mobile menu with aria-expanded and Esc), lang.js (save
   chosen language; entry page opens saved language), form.js (client-side
   validation of name, email, message with messages from the current
   language, then open a mailto draft; never insert input as HTML).
5. scripts/build.mjs: Node 18, no npm dependencies. Fill templates with each
   JSON file and write dist/index.html (language entry page) and
   dist/{kk,ru,en}/*.html; copy css, js and assets. Set <html lang>, UTF-8,
   title, description, hreflang links, and switcher links to the same page
   in the other languages. Fail with a clear error if a key is missing in
   any language.
6. package.json with a "build" script only. Update AGENTS.md "Commands".

Constraints:
- No frameworks, no npm dependencies, no external scripts or CDN links.
- The photo is not available yet: leave the capsule frame empty with a
  neutral background; no stock or generated image.
- Fonts and icons: do not download anything; use system-ui for now and
  leave a TODO where the self-hosted Poppins and Tabler SVG icons go.
- No phone, address, grades, documents or IDs.
- Keep it simple enough that I can explain every line.

When done, list the files you created, how to run the build, and anything
you were unsure about.
```

## First usable output

- Generated on 2026-12-02 in the same Claude Code session, right after the
  author wrote "давай переходить к T4". The prompt above was followed as the
  task. Commit with the unchanged output: `52fe193`.
- Usable: the build produced all 19 pages on the first run; navigation,
  language switcher, theme toggle, mobile menu and form validation worked
  in the browser; no horizontal scroll at 320, 360 and 1280 px.
- Fixed in later commits:
  - `ca4cef6` form.js created a global variable `fields` (found in the
    browser console).
  - `1f96bae` the Poppins font from the Day 2 design has no Cyrillic, so
    the design switched to system fonts.
  - `b44e254` added a local preview server, because opening the files
    directly did not load CSS in the preview tool.
