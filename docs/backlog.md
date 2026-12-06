# Product backlog

Priorities use MoSCoW (Must, Should, Could, Won't). IDs link to
[requirements.md](requirements.md).

## Iteration 1 (1-3 Dec 2026): requirements, design, prototype

| # | Item | Links | Priority | Status |
|---|------|-------|----------|--------|
| 1 | Requirements, user stories, acceptance criteria | T1 | Must | Done (draft) |
| 2 | Content inventory, privacy classification, risk assessment | T2, NFR-04 | Must | Done (draft) |
| 3 | Sitemap, desktop and mobile wireframes | T3 | Must | Done (draft) |
| 4 | Diagrams (sequence, component) in Mermaid | T3 | Must | Done (draft) |
| 5 | Save initial generation prompt and first output | T4 | Must | Done (52fe193) |
| 6 | Page template, navigation, all 6 pages (Home, About, Activities, Projects, Contact, Privacy) | FR-01, FR-04..FR-09, FR-14 | Must | Done (prototype) |
| 7 | Build script: content/*.json to /kk/, /ru/, /en/ | FR-02, NFR-07 | Must | Done |
| 8 | Language switcher keeping the current page | FR-03 | Must | Done |
| 9 | Upload prototype to InfinityFree, check HTTPS | NFR-05 | Must | Done (https://24b031615.freedev.app/, 2026-12-03) |

## Iteration 2 (4-6 Dec 2026): translation, quality, launch

| # | Item | Links | Priority | Status |
|---|------|-------|----------|--------|
| 10 | Full kk and ru content, metadata, validation messages | FR-02, NFR-09 | Must | Done, approved by author 2026-12-03 |
| 11 | Contact form: client validation and mailto draft | FR-10, FR-11 | Should | Done (tests T-16..T-19) |
| 12 | Privacy statement in 3 languages | FR-12 | Must | Done (T-10) |
| 13 | Responsive layout and accessibility pass | NFR-01, NFR-03 | Must | Done (W3C, contrast, keyboard; docs/testing) |
| 14 | Light/dark theme | FR-13 | Could | Done (T-20, T-21) |
| 15 | At least 12 tests, traceability table, manual test with another person | T6 | Must | In progress: 26 tests, report, security review done; manual test with another person to do |
| 16 | Agentic code review and fixes | T7 | Must | Done (docs/review/agentic-review.md) |
| 17 | Final deploy, tag v1.0, reflection, submission files | T8 | Must | To do |

## Won't (this release)

- Login, database, server-side mail, blog, analytics.

## Change notes per checkpoint

| Checkpoint | Date | Feedback | What changed |
|------------|------|----------|--------------|
| #1 Requirements | TBD | TBD | TBD |
| #2 Design | TBD | TBD | TBD |
| #3 Prototype | TBD | TBD | TBD |
| #4 Quality | TBD | TBD | TBD |
| #5 Launch | TBD | TBD | TBD |
