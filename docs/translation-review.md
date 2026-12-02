# Translation review (T5)

Version 0.1, 2026-12-02. Texts live in `content/kk.json`, `content/ru.json`,
`content/en.json`. Language-independent values (name spelling, links, email)
are in `content/shared.json`.

## 1. Coverage

The build fails if any language file has a missing or extra key, or a list
of a different length (scripts/build.mjs, `checkSameKeys`). Current state:

| Section | What it covers | kk | ru | en |
|---------|----------------|----|----|----|
| nav | Menu links, skip link, menu button, theme and language labels | 11 | 11 | 11 |
| pages | Title and meta description of 6 pages | 12 | 12 | 12 |
| home | Greeting, city, intro, section cards | 15 | 15 | 15 |
| about | University, major, school, 5 subjects, plans | 19 | 19 | 19 |
| activities | Football, volunteering, school events | 8 | 8 | 8 |
| projects | Two projects, labels, link text | 16 | 16 | 16 |
| contact | Labels, form note, 6 validation messages, success message | 19 | 19 | 19 |
| privacy | Privacy statement | 6 | 6 | 6 |
| footer, entry, langName | Footer, entry page, language name | 5 | 5 | 5 |
| **Total** | | **111** | **111** | **111** |

Counts include a few values that are the same in every language (card
links, project ids, technology names).

## 2. What is translated besides page text

- `<html lang>`: kk, ru, en per folder; UTF-8 on every page.
- `<title>` and `<meta name="description">` per page and language.
- Validation messages of the contact form (passed to form.js through
  data-* attributes, so JS has no text of its own).
- Screen-reader texts: skip link, menu labels, theme button label, full
  language names in the switcher, "opens in a new tab".
- `hreflang` links between the three versions and `x-default`.

Checked automatically by `npm run check` (C1-C10, see scripts/check.mjs).

## 3. Glossary (keep terms consistent)

| en | ru | kk |
|----|----|----|
| KBTU | KBTU | KBTU |
| Information Systems | Информационные системы | Ақпараттық жүйелер |
| volunteer / volunteering | волонтёр / волонтёрство | волонтер / волонтерлік |
| project | проект | жоба |
| frontend | фронтенд | фронтенд |
| theme (light / dark) | тема | тақырып |
| AI recommendations | рекомендации на основе ИИ | ЖИ ұсыныстары |
| Almaty Marathon | Алматы Марафон | Алматы марафоны |

## 4. Author review checklist

The Kazakh text is an AI draft. The author (fluent in Kazakh and Russian)
reviews every language before Checkpoint #4. Mark each line when done.

| # | What to check | kk | ru | en |
|---|---------------|----|----|----|
| 1 | Home: greeting, intro, cards | Pending | Pending | Pending |
| 2 | About: university name, major, school, subjects, plans | Pending | Pending | Pending |
| 3 | Activities | Pending | Pending | Pending |
| 4 | Projects: descriptions and roles mean the same in all languages | Pending | Pending | Pending |
| 5 | Contact: labels, all 6 error messages, success message | Pending | Pending | Pending |
| 6 | Privacy statement | Pending | Pending | Pending |
| 7 | Page titles and descriptions | Pending | Pending | Pending |
| 8 | Menu, buttons, footer | Pending | Pending | Pending |

## 5. Open questions for the author

1. Fake project: "online clothing store" — is "Fake" the brand name, or
   should the text say the clothes are "fake" (concept)?
2. Official Kazakh name of "Calculus 1" (now: "Есептеу 1 (Calculus 1)").
3. Volunteer platform role: the long text was shortened; check the meaning.
4. kk subject names "Бағдарламалау негіздері 1", "Веб-әзірлеу",
   "Деректер қоры": do they match the KBTU curriculum names?

## 6. Known limitations

- hreflang links are relative; absolute URLs are added after the public
  address on InfinityFree is known.
- The entry page `/` shows all three languages at once and uses
  `lang="en"` on `<html>`; each language block has its own `lang`.
