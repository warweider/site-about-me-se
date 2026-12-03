# Security and privacy review (T6)

Version 0.1, 2026-12-03. Reviewed: repository (all tracked files and the
full git history), the built pages in `dist/`, and the live site
https://24b031615.freedev.app/. Risks: [../risk-assessment.md](../risk-assessment.md).

## Attack surface

A static site: HTML, CSS and 4 small scripts. No server code, database,
accounts, cookies or third-party scripts. The only input is the contact
form, which stays in the browser and opens a mailto draft. The browser
stores two values in localStorage: `lang` and `theme`.

## Findings

| ID | Area | Check | Result | Action |
|----|------|-------|--------|--------|
| S-01 | Secrets | Tracked file names (.env, keys, credentials) and the full history (`git log -p --all`) searched for passwords, API keys, tokens, private keys, GitHub and AWS key patterns, InfinityFree account names | None found. Only documentation text that mentions passwords as a rule | None. `.gitignore` covers `.env`, `.env.*`, `.claude/` |
| S-02 | Form input (XSS) | form.js writes errors with `textContent`; input never goes into HTML | Pass (T-19; a mutation to `innerHTML` is caught by T-16, T-17, T-19) | None |
| S-03 | mailto injection | Name and message with `<`, `>`, CR/LF and "Bcc:" | All encoded with `encodeURIComponent`; only `subject` and `body` parameters (T-19) | None |
| S-04 | Content in templates | Text from content/*.json is HTML-escaped by the build | Pass (T-03) | None |
| S-05 | localStorage | Saved values are checked against a fixed list (`kk`, `ru`, `en`; `light`, `dark`) before use | Pass (T-23); `javascript:` value ignored | None |
| S-06 | Private data | Phone, IIN, street address in page text; private data list in privacy-classification.md | None found (T-11) | Author confirms photo before upload |
| S-07 | External links | `target="_blank"` links have `rel="noopener noreferrer"` | Pass (C9, T-08) | None |
| S-08 | Third-party code | External scripts, CDNs, trackers, inline handlers | None (T-12). Icons are local SVG files (MIT) | None |
| S-09 | HTTP headers | Live response headers | No Content-Security-Policy, X-Content-Type-Options or Referrer-Policy from the host | **Fixed:** CSP added as a `<meta>` tag on every page (`9efb04a`, test T-25). Header-only protections (frame-ancestors, nosniff) need `.htaccess`; not added, low risk for a site with no forms that post data |
| S-10 | HTTPS | Opening `http://…/en/about.html` | The browser ended on `https://` | Not proven that the host redirects (the browser may upgrade by itself). To do: if needed, an `.htaccess` redirect after checking with the author |
| S-11 | Caching | Host sends `Cache-Control: max-age=2592000` (30 days) | Visitors may see old pages after an update | Author: after re-upload, check in a private window; tell graders to reload |
| S-12 | Accounts | GitHub, InfinityFree | Passwords only with the author; GitHub CLI token in the macOS keychain; commits under the author's name | Author: 2FA on GitHub |
| S-13 | Personal ID | The free subdomain contains the student ID | Chosen by the author for the assignment; the ID is not shown in page text | Author decides |

## Summary

No high or medium issues. One improvement was made (S-09, CSP). Open items
for the author: S-10 (HTTPS redirect), S-11 (cache after re-upload), S-12
(2FA), S-13 (subdomain).
