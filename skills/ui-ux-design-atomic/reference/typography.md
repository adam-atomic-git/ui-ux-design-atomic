# Reference: typography

Pulled in by `create`, `refine` (type pass) and `types/`. Font choice for a brand: `types/brand.md`; product scale: `types/product.md`.
Analogy: a good voice on the radio; you follow the story, not the voice.

## Scale
- Few sizes, clear jumps. 5 roles cover most needs: caption (0.75rem), secondary (0.875rem), body (1rem), subheading (1.25-1.5rem), heading (2-4rem).
- One ratio, kept: 1.25, 1.333 or 1.5. 14 / 15 / 16 px side by side = muddy hierarchy.
- Hierarchy from 2-3 tools at once: size, weight, color, space. Medium vs regular barely shows.
- Line-height as a unit: body 16 px at 1.5 = 24 px; vertical spacing in multiples of it.
- `rem` for font sizes, never `px` for body text. Body 16 px minimum.
- Tokens named by role (`--text-body`, `--text-heading`), never by value (`--font-16`).

## Fluid or fixed
- Fluid `clamp(min, preferred, max)`: brand headings and display text only. Add a `rem` offset to the middle value so it never collapses.
- Keep max ≤ ~2.5 × min: wider breaks zoom and shouts on large screens.
- Widen the container with the font: measure stays 45-75 characters at every size.
- Fixed `rem`: product UI, dashboards, and body text everywhere.

## Readability
- Measure: `max-width: 65ch` on text containers.
- Line-height: headings 1.1-1.2, body 1.5-1.7; narrow columns tighter, wide columns looser.
- Light text on dark: line-height +0.05 to 0.1, letter-spacing +0.01-0.02em, optionally one weight up.
- Paragraphs: space between OR first-line indent, never both.
- `text-wrap: pretty` on long prose (fewer orphans).
- All-caps (short labels only): letter-spacing 0.05-0.12em. Large display text: default or slightly tight.

## Choosing and pairing
- One family in several weights often beats two families.
- A second family only for real contrast: serif + sans, geometric + humanist, expressive display + plain body. Never two near-identical faces (two geometric sans).
- Anti-reflexes: a tech brief does not need a "warm" serif; a children's product does not need a rounded font; "modern" does not mean geometric sans.
- System stack (`system-ui, -apple-system, "Segoe UI", sans-serif`): native, instant, legitimate for apps.
- 3-4 weights at most (e.g. 400, 500, 600, 700), each with one role; load only those.
- Never a decorative or display face for body text.

## Loading web fonts
- `font-display: swap` (brand font shows when ready) or `optional` (no shift at all; fallback on slow networks).
- Metric-matched fallback cuts the reflow: `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` on a local font (tools like Fontaine compute them).
- Preload only the weight the first screen uses.
- 3+ weights or styles: one variable font file, with `font-optical-sizing: auto`.

## OpenType details
- `font-variant-numeric: tabular-nums` for figures that line up or change.
- Prices and everyday numbers: no slashed or dotted zero (some "legibility" fonts draw one by default; "80 €" then reads like a code). Check the screenshot, change font or turn the feature off.
- `diagonal-fractions` for recipes and measures; `font-variant-caps: all-small-caps` for abbreviations.
- `font-variant-ligatures: none` in code.
- Check what the font supports before relying on a feature (Wakamai Fondue).

## Check
- Heading, body and caption tell apart at a glance; same role, same style everywhere.
- Long passages comfortable; zoom 200 % holds; no reflow when the font arrives.
