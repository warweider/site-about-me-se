# site-about-me-se

Personal website of Akshabayev Emil (KBTU, Information Systems).
Assignment: Software Engineering, TSIS #01 "Vibe-Coded Personal Website".

## Goal

A static personal website in Kazakh, Russian and English that works on desktop
and mobile and is hosted on InfinityFree over HTTPS.

## Iterations

| Iteration | Dates | Scope |
|-----------|-------|-------|
| 1 | 1-3 Dec 2026 | Requirements, privacy, design, first prototype |
| 2 | 4-6 Dec 2026 | Full translations, testing, review, launch |

## Live site

https://24b031615.freedev.app/ (InfinityFree, HTTPS). Release tag: `v1.0`.

## Structure

```
content/        texts per language (kk.json, ru.json, en.json, shared.json)
src/            HTML templates, CSS, JS, icons, photo
scripts/        build, page checks, local preview server, report builder
tests/          automated tests (node:test)
docs/           requirements, privacy, design and diagrams, tests,
                review, AI log and evidence, launch
submission/     files handed in (report, AI evidence, demo, slides)
```

## Commands

Node 18 or newer; no `npm install` is needed (no dependencies).

```
npm run build    # build dist/ from content/ and src/
npm test         # build, 30 tests, page checks
npm run serve    # preview dist/ at http://localhost:8080/
```

Deploy: upload the contents of `dist/` to `htdocs` on InfinityFree.
Rules for AI agents: [AGENTS.md](AGENTS.md).
Vibe coding tool: Claude Code (desktop app), model Claude Opus 5.5.

## AI use

The site is built with help from Claude Code (model: Claude Opus 5.5).
Every important exchange is recorded in [docs/ai-log](docs/ai-log/README.md).
All facts on the site come from the author. The author reviews all generated
code and all translations.

## Privacy

The site does not publish a phone number, home address, grades, documents or
private IDs. Contact is through a public email, GitHub and LinkedIn.

## License and third-party material

- Texts, photo and code: © 2026 Akshabayev Emil. All rights reserved.
- Icons: Tabler Icons v3.19.0, MIT License ([src/icons/LICENSE](src/icons/LICENSE)).
- Fonts: the visitor's system fonts; no font files are distributed.
- Diagrams: Mermaid sources in [docs/design/diagrams](docs/design/diagrams).
