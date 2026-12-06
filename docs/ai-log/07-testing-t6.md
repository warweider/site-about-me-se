# AI exchange 7: Testing and security review (T6)

- Date: 2026-12-03
- Tool / model: Claude Code, Claude Opus 5.5
- Stage: testing

## Prompt (exact, author's words)

```
перейди к Т6 затем я внесу все правки которые касаются информации обо мне и фото
```

## Response summary

- 25 automated tests with the built-in Node test runner (no dependencies):
  build, built pages, and the browser scripts run with a small fake DOM.
  `npm test` runs the build, the tests and the 540 page checks.
- W3C HTML checker on all 19 pages: 0 errors; 6 "section lacks heading"
  warnings fixed.
- Contrast and basic accessibility checked with a script in the browser;
  keyboard-only test at 360 px.
- Security review of the repo history, pages and live site; a
  Content-Security-Policy meta tag was added.
- docs/testing: test report with traceability, security review, manual test
  form for a test with another person.

## Verification

- Mutation check: three bugs were put into form.js, theme.js and lang.js on
  purpose; the tests failed each time; files restored with git checkout.
- One test was wrong at first (T-14, wrong selector); the test was fixed.
- After the CSP change, form, theme, menu, icons and the language redirect
  were checked in the browser with an empty console.

## Not done / rejected

- The AI tried to load axe-core from a CDN into the page for an
  accessibility scan. This was blocked by the AI tool's safety check;
  a local script (contrast, labels, alt, skip link) was used instead, and
  Lighthouse is left to the author (manual test M-12).

## Author evaluation

The tests and the report were useful and I did not have to correct them.
I ran the manual test with a classmate and Lighthouse myself on 2026-12-06
(results in docs/testing/manual-test.md): all steps passed, Accessibility 100.
