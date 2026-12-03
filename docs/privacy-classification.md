# Privacy classification

Version 0.1, 2026-12-01.

| Class | Meaning |
|-------|---------|
| **Public** | Shown on the site. The author agreed to publish it. |
| **Private** | Known to the author or used in the report, but never on the site or in the public repo. |
| **Omitted** | Not collected and not used anywhere. |

The repository is public, so "Private" data must not be in the repo either.

## Classification

| Data | Class | Reason |
|------|-------|--------|
| Full name | Public | Needed to identify the site owner |
| City (Almaty) | Public | City only; useful for recruiters; not an address |
| University, major, year | Public | Core content (FR-04) |
| Previous school (Lyceum No. 134) | Public | Required by the assignment; a school name is not a home address |
| Completed subjects and what was learned | Public | Core content (FR-05) |
| Grades, GPA, transcripts | Omitted | Forbidden by the assignment; sensitive |
| Football: plays, national-level tournaments | Public | Author's chosen wording; no team, dates or exact awards |
| Volunteer work at the Almaty Marathon (twice) | Public | Activity only, no dates |
| Volunteer certificate image | Private | Contains full name and possibly certificate number |
| School events in Russian and Kazakh | Public | Activity only |
| Project links (public GitHub repos) | Public | Already public; checked on 2026-12-01 |
| Teammates' names | Omitted | Other people's data; repo owners are visible only through the link |
| Public email emilakshabayev10@gmail.com | Public | Chosen by the author as the contact channel |
| GitHub and LinkedIn profiles | Public | Chosen by the author |
| Commit email emilakshabaev22@gmail.com | Private (visible in git history) | Not shown on the site; the author accepted that it is visible in commit metadata |
| Photo of the author | Public | Selfie by the author. The author chose the full horizontal photo (2026-12-03); distant tourists in the background are not in focus or named. No location metadata in the file |
| Student ID, IIN, passport data | Omitted | Forbidden; not needed |
| Phone number, messengers | Omitted | Forbidden; contact goes through email and LinkedIn |
| Home address, exact location | Omitted | Forbidden; safety |
| Date of birth, age | Omitted | Not needed |
| InfinityFree and GitHub passwords | Omitted | Never in the repo or report; entered only by the author |
| Visitor data (form input) | Omitted | Not sent to a server; the form only opens the visitor's email app |
| Language and theme choice | Stored in the visitor's browser (localStorage) only | Needed for FR-03 and FR-13; not personal data; stated in the privacy statement |

## Review rule

Before every deploy the author checks the site and the repo against this
table (NFR-04). New content gets a row here before it is published.
