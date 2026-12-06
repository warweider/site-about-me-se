# Reflection (T8)

Written on 2026-12-06 from the author's own answers ("AI helped me turn my
ideas into a working site quickly and effectively"; "I checked all labels,
all translations and everything that is on the site") and from the project
history. Draft prepared with the AI assistant; reviewed by the author.

## What changed from the first prompt to launch

The first prompt (docs/prompts/01-initial-generation.md) asked for a small
static site: texts in JSON files, one HTML page per language, a light and
dark theme and a contact form that opens an email draft. The AI produced a
usable first version on the first run, and the main idea of that version
survived to the end. What changed was almost everything around it.

The design changed first. The AI offered three design options, and I
rejected all of them and sent a screenshot of a much simpler, minimal site.
Later the AI cropped my photo into a narrow ellipse to keep strangers in the
background out of the picture. I rejected that as well, because I chose a
horizontal photo on purpose, and the frame was changed to fit the photo.
The Poppins font from the first design was dropped because it has no
Cyrillic letters, which would have broken the Kazakh and Russian pages.

The content changed because only I know the facts. The AI asked questions
instead of inventing answers, and I gave the official Kazakh names of my
subjects, the correct description of the Fake project and the details of my
football and volunteering. The project grew from a page generator into an
engineering process: 30 automated tests, a check script that inspects every
built page, a security review, an independent review by a second AI agent
and, at the end, page transitions and entrance animations.

## What I verified

I read every label and translation in Kazakh, Russian and English and
everything that is shown on the site. The tests check the build, every page
in every language, the contact form, the theme, the language switcher and
the menu. To make sure the tests are real, bugs were inserted on purpose and
the tests caught them. All 19 pages passed the W3C HTML validator, text
contrast was measured in both themes, and the site was used with the
keyboard only and at 320, 360 and 1280 px. The second AI agent found ten
possible problems; each one was reproduced or checked before a change. Eight
were accepted, one was corrected because the agent's explanation was wrong,
and one was rejected. Finally, the public site was checked over HTTPS after
each upload.

## Remaining limitations

- The contact form cannot send mail from the server, because free hosting
  blocks it; it opens a draft in the visitor's email app instead.
- InfinityFree shows a bot check to programs that are not browsers, so
  online validators cannot test the public URL directly.
- The host caches pages for up to 30 days, so returning visitors may see an
  old version after an update until they reload.
- Security headers can only be set in a meta tag; header protections such
  as clickjacking protection are not active.
- Page transitions work only in browsers that support them (Chrome, Edge,
  Safari 18.2+); other browsers open pages without the effect.
- The free subdomain contains my student ID.

## Next improvement

My first priority after the deadline is to check whether InfinityFree
accepts security headers in an .htaccess file, and to add a custom 404 page
in three languages, so a wrong link does not lead to the host's English
error page.
