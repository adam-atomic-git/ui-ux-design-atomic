# Need: refine (redesign, polish, bolder, quieter, simplify)

Make an existing screen better without breaking it. Analogy: a restorer cleans a painting; repainting it is another job.

## 0. Keep or replace
- Polish keeps identity, behavior, copy and everything off-topic. Ask before changing a factual text or adding a promise.
- Redesign keeps the product's truth, content and functions; the old look becomes an anti-reference. Never polish a look being dropped. It adds no promise or fact the original lacks ("free quote on site", "no commitment") and changes no date or figure: rewording only.
- Redoing one component: first list the decisions already made about it (notes, design memory, git); check each on the final screenshot.
- Work in the current stack, small batches. No rewrite, no framework or styling-library migration. Check after each batch.
- Polish comes last: never on a feature that does not work yet.

## 1. Read and diagnose
- Stack and styling method (Tailwind v3 or v4, plain CSS…), tokens, real screenshots of the current state.
- Design system present: align to it first. Name each drift's cause, the fix follows:
  - missing token: add the value to the system
  - one-off build: swap for the shared component
  - concept drift (flow, hierarchy differs from neighbors): rework the flow
- Ambiguous system rule: ask, never guess.
- Walk the main task as the user before opening devtools.
- List every defect with `real-choices.md` before touching code. Tag each functional or cosmetic; functional first.

## 2. Dose by the diagnosis
- Many signs (color, type, icons, copy): full redesign of the look.
- A few: fix only what is listed; keep palette, type, layout. Big ideas go in suggestions.
- None: say so, offer 2-3 precise touches at most. Never change a good screen just to make it different.

## 3. Passes, in this order (high impact, low risk first)
Skip a pass with nothing to fix. One pass at a time, screenshot after.

1. Flow: one primary goal; same nouns, verbs and flow shapes as neighboring features (modal vs page, inline vs route, autosave vs submit); disclosure pace matches them.
2. Remove: what does not earn its place (repeated info, decoration, competing actions, extra steps, cards used as layout). Keep anything the user needs to decide.
3. Space and layout (`reference/space-layout.md`): one spacing scale, tight inside groups, generous between; max width; squint test.
4. Type (`reference/typography.md`): scale, weights, measure, tabular figures, balanced headings.
5. Color (`reference/color.md`): one accent, tinted neutrals and shadows, one family of tones across sections, same color = same meaning.
6. Interaction states (`reference/interaction.md`): hover, focus, active, disabled, loading, error, success; current page marked in nav; no button to `#`.
7. Cliché components replaced:
   - everything a card: background or space alone
   - always filled + ghost button: add text links, a tertiary style
   - FAQ accordion, 3-card testimonial carousel, 4-column footer: something simpler or livelier
   - pricing: recommend one tier by color and emphasis, not only height
   - worn icon metaphors (rocket = launch, shield = security): replace
8. Copy (`reference/ux-writing.md`): same names everywhere, one capitalization style, no filler.
9. Finish: alignment in cards (buttons at the bottom, lists start level), radius tighter inside than outside, optical centering of icons (only if it truly looks off), motion (`needs/motion.md`), code hygiene.

## 4. Dials (when asked)
- Bolder: reject the fake-bold first (purple-cyan gradients, glass, neon on dark, gradient numbers).
  - Brand: one focal moment, bigger scale jumps (3-5×), a committed dominant color, a decisive type choice, asymmetry.
  - Product: stronger hierarchy and weight contrast, one sharper accent. Clarity, not drama.
- Quieter: fewer colors, lower saturation, lighter weights (700 → 500), thinner or no borders, less motion, more air.
  - Keep a few anchors and the point of view: quiet is not grey and not generic.
- Simpler: one primary action, smart defaults, inline over modal, fewer steps, copy cut by half.
  - Mystery is not minimalism; never remove what users need to decide.
- Every dial keeps contrast, states and accessibility from `core.md`.

## 5. Forgotten basics (websites)
- Favicon, `<title>`, description, `og:image`; a designed 404; no dead end.
- Skip link for keyboard users; client-side form validation; legal pages; cookie banner when the law asks.
- Code: semantic landmarks instead of div soup, styles in the project's system, a z-index scale, meaningful `alt`, no dead code or missing imports.
- Real data and failures (long text, 0 or 1000 items, offline, errors): `reference/harden.md`.

## 6. Done when
- Every listed defect fixed or explained; each decision from step 0 still true on the screenshot.
- Same quality level everywhere: never one perfect corner beside a rough one.
- New values introduced: should they be tokens? Reimplemented a shared component: switch back.
