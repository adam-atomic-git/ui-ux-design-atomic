# Type: commerce (the design sells)

Shop page, category, product page, cart. Brand and product at once: it must feel like the maker and let people find and buy fast.
Analogy: a good market stall. The goods are out front, under good light, price tags readable, and the stall still looks like its owner.

## The goods are the hero
- Product images carry the page: large, the material visible (grain, weave, finish, texture). On a list card, the image fills most of the card.
- Featured collection: its pieces big in the hero, never small objects floating in an empty band. Check at 390 px: no large empty area.
- Real or sourced photos first (`needs/create.md`). Drawn or generated stand-ins must still read as the real object at card size.
- Handmade, unique or variable goods: say it on the card and show it (2-3 views, "each piece differs" next to the image).

## Character comes from the maker
- Type, palette and copy come from the trade and the place: the label on the bag, the maker's stamp, the market sign. A craft shop may well want a serif; a sneaker drop may not.
- Look for the trade's own details: a maker's mark, material names, batch or season, origin. One of them becomes the signature.
- Lane and font rules: `types/brand.md`. The goods still win over the decor.

## List page (category, shop)
- Card: image, name, price, the key attribute apart from the name (size, material, capacity), variations on one card (swatches + count), stock when low.
- Price and action pinned to the bottom of the card, aligned across a row even when a name wraps (grid rows or `subgrid`, not margins). Card facts at 14 px minimum.
- The first row shows the range (types, colors, prices). A featured collection already has its hero: in the grid it gets a badge, not the first 6-9 places.
- Filters: every attribute shown on cards is filterable; several values per filter (checkboxes); the number of matching products next to each option ("Linen (12)"); a price range matching the real range.
- Applied filters: removable chips above the list, one by one, plus "clear all".
- No result: say which filter to remove, with a button that does it.
- Sort: price (both ways), newest, best sellers when real.
- Desktop: sidebar filters for many facets, a top bar for 3-4 only. Mobile: a sticky "Filtrer" button, filters in their own sheet, a "Voir 12 produits" button to apply.
- Result count visible; "Load more" over endless scroll; back from a product returns to the same place.
- Filter and sort state in the URL.

## Trust and practical info
- Shipping cost and delay, returns, payment, packing for fragile goods: visible on the list page (thin band or near the cart), not only in the footer.
- Breadcrumb on category and product pages.
- This is shop policy, not proof. Missing from the brief: write a plausible value and list it as "to confirm" in the report (`core.md`). Reviews, ratings, client logos and sales figures stay forbidden unless given.

## Product page
- Gallery first (3+ views, one in use, one for scale); price, variant choice and "add to cart" visible without scrolling on mobile.
- What it is made of, size, care, delay, all as short facts, then the story.

## Cart
- Always reachable, count visible; adding confirms in place (no page change, no modal by default).

## Checks
- `node scripts/check.mjs <src> --shop`: a sort control exists.
- Screenshots: filter options show their counts; a card row where one name wraps; a filter combination with zero results; the mobile filter sheet open.

Sources: Baymard Institute, product list and filtering research (benchmark updated 09/2025, filter UI guide 04/2026).
