# Manual test with another person (T6)

The tester is not the author. The author watches, does not help, and writes
down what happens. Use the public site: https://24b031615.freedev.app/

- Date: 2026-12-06
- Tester (first name or role only): friend, classmate
- Devices: iPhone 16 and MacBook Air M5 (browser names were not written down)

## Steps

Mark each step Pass or Fail and write what the tester said or did.
The tester reported that every step passed and that all parts of the site
worked as they should; no separate note was given per step.

| ID | Task for the tester (say it in their words) | Expected | Result | Notes |
|----|--------------------------------------------|----------|--------|-------|
| M-01 | Open the site and choose a language | Home page in that language with the name and a short intro | Pass | Reported as passed |
| M-02 | On the About page switch to another language | The same About page opens in that language | Pass | Reported as passed |
| M-03 | Find where the author studied, which subjects, and what he does in free time | Finds KBTU, Lyceum No. 134, 5 subjects, football, volunteering in ≤ 2 clicks | Pass | Reported as passed |
| M-04 | Open one project on GitHub | GitHub opens in a new tab | Pass | Reported as passed |
| M-05 | Find how to contact the author | Finds email, GitHub, LinkedIn | Pass | Reported as passed |
| M-06 | Send the form with an empty email | Error message in the current language, nothing opens | Pass | Reported as passed |
| M-07 | Fill the form correctly and send | Email app opens a draft to the public address (do not send it) | Pass | Reported as passed |
| M-08 | Find what data the site stores | Finds the privacy page from the footer | Pass | Reported as passed |
| M-09 | Switch to dark theme, open another page, reload | Dark theme stays | Pass | Reported as passed |
| M-10 | On a phone: open the menu, go to Projects | Menu button opens the menu; no sideways scrolling | Pass | Reported as passed |
| M-11 | On a computer: use only Tab and Enter to reach the contact form | Focus is always visible; form can be filled | Pass | Reported as passed |
| M-12 | (Author) Chrome DevTools → Lighthouse, mobile, on the home page | Accessibility ≥ 90; write all four scores | Pass | Performance 95, Accessibility 100, Best Practices 92, SEO not scored (see below) |
| M-13 | Open the site in a second browser (Safari or Firefox) | Looks and works the same | Pass | Reported as passed |

## Questions after the test

1. What was hard to find or confusing?
2. Is anything in the text unclear or wrong in your language?
3. What would you change first?

Answers (translated from Russian):

1. "Everything was easy to see; every detail and element of the site was
   clear and noticeable."
2. "I did not notice any wrong text or unclear translation."
3. "I liked the site a lot. Maybe I would add more personal information.
   Everything else was great."

## Lighthouse (M-12)

Run by the author in Chrome DevTools on `/ru/index.html`, 2026-12-06.

| Category | Score |
|----------|-------|
| Performance | 95 |
| Accessibility | 100 |
| Best Practices | 92 |
| SEO | not scored (error) |

Lighthouse warned that the test URL `?i=1` was redirected to `?i=2`. This
redirect is the bot check of the InfinityFree host, not part of the site,
and it is the likely reason the SEO category shows an error instead of a
score. The run was not repeated. The largest contentful paint (the photo)
was in the medium range; the other performance metrics were green.

## Issues found

| # | Problem | Severity (high / medium / low) | Fixed in commit |
|---|---------|-------------------------------|-----------------|
| 1 | Tester would like more personal information on the site | low | Not changed: the author decides which facts are public (privacy classification); possible later |
| 2 | Lighthouse SEO category not scored because of the host's redirect | low | Not fixed: host limitation |
