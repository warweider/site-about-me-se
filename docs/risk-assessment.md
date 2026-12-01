# Risk assessment

Version 0.1, 2026-12-01. Likelihood and impact: Low / Medium / High.
Short risk list with IDs R-01..R-06 is in [requirements.md](requirements.md);
this document expands it.

| ID | Risk | Category | Likelihood | Impact | Mitigation | Owner |
|----|------|----------|------------|--------|------------|-------|
| R-01 | Publishing too much personal data (address, phone, certificate, grades) | Oversharing | Medium | High | Privacy classification; only "Public" rows go on the site; check before every deploy; certificate not published | Author |
| R-02 | Personal email published on the site attracts spam or phishing | Oversharing | Medium | Medium | Author accepted the risk; email shown as plain text without auto-collection by a server; can be replaced with a separate address later | Author |
| R-03 | Using images, fonts or icons without a license | Copyright | Medium | Medium | Only own photo and assets with a known license (OFL, MIT) listed in the content inventory; no stock or reference-site images | Author + AI |
| R-04 | Copying the reference design too closely | Copyright / originality | Low | High | Only general style ideas taken; own layout, code and content; recorded in design-direction.md | Author |
| R-05 | False or exaggerated claims (awards, role in team projects) | False claims | Medium | High | Facts only from content-source.md; author's own wording for football and project roles; nothing added by AI | Author |
| R-06 | AI invents facts or fills gaps with typical student details | AI bias | High | High | AGENTS.md forbids invented facts; missing facts marked "TO CONFIRM"; author reviews every page | Author |
| R-07 | AI translations sound unnatural or carry wrong meaning, especially in Kazakh | AI bias | High | Medium | Author (fluent in Kazakh) reviews all kk and ru texts before publishing | Author |
| R-08 | AI-generated code has bugs, accessibility or security issues the author cannot explain | AI bias / quality | Medium | High | Small changes, author reviews each diff, automated checks and an independent agentic review on Day 5 | Author |
| R-09 | GitHub or InfinityFree account is compromised | Account security | Low | High | Strong unique passwords and 2FA on GitHub; passwords never shared with AI or stored in the repo; GitHub CLI token kept in the macOS keychain | Author |
| R-10 | Secrets (tokens, FTP password) committed to the public repo | Account security | Low | High | .gitignore covers .env; no server code; repo searched for secrets before release | Author + AI |
| R-11 | Teammates object to their project being shown | Permission | Low | Medium | Link to public repos only, no teammates' names; author informs both teams | Author |
| R-12 | InfinityFree blocks mail, is slow or goes down before the demo | Hosting | Medium | Medium | No server mail (mailto form); test public URL early (Day 3); repo is the source backup | Author |
| R-13 | Missing the deadline | Schedule | Medium | High | Day-by-day plan, commits every day, submit before the evening of 6 Dec | Author |

## Top risks

R-06 (AI invents facts) and R-05 (false claims) have the highest combined
score. They are handled by the single source of truth (content-source.md)
and the author's review of every page.
