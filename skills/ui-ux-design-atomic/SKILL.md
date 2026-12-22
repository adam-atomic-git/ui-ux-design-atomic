---
name: ui-ux-design-atomic
description: "Design any interface (website, web app, mobile, Mac app): create, redesign, make premium, polish, critique, component (carousel, slider, mobile menu, Liquid Glass), motion, image to code. Routes by surface, type and need on a shared floor. Triggers: design, mockup, maquette, redesign, premium, UI review, landing, dashboard, « inspire-toi », « garde ça »."
---

# UI/UX design atomic: router

Analogy: a hospital triage desk. Three questions send you to the right ward; every ward shares the same hygiene rules (`core.md`). Read only the files the answers point to.

## 1. Read what exists
- Project notes (`CLAUDE.md`, design memory, design refs), theme and tokens in the code, a screenshot of the current state.
- The project's design memory (`DESIGN.md`, where it lives: `memory.md`) holds its direction and validated choices: they win over this skill's defaults.
- The brief wins: a style, era, font or palette the user asked for is respected, even if this skill would avoid it.

## 2. Three questions
Answer each from the request and the project first. Ask only what is still missing, all in one message.
Nobody to answer (subagent, user away): take the obvious answer, note the question in the report, go on. This holds for every "ask" or "stop" in this tree.

| Question | Answers | File |
|---|---|---|
| Surface | website, web app, mobile (web or native), Mac app | `surfaces/web.md`, `mobile.md`, `mac.md` |
| Type | brand (the design is the product: landing, portfolio, local shop or trade without online sales), commerce (the design sells: shop, product page, cart) or product (the design serves: work tool, dashboard, or personal app) | `types/brand.md`, `types/commerce.md`, `types/product.md` |
| Need | create, refine (redesign, polish), critique, component, motion, design system | `needs/<need>.md` |

- Reading (docs, articles) and experience (gallery, portfolio) are cases inside `types/`.
- Design system need: use the `design-system-atomic` skill (separate skill).
- Vague request ("make it premium", "it looks off"): offer 2 or 3 paths, recommended first, one line each. On an existing screen the default is refine.

## 3. Load, in this order
1. `core.md`: always.
2. One surface, one type, one need. A second need only if the request clearly has two.
3. `reference/<topic>.md` only when a need file points to it.
4. Private layer: if `private/INDEX.md` exists, read it. It wins over the trunk on its own topics only.

## 4. Deliver
- Show the direction or plan before large work; small fixes go straight in.
- Code check, before your final message, every turn that touched interface files (HTML, CSS, JSX/TSX, Vue, Svelte, Astro, JS); nothing runs it for you: `node <this skill's folder>/scripts/check.mjs <files touched>` (in git: `git diff --name-only` plus new files). It finds floor defects, autopilot looks, French typography; `--strict` blocks. Fix or justify each line (`design-check-ignore` + why). Report the command and its result; not run = say why.
- Walk the brief line by line: each requested item is visible and usable (a featured collection gets its own filter, a promised action its button). Sample data tells one coherent story (same day, times that follow, totals that add up) and is plausible in the real world (a ratio per km, per hour or per person checked once).
- Check it as the user will see it: `node <this skill's folder>/scripts/look.mjs <url or file> --out <folder outside the project>` (`--theme both` if the design has a dark theme; `--help` for the rest). It takes the screenshots (1440, 768, 390, 320) and one sheet of every control at rest, under the mouse and with keyboard focus (plus one for the narrowest phone, keyboard only); it lists what Tab never reaches and focus that shows nothing. Open the images: the script sees that something changes, not that it looks right.
- Playwright missing: ask before installing it in the user's project (a temporary folder works: run the script from there). No browser possible, or a native app: screenshots by the platform's means, and say what was not checked.
- Then by hand: open menus and dialogs, worst data from `reference/harden.md`.
- Fresh eyes (big work: redesign, sales page, a series of screens): whoever knows your reasons finds excuses. If your tool can start a subagent with no context, give it only the brief, the screenshots, `real-choices.md` and the user's taste file, never the code or your reasons; ask "list what looks amateur or generated, worst first". No subagent: do it yourself as a separate pass, screenshots and `real-choices.md` only, before reopening the code.
- 3 rounds of retouching with no clear progress: stop, get fresh eyes.
- Never hide a defect to pass a check (`overflow-x: hidden` over an overflow, a lower contrast threshold): fix the cause.

## 5. Close
- The user corrected something, or says "remember this": `learn-from-session.md` turns the corrections into rules, proposed then written on approval.

## Rules of this tree
- One rule lives in one file. Before adding a rule, grep the tree; merge, never duplicate.
- Router stays a router: no design rules here.
