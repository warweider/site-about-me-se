# AI exchange 8: Author's answers and photo

- Date: 2026-12-03
- Tool / model: Claude Code, Claude Opus 5.5
- Stage: implementation (content)

## Prompt (exact, author's words)

```
1. Fake - e-commerce платформа, учебный проект в виде онлайн магазина фэйковой одежды.

Есептеу 1
да в целом правильно
Бағдарламалау принциптері I
Сызықты алгебра инженерлер үшін
Деректер базасы
Web бағдарламалау

2. текст в целом меня устравивает если что в будущем внесем правки
3. фото я прикрепил его делал я этого не указывай
```

Follow-up after the first version:

```
я тебе отправил горизонтальное фото специально чтобы оно было таким не нужно его так обрезать лучше тогда не подводи его под этот эллипс а оставь горизонтальным и подстрой это под пк и телефон
```

## Response summary

- Fake description and the official Kazakh subject names applied in
  content/*.json and docs/content-source.md.
- Photo: first the AI cropped it to a portrait for the capsule frame, to
  keep tourists in the background out of the picture (privacy rule "only
  the author"). The author rejected this: the photo is meant to be
  horizontal. Final version: the full photo in a rounded horizontal frame,
  1200 px for desktop and 800 px for phones (srcset), alt text in kk, ru, en.
- The author's decision about the background people is recorded in
  privacy-classification.md and content-inventory.md.

## Verification

- 26 tests and 543 page checks pass; new test T-26 for the photo.
- Browser at 1280 and 360 px: whole photo visible, phone loads the 800 px
  file, no horizontal scroll, no console errors.

## Author evaluation

Rejected AI suggestion: portrait crop of the photo (see follow-up above).
