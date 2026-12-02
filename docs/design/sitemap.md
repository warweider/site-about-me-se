# Sitemap

Version 0.1, 2026-12-02.

The site has the same 6 pages in each language. Every language lives in its
own folder, so each page has its own URL, `lang` attribute and metadata
(FR-02, NFR-09).

```mermaid
flowchart TD
    root["/ (index.html)<br>language choice"]
    root --> kk["/kk/"]
    root --> ru["/ru/"]
    root --> en["/en/"]

    subgraph lang["Same 6 pages in each language (example: /ru/)"]
        home["index.html<br>Home: name, photo, intro"]
        about["about.html<br>Education, subjects, future plans"]
        act["activities.html<br>Hobbies, achievements, extracurricular"]
        proj["projects.html<br>Fake, Volunteer platform"]
        contact["contact.html<br>Email, GitHub, LinkedIn, form"]
        privacy["privacy.html<br>Privacy statement"]
    end

    ru --> home
    home --> about
    home --> act
    home --> proj
    home --> contact
    contact --> privacy
```

Source file: [diagrams/sitemap.mmd](diagrams/sitemap.mmd).

## Pages and URLs

| Page | URL pattern | Content | Requirements |
|------|-------------|---------|--------------|
| Language entry | `/` | Name and three language buttons; goes to the saved language if one exists | FR-01 |
| Home | `/{lang}/` | Large name, photo, intro, links to sections | FR-01 |
| About | `/{lang}/about.html` | University, major, year, previous school; 5 subjects; future plans | FR-04, FR-05, FR-08 |
| Activities | `/{lang}/activities.html` | Football, Almaty Marathon volunteering, school events | FR-06 |
| Projects | `/{lang}/projects.html` | Two project cards with role, stack and link | FR-07 |
| Contact | `/{lang}/contact.html` | Public email, GitHub, LinkedIn; form that opens an email draft | FR-09, FR-10, FR-11 |
| Privacy | `/{lang}/privacy.html` | Short privacy statement | FR-12 |

`{lang}` is `kk`, `ru` or `en`: 1 entry page + 6 pages x 3 languages = 19
HTML files.

## Navigation rules

- The header on every page has: logo (link to Home), links to About,
  Activities, Projects, Contact, the KK / RU / EN switcher and the theme
  toggle (FR-03, FR-13, FR-14).
- The footer on every page links to Privacy and repeats the contact links.
- Any page is at most 1 click from any other page (NFR-02 asks for 2).
- The language switcher links to the same page in the other language, for
  example `/ru/projects.html` to `/kk/projects.html` (FR-03, AC-01).
- On screens narrower than 768 px the links collapse into a menu button
  (AC-09).
