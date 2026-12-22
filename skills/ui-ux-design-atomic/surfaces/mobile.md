# Surface: mobile (phone web, PWA, native iOS or Android)

Analogy: designing for someone standing on a bus, one thumb, glancing. Rethink, never shrink the desktop.
Browser rules shared with desktop: `surfaces/web.md`. Floor (320 px, 44 px targets): `core.md`.

## Rethink for the context
- What matters most comes first; secondary content in tabs, accordions or a next screen.
- Glance test: the answer the screen exists for is readable in one second, at arm's length.
- One column; full-width components; shorter copy.
- Text 16 px minimum for body and inputs (smaller inputs make iOS zoom in on focus).
- Primary actions within thumb reach: lower half of the screen, not top corners. A fixed action bar suits a form, a detail or a checkout; over a scrolling list, the action goes in the header or in the list itself (see Safe areas).
- Never drop a core feature on mobile: if it matters, make it work.

## Sizes on a phone (website or app)
Measured on the 390 × 844 screenshot, not guessed.
- Section padding 40-48 px top and bottom; after the hero or top block 56-72 px, so it breathes (`clamp()` up to the desktop value); inside a group 8-24 px; items of a list (steps, facts) 12-20 px apart.
- Main title on 1-3 lines: `clamp()` with a phone minimum around 2-2.5rem, shorter words if still longer.
- Photos 4/3 or 3/2, at most half the screen height; portrait crops are for desktop.
- No band taller than a third of the screen without content.
- Anything that scrolls sideways (tabs, chips, cards, months) shows the next item cut at the edge (items ~80-85 % of the width); never items that end exactly at the edge.

## Home screen: hierarchy at a glance
For an app. A website seen on a phone follows the hero rule of `needs/create.md` §6.
Sources: NN/g visual hierarchy (2021) and principles of visual design (rev. 2026), Apple HIG typography (Dec. 2025) and layout, Refactoring UI, real home screens (fintech, health, food apps).
- First screen (390 × 844) = the hero answer plus the start of the next section. A hero block taller than ~45 % of that screen hides the rest: shrink it. Each item the brief asks for on this screen shows up there, at least as a one-line summary.
- The hero answer and its detail live in one block; the same value twice on the first screen is a wasted line.
- Hero answer: one line, 40-56 px, tabular figures, default or slightly tight tracking; never spaced-out digits or a unit wedged inside the number. Its label is small and grey above or beside it.
- Brief with 2-3 answers of equal weight (today, to chase, earned): one block, each answer a short sentence at section-title size or larger, each leading to its list; no single hero number, and not the stats template (`core.md`).
- Size budget: hero + 3 text sizes, at most 2 big things per screen. Reference iOS steps: 34 / 28 / 22 / 17 body / 15 / 13 (Apple default text styles); nothing under 12 px.
- 3 text contrast levels only: primary, secondary, tertiary. Bright color for what matters, muted for the rest; red only for alerts.
- Labels last: data that explains itself needs none; else merge them ("12 left in stock", not "In stock: 12") or make the label smaller and lighter than the value.
- Everything left-aligned on one edge, most important at top-left. Centered blocks and centered rows of avatars read as decoration.
- Group by space first (8-12 px inside, 24-32 px between groups); a card only when items differ; a list of like items = plain rows with separators.
- One visual that carries data (ring, mini route, small chart, photo) gives the screen interest; decoration does not.
- Section titles 17-20 px semibold, clearly above body, clearly below the hero.
- No thin or light weights at small sizes; regular to bold.
- Glance check: blur the 390 × 844 screenshot. The hero is seen first, the next section is visible, the groups still read as groups.

## Patterns that fit the hand
- Navigation: bottom bar for 3-5 main sections; a menu button for the rest. Back always available.
- Tab bar: every tab has icon + label, one icon style, sentence case (never capitals); active = filled icon + color. No floating button overlapping the bar: "create" is a tab or lives on the screen.
- Menu screen: one column, grouped under short headings; icons on every item or none; one open-close control, always in the same place.
- Bottom sheets instead of dropdowns and centered modals.
- Swipe where the platform expects it (lists, carousels, dismiss), always with a visible alternative.
- Touch feedback on every press (`:active` state, `needs/motion.md`).
- More space between tap targets than on desktop.
- Sticky header only if it carries context the user needs while scrolling.
- Tabs or chips wider than the screen: scroll sideways (see Sizes) or wrap; never names silently clipped at the edge.

## Safe areas
- `viewport-fit=cover` in the viewport meta, then `env(safe-area-inset-*)` on bars and edges.
- With a floor: `padding-bottom: max(1rem, env(safe-area-inset-bottom))`.
- Nothing tappable under the home indicator or the notch.
- Fixed bar or floating button: on the first screen (390 × 844) it never sits on top of a row's text or action; check that screenshot, not only the full page. An opaque tab bar whose content area ends above it is fine (a row cut at its edge is normal scrolling). Bottom padding = bar height + safe area.
- Fixed bottom bar + open keyboard: check the bar does not cover the field being typed in.

## Native apps
- Follow the platform's conventions (iOS Human Interface Guidelines, Material on Android); never mix them in one app.
- System font, system controls, Dynamic Type or font scaling honored.
- Respect the system's reduced motion, dark mode and contrast settings.

## Orientation and devices
- Landscape works or is locked on purpose.
- Assume a slow, mid-range phone, not the latest flagship.

## Check
- Screenshots at 390 and 320, portrait; landscape once.
- On a real phone: gestures, keyboard over the form, safe areas, reduced motion on.
