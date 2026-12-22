# Type: product (the design serves a task)

App, dashboard, settings, admin, data table, tool, anything behind a login. The user is busy doing something else.
Analogy: a good kitchen knife. You notice the cut, not the knife.

## The bar
- Test: would someone fluent in the best tools of the category (Linear, Figma, Notion, Raycast, Stripe) trust this screen, or stop at every slightly odd control?
- The failure here is strangeness without purpose: over-decorated buttons, mismatched controls, motion everywhere, display fonts on labels.
- Familiar is a feature. The interface disappears into the task.

## Work tool or personal app
Ask first: is it a work tool used for hours, or a personal app opened for a few seconds, for the person's own life (commute, money, health, habits)?
- Work tool: everything in this file applies as written.
- Pro tool glanced at for 30 seconds (a freelancer's morning check): personal-app rules for its home screen, work-tool rules for its lists and forms.
- Personal app: the bar is the person's moment, not Linear. Familiar controls stay; character comes back:
  - It speaks to the person: their name, their day, their next step, in their words.
  - The one answer they open it for (when, how much, what next) is the biggest thing on the screen.
  - Options in a list say why each one fits this person (on their way, minutes of detour, distance, match) and are sorted by it; the header names the order when it is not the obvious one (time, name). Show only options the person can actually take now. Times shown in that list never run backwards: if the fit order would scramble them, sort by time and keep the fit on each row. Scarcity (last seat, last unit) gets a word or color of its own.
  - What they gain is shown in their own units, compared to something people already count in (last month, a goal), not an odd reference (a precise date), never a bare total.
  - The answer, its detail and its button sit together in one block that stands out from the page: a light tint of the accent (chroma 0.03-0.06), generous padding, one full-width primary button. Everything else stays on the plain page, visibly quieter. Without that block the screen is a flat list; with two of them nothing leads.
  - Never a full bright or dark colored block. Color goes to that block, the primary action and state (`reference/color.md`).
  - The world is the person's life around the task. An object they already use for it may carry the information (Literal symbol test, `needs/create.md`); as decoration it stays out.

## Daily habit (an app meant to be opened every day)
Sources: Mobbin, study of 859 streak designs (Dec. 2026); Smashing Magazine, streak system (Feb. 2026); Duolingo blog, streak (2022).
- The daily action is as small as possible: one tap from the home screen, the rest optional.
- Progress is visible and concrete (a grid of days that fills, a ring), never a bare counter.
- A missed day looks repairable, never a red cross or an empty hole; no hard reset to zero after one miss: count days done over a period, or allow a pause day.
- A reminder helps, it never nags: one per day at most, the time chosen by the person, the text says what to do in one tap, never guilt.
- Something comes back from the past (a win from a month ago, the first week compared): a reason to open beyond the streak.
- Milestones (first week, first month) get a moment; ordinary days get only the state feedback.

## Type
- System fonts are legitimate; one well-tuned sans often carries everything (headings, labels, data).
- Fixed rem scale, not fluid. Work tool: ratio 1.125-1.2 between steps. Personal app: the hero answer at least 3× body size, the rest on a 1.25+ ratio; a flat scale there hides the answer.
- Prose still 65-75 characters per line; tables and dense panels can run wider.

## Color
- Work tools: Restrained by default, tinted neutrals, one accent. One screen can earn more (a report carried by one category color, a welcome screen).
- Accent only for the primary action, the current selection and state. Never on inactive things.
- Neutral does not mean flat: one zone per screen leads (what needs a decision now), set apart by a light tint, a larger title or number, and the only filled button.
- Status color is for exceptions. More than about a third of the rows colored = nothing stands out: keep color for the worst state, write the others in plain text. A state is shown once per row, and never repeated in a second colored widget beside the list.
- A second neutral layer for sidebars, toolbars and panels, slightly warmer or cooler than the content.
- One named color per state (hover, focus, active, disabled, selected, loading, error, warning, success, info), the same everywhere.

## Layout
- Structure before style: the screen is a stack of named sections. Each section title (17-20 px) says what it holds; an item with no section above it must explain at a glance why it is there, else it moves under one or goes. Blur test: the sections still read as separate blocks.
- Two space levels only: 8-12 px inside a section, 24-32 px between sections (or one card per section). Everything at the same distance = no structure.
- List rows share one template: what (title, one sub-line) on the left, state or amount on the right, aligned from row to row; the row tap opens the detail. Row actions follow `core.md` § Action hierarchy (tertiary, or inside the detail).
- Predictable grids and standard patterns (top bar, side navigation, tabs, breadcrumbs, command palette): users move faster when the structure is expected.
- What is under way and could go wrong (late, due today, waiting for someone) stays visible without a click, with its date, its amount and its next action; the late one comes first and is marked.
- Nothing is unfolded on arrival: the screen opens on the list and the pending work. A detail opens on click, holds only what helps decide or act, and never pushes the list off the screen.
- Density is allowed when users need it: many rows, many labels. On a phone, a working list shows at least 4 rows on the first screen: one or two lines per row, the rest in the detail; filters and search folded into one line.
- Responsive changes the structure (sidebar collapses, table adapts, columns drop), not the font size.

## Components
- Every control ships all its states (`core.md`); none half-done.
- An action on a group (mark both, order all) never removes the action on one item; the two are far enough apart not to be confused.
- Same shape, same control vocabulary, same icons on every screen. Building one: `needs/component.md`.
- Empty states teach the next step; loading is a skeleton of the real layout.

## Motion
- State, feedback, loading, reveal; nothing else. No page-load sequence. Values: `needs/motion.md`.

## Product bans (on top of `core.md`)
- Decorative motion.
- Two looks for the same action on two screens. Its rank may change per screen (primary here, secondary there, `core.md`); its label, icon and shape stay.
- Display fonts in labels, buttons or data.
- Reinventing standard controls for flavor.
- Saturated color on inactive elements.

## Data views
- Gauges, pips, dots: same scale on every row (the total), filled means what the label says, the label in words beside it. Needs a legend = wrong gauge.
- Numbers right-aligned in tables, tabular figures, units in the header, not in every cell.
- Charts and stat cards: the tics to avoid are in `real-choices.md`; the `dataviz` skill when installed.
