# Need: create

A new screen, page, feature or site. Analogy: an architect gets the plan signed before pouring concrete.
Thinking first: most generated UIs fail from skipped thinking, not bad code.

## 0. How much to invent
- Extending an existing surface: inherit its world; solve only purpose, content, states and the join.
- New surface inside an established world: keep the system fixed; explore 2-3 materially different structures.
- New or replacement world: full direction work (steps 1-3).
- Project stack: use the framework, component library and icon set already there.
- Never a second framework or icon set; never write into `dist/` or `build/`.
- Empty folder: ask once (default: Astro for brand, the app's framework for product, one `index.html` for a demo).

## 1. Brief (no code, no design decision yet)
- Read the design memory (`memory.md`), `CLAUDE.md`, the code. Ask only what is missing: 2-3 questions, one round by default.
- State the obvious answer and ask to confirm ("This reads as Restrained, confirm?"), never a menu with an escape hatch.
- Purpose: the problem, who exactly (role, context, frequency), their state of mind, what success looks like.
- Content: what is shown or collected, realistic ranges (0, typical, 500 items), edge cases, real images needed.
- Scope: fidelity (sketch to production), breadth (screen, flow, surface), interactivity.
- Constraints and anti-goals: what this must NOT be.

## 2. Direction in 5 lines
Write it into the project's design memory (where: `memory.md`; no project folder, e.g. a demo: in the report); show it before coding.
- Product: for whom, what it does.
- Character: 2-3 concrete words. Banned: clean, modern, sleek, minimal, premium.
- World: the material, place or object the product lives in.
- Rich moments: 1-2. One rich zone per screen (rendered object, crafted chart, image of the product's world); the rest calm.
- Signature: one thing from this trade that does a job on the screen: it shows the state, the order, the size or the way in (a theatre's seating plan that is also the price list). On the first screen, impossible to move to another product. It never takes the place of the main answer and its action: those are read first.
- Three candidates for the signature before choosing. The first one that came is kept only if it beats the other two.

Then:
- Scene sentence: who, where, under what light, in what mood. Add detail until it forces light or dark.
- "Dashboard" decides nothing; "on-call engineer reading an alert at 2 a.m. in the dark" decides.
- Color strategy: Restrained, Tinted, Full palette or Drenched (doses in `reference/color.md`).
- 2-3 named anchors: real products, brands, objects. Not adjectives.
- Palette: three candidates, compared as small first screens, not as swatches; doses in `reference/color.md`.
- Plan: 4-6 colors with their role, fonts, a layout sketch per screen or section.
- Per screen, before the sketch: what matters most, what belongs together, what can wait. Skipped = a list dressed up as a UI.

## 3. Tests before building
- Swap: put another product's name on the plan. Still fits? Push copy, visual, signature.
- Neighbor: would a similar request ("same for a dentist instead of a lawyer") give the same plan? Then it is a template.
- Reflex: theme and palette guessable from the industry alone ("finance = navy and gold")? Rework scene and strategy.
- Literal symbol: the trade's own sign, tool or material used as ornament or theme (a texture, an icon, a pun) = trap, everyone thinks of it first. The same object put to work, carrying real information, is often the best signature: keep it.
- Tomorrow: how would someone describe this page the day after, in one sentence? "The green one, very clean" = no signature yet. The answer is an idea, a photo, a sentence or a form, never "the bright yellow one": loud color is not a signature.
- Skeleton: write the list of sections with their form. Default list (title left and photo right, three short points, heading left with a ruled list right, quoted objections, colored closing band)? At least two sections take their form from their content instead: a route, a day, a scale, a plan, a comparison.
- One level deeper: aesthetic family guessable from "industry + what it should not be"? Same trap. Catalog: `real-choices.md`.

## 4. Visual direction (gate)
- Look clear from the brief: build an HTML mockup directly.
- Look genuinely open (new brand, landing): 2-3 direction images.
- They differ in hierarchy, density, type voice or color strategy, not only palette.
- HTML tracks instead of images (the look depends on motion, scroll, theme, or the user wants to click through): 2-3 pages, one per track, on shared files (tokens, header, data, theme) so only the idea differs. A track bar on every page keeps the query string. Review params: `?theme=`, `?motion=off`, `?at=<section id>` (scrolls there). Shared online: hidden folder, `noindex`, removed once chosen.
- One image per section for a site, one per screen for mobile; same palette, type and radii across the set.
- A detail to study = a new image, never a crop.
- Small change on an existing screen: no images; rebuild the current screen as it is.
- Stop. The user picks or corrects. Nobody to pick (user away, subagent): skip the images and build the HTML mockup; images you prompt yourself only echo the plan already in mind.
- `core.md` bans win over any mockup: drop the banned detail, note the gap.
- The approved mockup is a contract: its hero, motifs, imagery, nav and density must be in the build.

## 5. Image to code (when the direction is an image)
Read each image like a spec before coding:
- Text: every heading, CTA, nav item, price. Unreadable = generate a closer image.
- Type: size and weight ratios, line count, leading, tracking, serif or sans.
- Spacing logic: heading to sub, text to buttons, between cards, section padding.
- Components: size, shape, radius, filled or outline, primary vs secondary, separators, shadows.
- Color: background, panels, accent, text levels, borders, image tint.
- Build "faithful to", not "inspired by": same section order, rhythm, text/image balance.
- No drift back to templates, tightened spacing, flattened type or re-nested boxes.

## 6. Build to production
Build in passes: structure, visual system, states, motion and media, responsive.
- Real content; no placeholder, dead link, fake control or invented proof (`core.md`).
- Subjects with people, animals, places, food or objects: real photos first, large on the first screen, the subject alive and facing us or in action, good light. A dull or clinical photo is worse than another subject: keep searching. A drawing only when the brief asks or the search returned no usable photo of the subject at all.
- Choosing on the sheet: this ranks the photos, it never rejects them all. The best real photo with a living subject beats any drawing, even if it is not perfect: crop it, place it large. Warmth before accuracy. Eyes or face visible, a gesture or expression people smile at, natural light, clean background; someone in full action seen from the side or behind is fine. Last in the ranking: the back of a head, a stiff profile, a ruin or a mess, a loud accessory or a logo that catches the eye first. Several photos side by side share light and tone.
- Placing several photos: one leads, at least twice the area of any other; the rest are smaller, of different sizes or starting at different heights. Never a row of equal narrow strips, even when the subjects are equal in rank: the names carry the equality, not the frames. Each frame follows its photo: the whole head and some air around the subject, no crop that leaves only a slice. On a phone the lead photo keeps the full width.
- The photo stays as bright as it was taken: no dark veil, no dimming to make a feature readable. Point things out on top of it (line, ring, number, label); text goes beside it, or on a naturally calm area.
- Sourcing: `node <this skill's folder>/scripts/photos.mjs "<search>" "<search 2>" --out <temporary folder>` puts free photos on one numbered sheet, `--get` downloads the chosen ones and gives the credit line. One search per command, two kinds of words: the scene ("dog veterinarian") and the plain noun ("dog"), which opens the lists kept by photographers. ★ = a photo they picked for its quality: look at those first, but the fit with the place still decides. `--width 1920` for a photo that fills a desktop screen. Service busy or refusing = not a round: build the rest with the photo's place kept, search again later, at least twice. Two rounds at most; nothing usable = change the subject of the photo once, then draw or show the product, and list the missing photo in the report. Never write your own image scraper.
- An illustration standing in for a photo that is the proof (a defect, a dish, a place) weakens it: use a photo there, or change what the proof is.
- Semantic HTML, every state from `core.md`, keyboard paths, no hover-only feature.
- Hero: one focal point, title on 1-3 lines, no chips, fake stats or tiny logos.
- On a small laptop and on a phone (390 × 844) the first screen shows title, support text, CTA and at least the start of the visual.
- Few strong containers; alignment and space do the rest. Cards in a row: actions pinned to the bottom, lists start level (`needs/refine.md` pass 9).
- Pull in only what the plan needs: `reference/typography.md`, `space-layout.md`, `color.md`, `interaction.md`, `ux-writing.md`; first run: `onboard.md`; rich moments: `delight.md`; real data and failures: `harden.md`.
- Animation: `needs/motion.md`.
- Project build passes, no console error, no layout shift.

## 7. Look, fix, present
- Screenshots (router, "Deliver"), read back. Long pages: section by section.
- Honest critique against the brief, the mockup and `real-choices.md`. Fix real defects only; "first pass clean" is valid.
- Present: main state, viewports checked, fixes made, key states, deviations from the mockup, known limits.
- Ask what works and what does not.
