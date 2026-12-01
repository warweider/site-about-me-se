# Requirements

Project: personal website of Akshabayev Emil (TSIS #01).
Version: 0.1 (Iteration 1, 2026-12-01). Facts come only from
[content-source.md](content-source.md).

## 1. Audience

- Teachers and classmates at KBTU who grade or review the site.
- Potential employers, internship recruiters and master's admission staff.
- Visitors who read Kazakh, Russian or English.

## 2. Scope

In scope: a static, public website in kk/ru/en with pages about education,
completed subjects, hobbies and achievements, projects, future plans,
contacts and a privacy statement.

Out of scope (exclusions): login and user accounts, database, server-side
code, comments or guestbook, analytics and trackers, paid hosting or domain,
a CMS.

## 3. Constraints

- Hosting: InfinityFree free plan, free subdomain, HTTPS.
- Technology: plain HTML, CSS and JavaScript; no framework.
- Deadline: 2026-12-06 23:59 (Asia/Almaty).
- Individual work; the author must be able to explain all code.
- Free hosting may block server-side email, so the contact form cannot send
  mail from the server (to verify on Day 3).

## 4. Functional requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | The home page shows the author's name, a short introduction and a language selector (kk, ru, en). | Must |
| FR-02 | Every main page is available in kk, ru and en at its own path (`/kk/`, `/ru/`, `/en/`). | Must |
| FR-03 | The language switcher is present on every main page and opens the same page in the chosen language. | Must |
| FR-04 | The Education section shows the university, major and year, and the previous school. | Must |
| FR-05 | The Subjects section lists completed subjects with a short description of what was learned in each. | Must |
| FR-06 | The Activities section shows hobbies, achievements and extracurricular activities. | Must |
| FR-07 | The Projects section lists projects with a description and only safe public links. | Must |
| FR-08 | The Future plans section describes the author's plans. | Must |
| FR-09 | The Contacts section shows a public email, GitHub and LinkedIn links. | Must |
| FR-10 | The contact form validates name, email and message on the client and shows errors in the current language. | Should |
| FR-11 | After valid input, the contact form opens a pre-filled email draft (mailto) to the public address. | Should |
| FR-12 | The site has a short privacy statement in all three languages. | Must |
| FR-13 | The visitor can switch between light and dark theme; the choice is remembered in the browser. | Could |
| FR-14 | A navigation menu links to all sections; on narrow screens it collapses into a menu button. | Must |

## 5. Non-functional requirements

| ID | Category | Requirement | How it is checked |
|----|----------|-------------|-------------------|
| NFR-01 | Responsiveness | Layout works without horizontal scroll from 320 px to 1920 px width. | Manual check in browser dev tools at 320, 768, 1280 px |
| NFR-02 | Usability | Any section is reachable in at most 2 clicks from the home page. | Manual navigation test |
| NFR-03 | Accessibility | Semantic HTML, alt text on images, visible focus, contrast at least 4.5:1, works with keyboard only. | Lighthouse accessibility score at least 90, keyboard test |
| NFR-04 | Privacy | No phone number, home address, grades, documents or private IDs on the site or in the repo. | Manual review against privacy classification |
| NFR-05 | Security | Site served over HTTPS; no secrets in the repo; form input is validated and never inserted as HTML. | HTTPS check on public URL, repo search for secrets, code review |
| NFR-06 | Performance | Home page loads in under 3 s on a mobile connection; total page weight under 1 MB. | Lighthouse performance, network tab |
| NFR-07 | Maintainability | Texts are stored in `content/*.json`, separate from templates and styles; adding a text needs no HTML change. | Code review |
| NFR-08 | Compatibility | Works in current Chrome, Firefox and Safari, desktop and mobile. | Manual browser test |
| NFR-09 | Localization | Each page has the correct `lang` attribute, UTF-8 encoding and translated title and description. | HTML validator, manual check |

## 6. User stories and acceptance criteria

**US01. Choose a language**
As a visitor, I want to choose kk, ru or en, so that I can read the site in my language.
- AC-01: Given I am on any main page, When I select another language, Then the same page opens in that language.
- AC-02: Given I opened `/kk/`, When the page loads, Then the `<html>` element has `lang="kk"` and all visible text is in Kazakh.

**US02. Learn about education**
As a recruiter, I want to see the author's university, major and school, so that I can understand their background.
- AC-03: Given I am on the home page, When I open Education, Then I see KBTU, Information Systems, 3rd year and Lyceum No. 134.

**US03. See completed subjects**
As a teacher, I want to see completed subjects with what was learned, so that I can see the author's skills.
- AC-04: Given I open Subjects, When the section loads, Then each subject has a name and a one-line description.

**US04. View projects**
As a recruiter, I want to see the author's projects with links, so that I can review their work.
- AC-05: Given I open Projects, When I click a project link, Then it opens a safe public page (GitHub or demo) in a new tab.
- AC-06: Given a project has no public link, When I view it, Then no broken or placeholder link is shown.

**US05. Contact the author**
As a visitor, I want to contact the author without them exposing private data, so that I can send a message.
- AC-07: Given I leave the email field empty or invalid, When I submit the form, Then I see an error message in the current language and nothing is sent.
- AC-08: Given all fields are valid, When I submit the form, Then my email app opens a draft to the public address with my message.

**US06. Use the site on a phone**
As a mobile visitor, I want the site to fit my screen, so that I can read it without zooming.
- AC-09: Given the screen is 360 px wide, When I open any page, Then there is no horizontal scroll and the menu collapses into a button.

**US07. Read the privacy statement**
As a visitor, I want to know what data the site collects, so that I can trust it.
- AC-10: Given I open the privacy statement, When I read it, Then it says the site stores no personal data on a server and only remembers language and theme in my browser.

**US08. Switch the theme**
As a visitor, I want to switch between light and dark theme, so that reading is comfortable.
- AC-11: Given I choose dark theme, When I open another page or reload, Then the dark theme stays.

## 7. Risks

| ID | Risk | Impact | Mitigation |
|----|------|--------|------------|
| R-01 | Oversharing personal data | High | Privacy classification; no phone, address, grades, documents |
| R-02 | AI invents facts about the author | High | Facts only from content-source.md; author reviews every page |
| R-03 | Wrong or unnatural Kazakh translation | Medium | Author (fluent) reviews all kk texts |
| R-04 | InfinityFree blocks mail or is slow | Medium | mailto form instead of server mail; test the public URL early |
| R-05 | Copyrighted images or icons | Medium | Only own photos and licensed icons, listed in the content inventory |
| R-06 | Deadline risk | Medium | Daily plan with commits every day; submit before the evening of 6 Dec |

## 8. Traceability (requirements to stories)

| Story | Requirements | Acceptance criteria |
|-------|--------------|---------------------|
| US01 | FR-01, FR-02, FR-03, NFR-09 | AC-01, AC-02 |
| US02 | FR-04 | AC-03 |
| US03 | FR-05 | AC-04 |
| US04 | FR-07 | AC-05, AC-06 |
| US05 | FR-09, FR-10, FR-11, NFR-05 | AC-07, AC-08 |
| US06 | FR-14, NFR-01 | AC-09 |
| US07 | FR-12, NFR-04 | AC-10 |
| US08 | FR-13 | AC-11 |

Requirements without a story (FR-06, FR-08, NFR-02, NFR-03, NFR-06,
NFR-07, NFR-08) are checked directly by tests in Task 6.
