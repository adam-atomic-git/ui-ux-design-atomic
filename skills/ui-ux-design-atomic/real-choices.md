# Real choices: signs of a design made on autopilot

Read by `create` (before building), `refine` (diagnosis) and `critique`. Each line: what you see → what to do instead.
Never swap one trendy decoration for another (glass, grain, neon, bento).

## Surfaces and color
- Purple → blue or purple → pink gradients on backgrounds, cards, buttons → a neutral surface; accent only where it means something.
- Gradient text (titles, numbers, logo) → solid text color.
- Colored glows, colored shadows, blurred blobs behind content → remove; depth from surface steps and hairlines.
- Neon borders → hairline at 6-10 % opacity.
- Five near-identical text greys → three text roles on one neutral ramp.
- Everything highlighted → one accent, used once or twice per screen.
- Cream background with terracotta accent; acid green or neon violet on dark → a color that comes from the product.
- Pure grey, white text, one old brand color on one button, for a warm or vivid product → a ramp tinted toward its world.

## Type
- Headings at 800-900 by reflex → 400-600; size makes the hierarchy (brand: `types/brand.md`).
- SPACED CAPITAL labels → sentence case.
- Too many sizes and weights → a few steps of the scale.
- Mixed number formats → one format.
- Italic for emphasis → color or weight.

## Icons
- Emoji as nav, status or decoration icons → one outline icon set, or nothing.
- ✨ on everything AI → remove.
- Icons of mixed size, color, off the column → one size, one stroke, same box on every row.
- "→" or "↗" after every link → only on a real outbound link.

## Spacing
- Arbitrary values (13, 7, 31 px) → a 4 px scale.
- Rows of one list at different heights → one height, one gap.
- Groups closer to their neighbor than to their own items → small gaps inside, large between.

## Interface copy
- Welcome heading ("Welcome back, Sam! 👋") → the page or period name.
- Change with no reference ("+12 %") → "+12 % vs last month".
- Chatty placeholder ("Search for anything…") → "Search".
- `PRO`, `New ✨`, `Beta 🚀` badges everywhere → remove, or one quiet text badge.
- Headline that fits any product ("Boost your productivity with AI") → what it does, for whom.

## Components and pages
- Glowing pills for counts, plans, status → quiet text.
- Everything a pill (search, buttons, cards) → radius by size, consistent nesting.
- Rainbow or glowing charts → one or two series, quiet grid, one highlight color.
- A sparkline on every stat card → the number, its label, its change.
- Equal cards side by side with the same chart → one main chart, compact stats, varied widths.
- Logo in a gradient tile with a sparkle, or a shiny orb → name in text + a flat one-color mark.
- Badge above the headline ("✨ Discover X 2.0") → remove.
- Everything centered and stacked (title, text, buttons, image below) → asymmetric split or text over a large product view.
- Three or more buttons, avatars and unsourced stars under them → one primary action, one secondary at most (`core.md` § Action hierarchy).
- Feature cards with emoji + bold title + vague line → fewer features, concrete text.
- Hard offset shadow (`4px 4px 0`) outside a real neo-brutalist world → remove.
- Geometric shapes faking a photo cut-out; loaded symbols (rising sun) as ornament → remove.

## Visuals and motion
- Shiny 3D blobs, liquid chrome, purple nebula, robots, glowing brains → the product itself or a concrete metaphor.
- Text or fake buttons baked into an image → real text in the page.
- Image with a hard edge and a black that differs from the page → matched background, soft mask.
- A visual in every section → one where it helps, often the top.
- Pulse or breathing glow on something not live → static.
- `transition-all`, `hover:scale` on cards and buttons → color change on hover, slight press on click.
- Bouncy springs, everything flying in, parallax → `needs/motion.md`.

## Same look for every product
- Same layout, type and palette whatever the product → let the direction decide (`needs/create.md`).
- Every section = heading on the left, list with hairlines on the right; then quoted objections; then a colored closing band → a form taken from the content (`needs/create.md` §3).
- Hero visual = empty box or generic image → a product preview or an image of its world.
- Hero or top card on a full-width bright or dark colored block, by default → neutral background, color as a touch (the primary button, one word, the image). A vivid block only when the brief or the brand asks for it.
- Two or three vivid blocks side by side (yellow, magenta, plum) to look bold → one calm surface; the photo and the headline carry the energy.
