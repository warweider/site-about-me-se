# AI exchange 5: Implementation (T4)

- Date: 2026-12-02
- Tool / model: Claude Code, Claude Opus 5.5
- Stage: implementation and debugging

## Prompt (exact, author's words)

```
давай переходить к T4
```

The AI then followed the saved prompt in
[docs/prompts/01-initial-generation.md](../prompts/01-initial-generation.md).

## Response summary

- Generated content/*.json (en, ru, kk draft), templates, CSS, four JS
  files, scripts/build.mjs and package.json; committed unchanged as 52fe193.
- Built the site (19 pages) and tested it in the built-in browser at 320,
  360 and 1280 px: navigation, KK/RU/EN switcher, theme toggle, mobile menu
  with Esc, form validation messages, no HTML injection in errors.
- A Node check over dist/ found: correct lang on all 18 pages, one h1 per
  page, no broken local links.

## Debugging found by the AI

1. form.js leaked a global variable `fields` (window.fields existed in the
   console). Fixed in ca4cef6.
2. The AI's own Day 2 suggestion to use Poppins was wrong: the Google Fonts
   API shows no Cyrillic subset for Poppins. Corrected to system fonts in
   1f96bae (DD-03).
3. The AI first thought the preview server failed, deleted it, then found it
   had been running on another port, and restored it (b44e254).

## InfinityFree mail check

Forum answers from InfinityFree staff: PHP mail() is not supported or
heavily filtered on free hosting; external SMTP is the workaround. This
confirms DD-02 (mailto form).

## Author evaluation

Accepted: the build script, the form validation and the language
switcher. Corrected: the Poppins font (no Cyrillic), replaced by system
fonts. Rejected earlier: the AI's recommended design option B (exchange 3).
