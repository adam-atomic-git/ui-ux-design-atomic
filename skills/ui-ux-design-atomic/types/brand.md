# Type: brand (the design is the product)

Landing, brand site, portfolio, campaign, about page, long read. The visitor's impression is what is being made.
Analogy: a shop window. Nobody buys from a window that looks like the one next door.

## The bar
- Test: could someone say "an AI made this" at a glance? Then it failed. Aim for "how was this made?".
- Name the aesthetic lane before choosing (a type foundry specimen, a Swiss grid, an acid maximalist poster). Do not drift into another lane.
- Competitor sentence: describe the page the way a competitor would describe theirs. Fits the average page of the category? Restart.
- Same stance (communicate, not transact), very different looks: a hotel, a dev tool and a band do not share a template.
- Vary across projects: never carry a look over from the last project by habit. The trade still decides: a bookbinder may get a serif even if the last site had one.

## Local shop or trade (no online sales)
- The page exists to make people call, message or come by: that action stays in the header at every size (`surfaces/web.md`).
- Address, opening hours (open now or next opening), map link and how to order: one tap from the first screen.
- No checkout, cart or fake order form without a server: a form may prepare the text message or e-mail, if its button says so ("Write the e-mail", not "Book") and the phone number or address stands beside it. It is a weak ending: name it in the report as the first thing to connect.

## Type
1. Three concrete voice words, physical-object words ("warm, mechanical, opinionated"), not "modern" or "elegant".
2. Write the three fonts you would pick by reflex. Any on the reflex list below: reject.
3. Browse a real catalog (Google Fonts, Pangram Pangram, Future Fonts, Klim, ABC Dinamo, Velvetyne) for the brand as an object: a museum caption, a diner receipt, a concert poster.
4. Final pick equals the reflex: start over.
5. Fit beats novelty: a font that feels foreign to the trade (a tech grotesque for a cabinetmaker) fails even if it is off the reflex list. Many serifs are off it.

- Reflex list (new choices only): Fraunces, Newsreader, Lora, Crimson, Playfair Display, Cormorant, Syne, IBM Plex, Space Mono, Space Grotesk, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans, Instrument Serif.
- Inter: a good font, only too common. Never the first proposal; it can come later as one option, with its reason (neutral voice, many weights, very legible small). Asked for, or already the brand's font: use it, no remark.
- Saturated lane: editorial-magazine (italic display serif, small mono labels, ruled columns, no imagery). Only for a brief that is truly a magazine.
- An existing brand keeps its fonts and lane: these lists are for new choices.
- One family with strong weight and size contrast beats a timid display + body pair. Two families only when the voice needs it.
- Weight comes from the chosen font, never 800-900 by reflex.
- Headlines at the font's normal width: character comes from the letter shapes. Condensed (a condensed family, `font-stretch` or `wdth` under 100) only when the trade speaks in posters (sport, concerts, press), never to make a long headline fit: cut words or lower the size.
- Fluid headings with `clamp()`, ratio ≥ 1.25 between steps. Light text on dark: line-height +0.05 to 0.1.
- No mono as a costume for "technical"; no all-caps body text.

## Color
- Tinted by default: character comes from photo, type and words first, color second. Doses: `reference/color.md`.
- Calm is not bland. A pale page + a neutral sans + a small button = nobody remembers it. Keep at least two of these: a headline font with a recognizable shape that fits the trade, a large warm photo, a softly tinted area that holds one block, a headline only this place could say.
- First screen background: light by default, above all with warm photos, which already bring the color. Deep (dark green, navy, brown) only when the place is really lived in low light (a cinema, a cocktail bar, a planetarium) or the existing brand is dark. A late opening hour or a serious subject is not a reason.
- Name a real reference for the strategy (a brand, a shop front, a printed object) and take its dose, not only its hue.
- When a cultural palette is the obvious pull (red and gold for a Chinese restaurant), reach past it; let type, images and copy carry the culture.

## Layout
- Either asymmetric with intent, or a strict visible grid as the voice. The failure is the middle: a generic centered stack.
- Left-aligned by default; one dominant idea per screen; generous gaps between sections, tight inside groups.
- Cards only when they are the right tool: `repeat(auto-fit, minmax(280px, 1fr))`.
- Sections may each have their own visual world if the story asks: consistent voice beats identical treatment.

## Imagery
- A brief that implies images (food, hotel, travel, fashion, product, place) ships images. Zero images is a bug. Sourcing rules: `needs/create.md` §6.
- One decisive image beats five average ones. Search for the brand's object ("hand-cut pasta on a scratched wooden table", not "Italian food").
- Alt text in the brand's voice.
- Product screenshots, data visuals, SVG or canvas scenes count as imagery; a page carried by type alone usually fails.

## Motion
- One orchestrated entrance can be part of the voice; a tech-minimal brand may skip it entirely. Values: `needs/motion.md`, read only when the page has motion beyond hover and focus.

## Brand bans (on top of `core.md`)
- Big rounded icon tiles above every heading.
- The same tiny tracked uppercase label above every section.
- Average layout, average words, no strong image: safe is invisible. Fix those, not the volume of the color.

## Reading (docs, long articles)
- The text is the product: line length 65-75 characters, comfortable leading, clear heading levels, a visible place in the document (table of contents, progress).
- Quiet palette, no motion while reading. Typography rules: `reference/typography.md`.

## Experience (gallery, portfolio, showcase)
- The work is the hero: large media, minimal chrome, the interface steps back.
- One signature interaction is allowed; it must never slow access to the work.
