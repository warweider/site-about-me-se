# Agentic code review (T7)

Date: 2026-12-06. Reviewer: a separate Claude Code agent (Claude Opus 5.5),
started from the main session with a read-only task: no file changes, no
git changes. It read AGENTS.md, docs/requirements.md, the build and check
scripts, templates, CSS, JS, content files and tests, and ran `npm test`.

Reviewer prompt (summary): review for correctness, security, accessibility
(WCAG 2.1 AA), responsive layout, localization, maintainability of
build.mjs, weak tests and privacy; respect the project rules (no
dependencies, no external scripts, mailto form, texts in content/*.json);
give 6 to 12 concrete suggestions with file:line, evidence and an exact
change; mark anything unverified as "uncertain".

Every suggestion was checked by the main session before a decision. No
suggestion was applied without its own verification.

## Decisions

| ID | Suggestion | Decision | How it was verified | Commit |
|----|------------|----------|---------------------|--------|
| R-01 | Project cards use `minmax(300px, 1fr)`, too wide at 320 px; use `min(300px, 100%)` | **Corrected**: the fix was applied, but the claim was wrong. The reviewer said the page scrolls sideways by 12 px. In the browser at 320 px, `scrollWidth` was 320, so there was no scroll. The real problem: the 300 px card overflowed the 288 px content area into the right padding (16 px left, 4 px right) | Browser at 320 px before and after | `3cca0d0` |
| R-02 | Form field borders (#ddd on white, 1.36:1) fail WCAG 1.4.11 (3:1) | Accepted: border uses `--muted` (7.5:1 light, 9:1 dark) | Contrast formula on the theme tokens | `3cca0d0` |
| R-03 | The template engine re-reads inserted text, so `{{...}}` inside content becomes a live placeholder (in lists) | Accepted: escaped values also escape braces | Reproduced first: test T-27 failed on the old code (`raw <svg` in output), passed after. Built site byte-identical before and after | `0eaa2e2` |
| R-04 | Empty translations pass the build and all checks | Accepted: build fails on empty or space-only texts | Reproduced first: T-28 failed on the old code, passed after | `0eaa2e2` |
| R-05 | Privacy test only scans visible text, not attributes or content files | Accepted: T-11 scans raw HTML, the entry page and content/*.json, plus `tel:` links | Put a phone number into the photo alt text: new T-11 failed, old T-11 would not see it; change reverted | `53323cc` |
| R-06 | Required fields are not marked as required for screen readers | Accepted: `required` added; `novalidate` keeps the translated messages | Tests pass; no CSS uses `:invalid` or `:required` | `ef9824c` |
| R-07 | hreflang links are relative; the public URL is now known | Accepted: `siteUrl` in shared.json, absolute hreflang links | New test T-29; the number of page checks dropped from 543 to 471 because C7 no longer counts the 72 relative links | `39270f6` |
| R-08 | Local dev server: prefix path check can be bypassed; bad URL crashes it | Accepted with a correction of the evidence: the reviewer's example `/../dist-old/` is normalised by `new URL` and was not exploitable; `/..%2fdist-old/a.txt` was. After the fix: `/%E0` returns 400, a sibling folder is refused | Old expression tested in Node; new server tested with curl | `7d36190` |
| R-09 | check.mjs ignores `srcset` and barely checks the entry page | Accepted | Removed `photo-800.jpg` from dist: 3 C7 failures; restored | `7d36190` |
| R-10 | Add `.htaccess` with CSP, `frame-ancestors`, `nosniff`, Referrer-Policy | **Rejected** | Support for `mod_headers` on the InfinityFree free plan could not be checked before the deadline; the proposed header CSP omits `data:` in `img-src`, so it would be stricter than the meta CSP and could block inline SVG data images in the future; the site has no state-changing actions, so clickjacking risk is low. Recorded as a known limitation (security review S-09) | - |

Also noted by the reviewer and not changed (no clear benefit before the
deadline): the theme button label does not say the current state; the
`footer.source` text is unused; the language and page lists are repeated in
four files.

## Result

- 8 accepted, 1 corrected (R-01; R-08 accepted with corrected evidence),
  1 rejected.
- After the review: `npm test` gives 29 tests passed, 0 failed, and 485 page
  checks passed, 0 failed.
