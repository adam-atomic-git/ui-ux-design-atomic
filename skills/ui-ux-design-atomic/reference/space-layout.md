# Reference: space and layout

Pulled in by `create` and `refine` (space pass). Responsive breakpoints: `surfaces/web.md`. Brand vs product layout: `types/`.
Analogy: furniture in a room; the empty floor is what makes the room usable.

## Spacing scale
- 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. 8 px alone is too coarse (12 keeps coming back).
- The project's scale wins (Tailwind, tokens) if one exists. Values outside the scale are defects.
- Tokens by relationship (`--space-sm`, `--space-lg`), not value.
- `gap` for siblings, not margins.
- Rhythm: tight inside a group (8-12 px), generous between sections (48-96 px); not every row the same gap. Equal spacing everywhere = no hierarchy.
- Brand pages: fluid section spacing with `clamp()`.

## Structure
- Flexbox for one direction (rows, nav, button groups, card insides). Grid for two (page structure, dashboards). Do not reach for Grid when `flex-wrap` does it.
- Grid without breakpoints: `repeat(auto-fit, minmax(280px, 1fr))`.
- Complex pages: `grid-template-areas`, redefined at breakpoints.
- Container queries for components that live in places of different widths:
  ```css
  .slot { container-type: inline-size; }
  @container (min-width: 400px) { .card { grid-template-columns: 120px 1fr; } }
  ```
- Left-aligned with intent reads more designed than everything centered.

## Hierarchy
- Squint test (or blur a screenshot): first, second, and the groups still visible? If all looks equal, hierarchy failed.
- Use the fewest tools that work: space alone can be enough; add size, weight or color only when needed.
- Strong vs weak: size 3:1 vs under 2:1; surrounded by space vs crowded.
- Important content obvious within 2 seconds.
- Reading flow: top-left first in left-to-right languages; primary action placement follows the pattern (bottom-right of a dialog, top of a nav).

## Cards and containers
- Spacing and alignment group things without a box. A card only when the item is distinct and actionable, compared in a grid, or needs an interaction boundary.
- Vary sizes, spans, or mix card and non-card content to break a monotone grid.
- An image-led card (product, film, place) often needs no background or border: the image is the edge, the freed padding becomes white space. Hover brings a surface back or a preview.
- Rows to compare (rides, plans, items): a recognizable shape (icon, image, logo) at the same place on each row; the eye compares shapes before reading.

## Depth
- Semantic z-index scale: dropdown 100 → sticky 200 → backdrop 300 → modal 400 → toast 500 → tooltip 600. Never 999 or 9999.
- One shadow scale (sm → xl). If a shadow is clearly visible, it is probably too strong. Elevation means hierarchy, not decoration.

## Optical adjustments
- Text flush at `margin-left: 0` looks indented: `-0.05em` aligns it with the edge.
- Play icons shift right; arrows shift toward their direction. Only when it truly looks off.
- Small visual, large hit area: a pseudo-element with negative `inset` reaches 44 px (`core.md`).

## Check
- Squint test passes; no value off the scale; no z-index above the scale; cramped or wasteful areas named and fixed.
