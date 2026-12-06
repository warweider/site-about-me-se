# Launch evidence (T8)

| Item | Value |
|------|-------|
| Public URL (HTTPS) | https://24b031615.freedev.app/ |
| Hosting | InfinityFree free plan, free subdomain `24b031615.freedev.app`, uploaded with the File Manager to `htdocs` |
| First upload | 2026-12-03 |
| Final release | 2026-12-06, git tag `v1.0` |
| Final commit | see `git rev-list -n 1 v1.0` and 04_Demo.txt |
| Repository | https://github.com/warweider/site-about-me-se |

## Release process

1. `npm test`: build, 30 tests, page checks.
2. Upload the contents of `dist/` to `htdocs` (File Manager).
3. Check the public URL in a browser (table below).
4. Tag the released commit `v1.0` and push the tag.
5. `node scripts/report.mjs`, then print `submission/*.html` to PDF with
   Chrome (headless `--print-to-pdf`).

## Deployed-site checks

FINAL-CHECKS

## Screenshots

Taken from the public site after the final upload, in `submission/screenshots/`.

SCREENSHOTS

## Hosting limitations

- No server-side mail on the free plan: the contact form opens a mailto
  draft (DD-02).
- The host shows a JavaScript bot check to non-browser clients (curl,
  online validators), so automated checks ran on the built files and in a
  real browser.
- Pages are cached up to 30 days (`Cache-Control: max-age=2592000`); after an
  update, reload or use a private window.
- Security headers cannot be confirmed on the free plan; CSP is set with a
  meta tag (security review S-09).
- Page transitions need a browser with cross-document View Transitions
  (Chrome/Edge 126+, Safari 18.2+); other browsers open pages normally.
