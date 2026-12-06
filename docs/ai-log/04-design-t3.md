# AI exchange 4: Design (T3)

- Date: 2026-12-02
- Tool / model: Claude Code, Claude Opus 5.5
- Stage: design

## Prompt (exact, author's words)

```
давай переходить дальше к Т3
```

## Response summary

AI produced, in separate commits:
- docs/design/sitemap.md: 6 pages per language + entry page, URL pattern,
  navigation rules.
- docs/design/wireframes/desktop.svg and mobile.svg (editable SVG).
- docs/design/diagrams.md with Mermaid sources: two sequence diagrams
  (language switching, contact form) and a component diagram.
- docs/design/architecture.md: layers, navigation, language switching,
  storage, 4 design decisions with trade-offs, license table.
- docs/prompts/01-initial-generation.md: exact prompt for Day 3.

## Verification done by AI

- Opened both SVG wireframes in a browser: found that repeated spaces in
  the desktop navigation labels collapsed into one; fixed by placing each
  label separately.
- Opened docs/design/diagrams.md on GitHub: all three Mermaid diagrams
  render.

## Author evaluation

Accepted: the author approved the sitemap and moved on to T4 ("давай
переходить к T4"). Changed later at the author's request: the logo text
("EA" instead of "Emil A.") and the photo frame (horizontal instead of a
capsule).
