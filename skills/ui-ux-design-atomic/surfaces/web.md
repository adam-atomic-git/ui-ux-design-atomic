# Surface: web (site or web app in a browser)

Analogy: one stage, many theatres; the set has to work from the front row and from the balcony.
Mobile browser specifics: also `surfaces/mobile.md`. Page speed: `reference/performance.md`.

## Layout across sizes
- Mobile first: base styles for small screens, `min-width` queries add complexity.
- Breakpoints come from the content: widen until it breaks, add one there. Usually 2-3 (around 640, 768, 1024 px).
- `clamp()` for fluid spacing and brand headings; container queries when a component lives in places of different widths.
- Desktop: a max content width (prose 65-75 characters per line); never stretch to a 4K screen.
- Desktop adds, never hides: more columns, visible side navigation, hover details, shortcuts. Same information architecture on every size.
- Navigation in stages: menu button + drawer on phone, compact bar on tablet, full labels on desktop.
- Main action is a call or a booking (trade, emergency, local shop): it stays in the header at every size, the phone number or a labelled call button in outline (the page keeps its one filled primary), never only inside the menu.
- Wide tables on small screens: stacked cards (`data-label`) or a horizontal scroll inside the table frame, never the page.
- Collapsible secondary content: `<details>` / `<summary>`.
- Tablet: two columns, list + detail.

## Input, not screen size
- Hover effects only under `@media (hover: hover) and (pointer: fine)`; touch fires hover on tap.
- Coarse pointer: larger padding on controls.
- Nothing only on hover: touch users must reach it too.
- Desktop power: keyboard shortcuts, right-click menus, drag and drop, multi-select with Shift / Cmd, when the product needs them.

## Images
- `srcset` with width descriptors and an honest `sizes`; `<picture>` when the crop changes, not only the size.
- Width and height on every `<img>` (no layout shift).
- Lazy-load below the fold; never the hero.

## Browser details
- Viewport height: `100dvh` (or `svh`), not `100vh`, which hides content under mobile browser bars.
- `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference`.
- `font-display: swap` or `optional`; preload the one font the first screen needs.

## Light and dark
A site with a dark theme ships both, wired like this (visual rules: `reference/color.md` § Dark theme):
- Default follows the system (`prefers-color-scheme`), and keeps following it live (`matchMedia(...).addEventListener('change')`) while the user has not chosen.
- A theme button (44 px, `aria-label` names the theme it switches to). Its choice is saved (`localStorage`) and set on `<html data-theme>` before first paint (inline script in `<head>`, no flash).
- Choosing the theme the system already gives = back to "follow the system": clear the saved choice. Otherwise the site stays stuck after the user changes their system.
- CSS: one line per color, both themes side by side, so none is forgotten:
  ```css
  :root { color-scheme: light dark; --color-bg: light-dark(#faf8f5, #171412); }
  [data-theme=light] { color-scheme: light; }
  [data-theme=dark] { color-scheme: dark; }
  ```
  `color-scheme` does the switch; form controls and scrollbars follow. A block shown in the other theme only needs its own `color-scheme`.
- `light-dark()` takes colors only (inside a shadow or gradient: one per color, not the whole value). Chrome 123, Firefox 120, Safari 17.5 (2024). Older browsers to support: tokens under `:root` + `[data-theme=dark]` + `@media (prefers-color-scheme: dark) { :root:not([data-theme=light]) }`.
- Anything drawn in JS (canvas, charts, SVG built in code) reads its colors from CSS tokens and redraws on a `themechange` event fired at each switch; never a hard-coded color.
- Review: `?theme=light|dark` forces a theme without saving it, for screenshots and links.
- Check: screenshots of both themes, plus a system switch with no saved choice.

## Check
- Screenshots at 1440, 768, 390 and 320 in a real browser.
- `document.documentElement.scrollWidth <= innerWidth` at every size.
- Safari and Chrome at least; blur and filters on Safari.
- DevTools emulation misses touch, real CPU and the keyboard covering the page: one real phone before calling it done.
