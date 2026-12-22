# Reference: color

Pulled in by `create` (strategy), `refine` (color pass) and `types/brand.md`. Contrast minimums: `core.md`.
Analogy: salt in cooking; it lifts everything when dosed, ruins the dish when it is everywhere.

## Strategy first
Pick one before choosing hues, at the direction step of `needs/create.md`:
| Strategy | Dose | Default for |
|---|---|---|
| Restrained | tinted neutrals + one accent ≤ 10 % | work tools |
| Committed | one saturated color on 30-60 % of the surface | brand, personal apps |
| Full palette | 3-4 named roles | brand, wayfinding |
| Drenched | the surface is the color | brand moments |
- The ≤ 10 % accent rule is for Restrained only; the others exceed it on purpose.
- Weight, not pixels: 60 % neutral surfaces, 30 % text, borders and inactive parts, 10 % accent.
- An accent works because it is rare. "It is the brand color" is not a reason to use it everywhere.

## Building the palette
- Work in OKLCH (`oklch(L C H)`): equal lightness steps look equal; HSL lies (yellow and blue at 50 % do not match).
- Shades: keep chroma and hue, vary lightness; lower the chroma near white and black (high chroma at the extremes looks garish).
- The hue is a brand decision, found by method, not by avoiding a list (ban one hue and the next safe one takes its place):
  1. Write the palette you would give to any calm, serious product. That is your reflex of the moment; it changes with time and model. Lately: pale green tint, near-black green text, deep green or teal button.
  2. Three candidates, main hues at least 60° apart in OKLCH, each taken from something you can point at in this product's life (a tool's paint, a ticket, a sign, the light at that hour), not from a mood.
  3. Pick the one that would look wrong on a neighbor's site. It may be the reflex only if the thing pointed at really has that color.
- Neutrals: chroma 0.005-0.015 toward the brand hue. Plum brand, plum-leaning greys. Not "warm = friendly, cool = tech".
- Roles: primary (1 color, 3-5 shades), neutral (9-11 steps), semantic (success, error, warning, info; 2-3 shades each), surfaces (2-3 levels).
- No secondary or tertiary color unless a real need appears.
- Two token layers: primitives (`--plum-500`) and semantics (`--color-primary`). Themes redefine semantics only.

## Where color goes
- Accent: primary action, current selection, focus, state. Links stay recognizable as links.
- Marking a card active or a warning: full 1 px border, a 4-8 % tint of the color, a glyph, a number. Never a side stripe (`core.md`).
- Same color, same meaning on every screen (green always success).
- Red brand: red stays the primary; destructive actions take another form (outline or text, icon, explicit verb, confirm), and neutrals dominate so red stays a signal.
- One mode per screen: top bar, content and bottom bar are all light or all dark.
- Category colors (charts, tags): a few, distinguishable, never the only cue.
- Temperature consistent: a warm palette stays warm.

## Combinations that fail
- Light grey on white; grey text on a colored surface (use a darker shade of that surface).
- Red on green and the reverse (8 % of men cannot tell them apart); blue on red (vibrates); yellow on white.
- Text on a photo: a dark gradient from transparent, starting just above the text, to solid enough behind it (NN/g); never a hard band across the image. Check contrast on the lightest spot of the photo, or move the text off it.
- Placeholder text below 4.5:1.

## Dark theme
- Not an inversion. Depth from lighter surfaces, not shadows: 3 steps (e.g. L 15 / 20 / 25 %), same hue and chroma as the brand. Never a light card in a dark screen.
- Background never pure black: L 12-18 %.
- Accents slightly desaturated; body text a touch lighter in weight (e.g. 350 instead of 400).
- Set `color-scheme` (`surfaces/web.md`).

## Transparency
- Heavy alpha (`rgba` everywhere) = an unfinished palette: contrast becomes unpredictable. Define solid overlay colors per context.
- Fine for focus rings and pressed or hover states that must show what is under them.

## Check
- Measure contrast with a tool, never by eye; emulate color blindness in DevTools.
- Squint: the accent still points at the one thing that matters.
