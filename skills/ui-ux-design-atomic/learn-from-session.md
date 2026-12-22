# Learn from a session: turn corrections into rules

Analogy: a tailor's notebook. The client's "never again" goes in the book, so the next fitting starts where the last one ended. Where the rules go: `memory.md`.

When: a design session ends with at least one correction, or the user says "remember this", "learn from this". It writes rules only, never component code.

## Collect (read every turn)
| Signal | Example | Keep |
|---|---|---|
| Said correction | "no, a shadow, not a border" | the rule, often its why |
| Edit by hand | the user changed `400ms` to `200ms` in your file | their value |
| Repeated nudge | "smaller" → "still too big" → "ok" | where it landed, not the steps |
| Undo or rejection | "undo that", variant B over A | what not to do; why usually missing |
| Confirmed odd choice | "yes, keep the icon outside the button" | only if a fresh agent would do otherwise |

Skip: bugs, content of one screen ("the title says Pricing"), misunderstandings of the task.

## Filter each one
- Would a fresh agent make the same mistake on a different component of this project? No → skip, say why in one line.
- Already a rule? Check the project memory, `CLAUDE.md`, and grep this skill's tree. Same meaning → the rule failed: make it stricter (a number, a token, "never"), never a duplicate; keep its old why if it still fits. Opposite in the project → conflict: show both, the user picks. Opposite to a skill default → not a conflict: the project wins (router step 1); write it, and name the default it overrides.
- Findable by matching code (banned value, raw hex, forbidden property)? Propose a check (project lint, test, or a `scripts/check.mjs` rule) plus the one-line rule for the why; run it on the project's source to say what it flags today.
- Level: the class of component, not the single instance ("raised surfaces", not "the pricing card"), not universal ("never borders"). Same correction on 2 components = class confirmed. Unsure between two levels: ask.
- Where: this project → project memory. The user says it holds everywhere, or it came back on 2 projects → the user's global taste file (ask where it lives).

## Why: never invented
- The user's reason, in their words. None given (often on an undo): still propose the rule, with a candidate why marked *inferred*; write it only once answered. A wrong why spreads to cases it does not fit.
- Self-test: with only the rule and its why, would a fresh agent produce what the user wanted? If not, add the value or the exception.

## Propose, then stop
Report, then wait. Write only what the user approves, show the diff. Section unclear (Motion or Interaction): pick one, say it in the Where cell.

| # | You said | Rule (why) | Where |
|---|---|---|---|
| 1 | "a shadow, not a border" | Raised surfaces: `shadow-raised`, never a border (flat, heavy) | memory › Surfaces |

Then, one line each: questions (*inferred* whys, level, project or global), conflicts, checks proposed with what they would flag today, skipped items. No correction in the session: say so in one line.
