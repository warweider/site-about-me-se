# AI exchange 9: Agentic code review (T7)

- Date: 2026-12-06
- Tool / model: Claude Code, Claude Opus 5.5 (main session) and a separate
  Claude Code review agent (Claude Opus 5.5)
- Stage: review

## Prompt (exact, author's words)

```
Да, запускай T7
```

The main session then gave the review agent a read-only task (summary in
docs/review/agentic-review.md).

## Response summary

- The review agent returned 10 suggestions (R-01..R-10) with file:line and
  evidence.
- The main session verified each one: 8 accepted, R-01 corrected (the fix
  was right, the claimed horizontal scroll was not real), R-10 rejected.
- New tests T-27, T-28, T-29; T-11 made stronger.

## Verification

- R-03 and R-04 reproduced with failing tests before the fix; the built site
  stayed byte-identical after the R-03 fix.
- R-05 and R-09 checked by breaking things on purpose (phone number in alt
  text, missing photo file); both were caught, then reverted.
- R-08 checked in Node and with curl against the local server.
- Final: 29 tests passed, 485 page checks passed.

## Author evaluation

TO DO (author): read docs/review/agentic-review.md and confirm the
decisions.
