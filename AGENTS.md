# AGENTS.md

Rules for AI coding agents working in this repository.

## Project

Static personal website of Akshabayev Emil in Kazakh (kk), Russian (ru) and
English (en). Plain HTML, CSS and JavaScript. Hosted on InfinityFree.

## Scope

- In scope: pages about education, subjects, hobbies and achievements,
  projects, future plans, contacts, privacy statement; language switcher;
  light/dark theme; client-side validation of the contact form.
- Out of scope: login, database, server-side code, paid services, analytics
  or trackers.

## Rules

- Do not invent facts about the author. Use only docs/content-source.md.
  If a fact is missing, ask; do not fill it in.
- Never add private data: phone, home address, grades, documents, IDs.
- Keep content separate from presentation: texts live in content/*.json,
  not in HTML templates.
- Every visible string must exist in all three languages.
- Make the smallest change that solves one named problem. No rewrites.
- Do not add dependencies or external scripts without the author's approval.
- Never commit secrets or passwords.
- Do not add AI co-author or "generated with" lines to commits.

## Commands

- `npm run build`: builds the site from content/*.json and src/ into dist/
  (Node 18+, no npm install needed).
- `npm run check`: automated checks of dist/ (lang, metadata, one h1,
  language switcher, broken local links, rel on external links).
- `npm test`: builds, runs the 25 tests in tests/ (node:test) and the
  checks; see docs/testing/test-report.md.
- `npm run serve`: local preview of dist/ at http://localhost:8080/
  (development only; opening the files directly does not load CSS in every
  preview tool).
- Upload the contents of `dist/` to the `htdocs` folder on InfinityFree.
