# Core: the floor under every design

Always loaded. Holds for every surface, type and need. Only an explicit brief overrides it.

## Accessibility
- Contrast (WCAG 2.2 AA): body text 4.5:1; large text (24 px, or 19 px bold) and UI parts 3:1.
- Visible focus on every interactive element: `:focus-visible` ring, 2 px or more, offset, 3:1 against its background. Never `outline: none` without a replacement.
- Keyboard reaches and runs everything. Real `<button>` and `<a>`, never `<div onclick>`.
- Touch targets 44 × 44 px minimum. The visible shape can be smaller; the hit area cannot.
- Every field has a visible label above it; the error sits below, in words, not color alone.
- Color is never the only signal (status, error, selection).
- Icon-only buttons get an accessible name. Decorative images get empty `alt`.
- Never block zoom (`user-scalable=no`, `maximum-scale=1`). Layout holds with text at 200 %.

## Reduced motion
- Under `prefers-reduced-motion: reduce`: remove movement (slide, scale, parallax, auto-scroll); keep short opacity fades and state changes.
- Animated scroll becomes a jump.
- Test with the setting on, not only off.

## Mobile
- Every screen works at 320 px wide with no horizontal scroll.
- Asymmetric layouts become one column under 768 px.
- Nothing important under the status bar or the home indicator.

## States
- Controls: default, hover (pointer devices only), focus, active, disabled.
- Data views: loading, empty, error, success.
- Loading = skeleton of the real layout, not a generic spinner. Empty = what to do next. Error = inline, next to its cause.

## Action hierarchy
Sources: Carbon (button usage, Oct. 2026), Primer (button guidelines), Atlassian Forge, Apple HIG (buttons, tab bars, Dec. 2025).
- One primary button per screen or view: filled, accent color, the action most people came for. Not every screen needs one.
- Rank the other actions: secondary = outline or tonal fill; tertiary = text or ghost button; rare actions in a menu. Destructive actions are never primary.
- An action repeated on every row of a list (Book, Edit, Add) is secondary or tertiary, never filled: ten filled buttons = no primary at all.
- Style, not size, sets the rank; a card's own action is quieter than the screen's primary.
- Buttons side by side share one width (equal, or a common min-width), never each sized to its label. Same width, not same style: one leads (filled), the other is quieter; two identical buttons = no main action.
- A commitment shown on screen (booking, order, subscription) keeps its way out in the same view: cancel or change as a text link, never only inside a detail page.
- More than 3-5 actions in one group: keep the most used visible, the rest behind "More" (Hick's law: each extra choice slows the decision).
- A clickable card is the link: no "Read more" button inside it.
- Navigation (tab bar, top nav, tabs) navigates, it does not act, and it looks different from actions: never the same fill and shape as a button. A dark pill nav + dark pill buttons reads as one big menu.
- Blur check: the primary is the only filled spot that jumps out on the first screen. Count the filled buttons on the 390 × 844 screenshot: more than one = rework.

## Absolute bans
Rewrite the element another way; do not tweak it.
- Colored side stripe over 1 px as an accent (`border-left/right`, inset shadow, pseudo-element, any state). Use a full 1 px border, a tinted fill, a number, an icon, or nothing.
- Divider before the first item or after the last: dividers only go BETWEEN items.
- Gradient text (`background-clip: text`).
- Glass and blur by default. It may be proposed, or used when asked: then follow `reference/glass.md`.
- Template "big number + small label + stats + gradient accent": a row of equal stat tiles. One hero answer with its label (`surfaces/mobile.md`) is not it.
- Grids of identical cards (icon + title + text).
- Cards inside cards.
- A modal as the first answer: try inline and progressive disclosure first.
- Pure `#000` or `#fff`: tint neutrals toward the brand hue.
- Placeholder content: John Doe, Acme, lorem ipsum, 99.99 %.
- Invented proof: clients, figures, ratings, testimonials and logos come from the user. Missing = removed and listed in the report. Practical info is not proof: shipping, delays, returns, opening hours missing from the brief get a plausible value, listed "to confirm" in the report; a `[bracket marker]` only in a draft shown as a draft, never on a delivered page (`check.mjs` flags it). Demo data (clients, sessions, amounts) and a missing business identity (name, address) are invented, coherent and listed "invented, to confirm". A real-looking invented phone number can belong to someone: use a range reserved for fiction if the country has one (check the regulator first), else an obviously fake one, listed to confirm.

## Craft floor
- Secondary text on a colored surface is tinted with that color, never grey.
- More space above a heading than below it. `text-wrap: balance` on headings.
- Dress the browser surfaces: `::selection`, `caret-color`, scrollbars, focus ring, underline offset.
- Figures that change or line up use tabular numbers, on the digits only: in some fonts it also widens `:` and `,` ("17 : 45"). Check the screenshot.
- One icon set, one stroke weight. No emoji or Unicode symbols as icons.
- Nested rounded boxes: inner radius = outer radius minus the padding.
- One alignment edge per block: text left-aligned. Centered only for a single short line (hero title, empty state). A dialog's text and its buttons share the same edge.
- No eyebrow label (small caps line above a heading) and no "SECTION 01" meta labels.
- Every requirement of the brief is present and found within seconds.

## Copy
- Every word earns its place. No intro that repeats the heading.
- No exclamation marks. No final period on labels and buttons.
- Say what it does, not hype ("seamless", "unleash", "powered by AI" everywhere).
