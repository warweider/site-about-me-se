# Content inventory

Version 0.1, 2026-12-01. Facts come from [content-source.md](content-source.md).
Privacy classes are defined in [privacy-classification.md](privacy-classification.md).

Status per language: **Ready** = text written and approved by the author;
**Draft** = text exists but not reviewed; **To do** = not written yet.
All kk texts are reviewed by the author (fluent in Kazakh).

## 1. Text content

| ID | Item | Page / section | Source | Owner | Class | en | ru | kk |
|----|------|----------------|--------|-------|-------|----|----|----|
| C-01 | Full name (Akshabayev Emil / Акшабаев Эмиль) | Home, header | Author | Author | Public | Ready | Ready | Ready |
| C-02 | Intro sentence | Home | AI draft, approved by author | Author | Public | Ready | Ready | Ready |
| C-03 | City (Almaty, Kazakhstan) | Home | Author | Author | Public | Ready | Ready | Ready |
| C-04 | University, major, year (KBTU, Information Systems, 3rd year) | Education | Author | Author | Public | Ready | Ready | Ready |
| C-05 | Previous school (Lyceum No. 134, Almaty) | Education | Author | Author | Public | Ready | Ready | Ready |
| C-06 | 5 completed subjects with one-line descriptions | Subjects | Author | Author | Public | Ready | Ready | Ready |
| C-07 | Football, national-level tournaments | Activities | Author | Author | Public | Ready | Ready | Ready |
| C-08 | Almaty Marathon volunteer, twice | Activities | Author | Author | Public | Ready | Ready | Ready |
| C-09 | School events in Russian and Kazakh | Activities | Author | Author | Public | Ready | Ready | Ready |
| C-10 | Project "Fake": description, role, stack, link | Projects | Author; stack from public repo | Author (text); team (project) | Public | Ready | Ready | Ready |
| C-11 | Project "Volunteer platform": description, role, stack, link | Projects | Author's text; stack from public repo | Author (text); team (project) | Public | Ready | Ready | Ready |
| C-12 | Future plans (master's degree abroad) | Plans | Author | Author | Public | Ready | Ready | Ready |
| C-13 | Public email, GitHub, LinkedIn | Contacts | Author | Author | Public | Ready | Ready | Ready |
| C-14 | Privacy statement | Privacy | AI draft, to be approved | Author | Public | Ready | Ready | Ready |
| C-15 | Navigation, buttons, footer | All pages | AI draft, to be approved | Author | Public | Ready | Ready | Ready |
| C-16 | Form labels and validation messages | Contacts | AI draft, to be approved | Author | Public | Ready | Ready | Ready |
| C-17 | Page titles and meta descriptions | All pages | AI draft, to be approved | Author | Public | Ready | Ready | Ready |

## 2. Media and third-party assets

| ID | Asset | Where used | Source | Owner / author | License | Status |
|----|-------|-----------|--------|----------------|---------|--------|
| M-01 | Author's photo (selfie at Red Square, Moscow) | Home, horizontal frame | Author | Author (selfie); the site does not name the photographer, at the author's request | Author's own | Done: 1200 and 800 px JPEG, no metadata |
| M-02 | Font | All pages | System fonts of the visitor's device (Poppins dropped: no Cyrillic) | OS vendors | Not distributed by the site | Done |
| M-03 | UI icons (menu, close, moon, sun, arrow, mail) | Header, buttons, links | Tabler Icons v3.19.0, src/icons/ | Paweł Kuna and contributors | MIT (src/icons/LICENSE) | Done |
| M-04 | GitHub and LinkedIn logos | Contacts, footer | Tabler Icons v3.19.0 brand set, src/icons/ | Logos are trademarks of GitHub and LinkedIn | MIT (icon files); used only to link to the author's profiles | Done |
| M-05 | Favicon "EA" initials | Browser tab | Made for this site | Author | Author's own | Not made: the site has no favicon file; the "EA" in the header is text (optional, left out of v1.0) |

Not used on purpose: stock photos, AI-generated photos of the author,
screenshots of team projects (other people's work and names may appear),
the Almaty Marathon certificate (contains personal data).

## 3. Other people and permissions

| Person / group | Where they appear | Permission needed | Status |
|----------------|-------------------|-------------------|--------|
| Fake team (repo owner gatiyatullin-ibragim and teammates) | Project link points to the owner's public GitHub repo | Inform the team that the repo is linked from a personal site; do not name teammates on the site | Done: the author informed the team (confirmed 2026-12-06) |
| Volunteer platform team (repo owner saltanatkubiyeva and teammates) | Same | Same | Done: the author informed the team (confirmed 2026-12-06) |
| Photographer of M-01 | Photo | Not needed: selfie by the author | Done |
| Other people in photos | Small, distant tourists in the background of M-01 | Author's decision (2026-12-03) to keep the full horizontal photo; nobody is in focus or named | Accepted by author |

## 4. Contact method

The site shows a public email (chosen by the author), GitHub and LinkedIn.
The contact form does not send data to any server: after client-side
validation it opens a draft in the visitor's own email app (mailto). No
phone number, messenger or address is published, and no visitor data is
stored.
