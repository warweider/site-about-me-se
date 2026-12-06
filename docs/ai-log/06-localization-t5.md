# AI exchange 6: Localization (T5)

- Date: 2026-12-02
- Tool / model: Claude Code, Claude Opus 5.5
- Stage: implementation (localization) and testing

## Prompt (exact, author's words)

```
поменяй сверху слева сайта надпись на EA вместо Emil A. и переходи к Т5 после него я тебе отправлю ответы на все твои вопросы
```

## Response summary

- Logo changed to "EA" with an accessible name "EA — Home" in each language.
- Searched the templates for hard-coded visible text: only brand names and
  the footer word "Email" were found; "Email" now comes from content/*.json.
- Language switcher: full language names for screen readers; hreflang links
  to all three versions and x-default.
- Added scripts/check.mjs (`npm run check`): 540 automated checks of lang,
  charset, title, description, one h1, switcher, current language, local
  links, rel on external links, translated titles.
- docs/translation-review.md: coverage (111 strings per language), glossary,
  review checklist and open questions.

## Verification

- The check script was tested on purpose-broken pages (wrong lang, broken
  link) and reported both; on the real build 540 passed, 0 failed.
- In the browser: switching from /kk/about.html with "RU" opened
  /ru/about.html with lang="ru" and saved "ru".

## Author evaluation

The author reviewed all texts in kk, ru and en and approved them on
2026-12-03, giving the official Kazakh subject names.
