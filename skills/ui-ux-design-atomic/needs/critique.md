# Need: critique (review, audit)

A scored, honest review. Analogy: a car inspection: a checklist the inspector cannot skip, plus the eye of a mechanic.

## 1. Target and eyes
- Resolve the target to a source file or URL (a path beats a dev-server port).
- Screenshots in a real browser, desktop 1440 and mobile 390, read back. No browser: say so, review from source.

## 2. Pass A: design review (first, before any grep anchors you)
Think like a design director.
- Memory: describe the page as if you saw it yesterday. Nothing specific comes back = a finding, even if everything is clean.
- AI look: would someone say "AI made this" at once? Check `real-choices.md` and the bans in `core.md`.
- Whole design: hierarchy, structure, fit with the product's mood, composition, type, color, states, copy, edge cases.
- Hierarchy grid: what is seen 1st, 2nd, 3rd (blur the screenshot)? Is it what the user came for? Exactly one primary action, ranked secondary and tertiary actions, nav distinct from actions (`core.md` § Action hierarchy)? Sizes, weights and contrast in few clear steps?
- Color dose: any large vivid area, more than one vivid hue, dark text on a vivid button, status color on most rows (`reference/color.md`, `types/product.md`)?
- Structure: does each block have a title saying what it is? Can you tell why each item is there? Two space levels (inside, between), rows on one template?
- Mental load: count options at each decision point (≤ 4 is easy, 5-7 group them, 8+ overload). Does the user have to remember something from a previous screen?
- Emotional path: the peak and the end of the task, reassurance at risky moments.
- Usability score: 10 checks below, 0-4 each.
- Personas: walk the main task as 2-3 of them; name exactly what broke (element, click, word).

## 3. Pass B: mechanical evidence
Grep the markup and styles (each hit is a finding; rule out false positives):

| Problem | Pattern |
|---|---|
| Side stripe | `border-(left\|right)(-width)?:\s*[2-9]`, `border-[lr]-[2-8]` |
| Gradient text | `background-clip:\s*text`, `bg-clip-text` |
| Pure black or white | `#000\b`, `#fff\b`, `#000000`, `#ffffff` |
| Mobile height jump | `100vh`, `h-screen` |
| Layout animation | `transition:.*(width\|height\|top\|left\|margin)` |
| Transition on all | `transition:\s*all`, `transition-all` |
| Focus removed | `outline:\s*none`, `outline-none` without `:focus-visible` |
| Zoom blocked | `user-scalable=no`, `maximum-scale=1` |
| Scroll listener | `addEventListener\(['"]scroll` |
| Clipped shadow | `overflow:\s*hidden` on a parent of shadowed cards or a slider |
| Three dots | `\.\.\.` in visible copy (use `…`) |

- Then `scripts/check.mjs` and `scripts/look.mjs` (`SKILL.md` § Deliver), and by eye: text under 14 px, grey text on tinted surfaces.
- Technical audit (when asked): score 0-4 each on accessibility, performance (`reference/performance.md`), responsive, theming (tokens, dark mode), AI look.

## 4. Usability checks (0-4)
1. Status visible (loading, saved, where am I)
2. User's words and order, not the system's
3. Way out: cancel, back, undo
4. Same word, same action, same look everywhere
5. Errors prevented (constraints, defaults, confirm destructive)
6. Recognize, don't recall (visible options, labeled icons)
7. Shortcuts for experts that do not burden beginners
8. Only what matters is visible
9. Errors say what happened and how to fix, near the cause, work kept
10. Help findable, in context, short
- Total /40: 36+ excellent, 28-35 good, 20-27 needs work, under 20 poor. Most real interfaces score 20-32. A 4 is rare.

## 5. Personas (pick 2-3)
| Persona | Breaks on |
|---|---|
| Hurried expert | forced tutorial, no shortcuts, slow unskippable animation, one-at-a-time where batch fits |
| First-timer | unlabeled icons, jargon, unclear next step, no success confirmation |
| Keyboard and screen reader | click-only, invisible focus, color-only meaning, unlabeled fields, silent state changes |
| Edge tester | 0 or 1000 items, long text, emoji, refresh mid-flow, silent failures, data lost |
| One-handed mobile | actions at the top, progress lost on interruption, typing where a tap would do, tiny targets |
- Project notes describe the audience: add 1-2 personas from them. Never invent audience details.
- Edge tester checklist: `reference/harden.md`.
- Landing: first-timer, edge tester, mobile. Dashboard: expert, keyboard. Checkout or forms: mobile, edge tester, first-timer.

## 6. Report (in chat)
Merge A and B; say where they agree, what grep caught that the eye missed, which hits are false positives.
1. AI-look verdict first: own read, then grep hits with `file:line`.
2. Score table (10 checks, total, band).
3. Overall: what works, what does not, the single biggest opportunity.
4. 2-3 strengths and why.
5. 3-5 priority issues, each: P0 blocks the task / P1 big difficulty or WCAG AA miss / P2 annoying with a workaround / P3 polish.
   - What, why it hurts, concrete fix, which need (`refine` pass, `motion`, `component`).
   - Unsure between two levels: would a user contact support? Then P1 at least.
6. The 3-part triple: what is wrong, what is missing, what is too much.
7. Persona red flags, minor notes, 1-2 provoking questions ("what would a confident version look like?").
- Direct and specific ("the submit button", not "some elements"); do not soften; too many P3s is noise.

## 7. Then
- Clear findings (1-2 issues): go to actions.
- Otherwise 2-4 questions tied to findings, each with 2-3 options: priority area, tone, scope (top 3 / all / critical), off-limits.
- Actions in order (user's priorities, then severity), ending with a final finish pass.
