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

## Planned structure

```
content/        texts per language (kk.json, ru.json, en.json)
src/            HTML templates, CSS, JS
scripts/        small build script that assembles /kk/, /ru/, /en/
docs/           requirements, design, tests, AI log
```

## AI use

The site is built with help from Claude Code (model: Claude Opus 5.5).
Every important exchange is recorded in [docs/ai-log](docs/ai-log/README.md).
All facts on the site come from the author. The author reviews all generated
code and all translations.

## Privacy

The site does not publish a phone number, home address, grades, documents or
private IDs. Contact is through a public email, GitHub and LinkedIn.
