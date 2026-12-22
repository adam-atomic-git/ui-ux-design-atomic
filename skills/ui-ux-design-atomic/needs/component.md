# Need: component

Build or fix one component (carousel, menu, tabs, tooltip, toast, drawer, form control). Analogy: a good door handle; nobody thinks about it because it works the way the hand expects.
Redoing a component that already exists: start with the decision list in `needs/refine.md`.

## 1. Before building
- Use what the project has: its component library, its tokens, its icon set. A one-off copy of a shared component is a defect.
- Same job, same look on every screen. Two different "save" buttons = one is wrong.
- Standard affordances stay standard (scrollbars, selects, modals, form controls). Invent only where the product needs it.
- Every state from `core.md`, plus the component's own: open, closed, dragging, selected, overflow (long text, 0 items, 500 items).
- Keyboard and screen reader path written before styling: role, name, focus order, Escape, arrows where expected.
- Motion values: `needs/motion.md`.

## 2. Carousel, slider, scrolling row
- Native scroll first: `overflow-x: auto`, `scroll-snap-type: x mandatory`, `scroll-snap-align: start`, `overscroll-behavior-x: contain`.
- On mobile, slides at ~86-88 % width: the start of the next one says "this scrolls".
- Position dots under the track; the active one stretches into a pill. Arrows on desktop only, disabled at both ends.
- Keyboard: track focusable (`tabindex="0"`, `role="region"`, `aria-label`), ← → move one slide.
- Animated arrow scroll: turn snap off while animating, back on after. Reduced motion: jump.
- When to use one on mobile: cards of the same kind (quotes, projects, images). Lists, tables and diagrams stay in a column.
- Never "2 on a row + 1 alone": three items go together (column, row of three, or slider).

### Clipped shadows (the recurring bug)
- `overflow-x: auto` forces `overflow-y` to clip: card shadows get cut, at rest and on hover.
- Fix on every scroll container holding shadowed boxes: padding the size of the shadow, cancelled by the same negative margin.
  ```css
  .track {
    --room-t: 16px; --room-b: 72px;
    padding: var(--room-t) var(--gutter) var(--room-b);
    margin: calc(var(--keep-top, 0px) - var(--room-t)) calc(-1 * var(--gutter)) calc(-1 * var(--room-b));
    scroll-padding-inline: var(--gutter);
  }
  ```
- `--room-b` ≥ the lowest shadow reach (offset + blur), hover shadow included; `--room-t` ≥ top reach + hover lift.
- The negative margin replaces the container's own top margin: pass it back through `--keep-top`.
- Never `position: relative` on the track to bring it forward: its padding would eat clicks below.
- Track inside a one-column grid pushes the page wider: parent gets `grid-template-columns: minmax(0, 1fr)`.

## 3. Mobile menu that pushes the page
- The page slides aside, shrinks and rounds its corners; the menu sits fixed behind it.
- Long pages: pin the page shell first (`position: fixed; inset: 0`, inner content shifted by `-scrollY`), then animate. A transform on an ancestor breaks every `position: fixed` inside it.
- Closed state: `transform: none`, never `scale(1)` (still breaks fixed and sticky).
- On close: unpin, restore scroll with `behavior: 'instant'`.
- While open: `inert` on the page and header, a transparent scrim closes on tap, focus to the first link, back to the button on close; Escape closes; resizing past the breakpoint closes.
- Menu `visibility: hidden` while closed, so its links leave the tab order.
- Same-page anchor links: prevent default, close, then scroll after the close animation.

## 4. Small patterns
- Tooltip: short delay on the first one; the next ones in the row open instantly. Never the only place important information lives.
- Tabs: active indicator slides; for a clean color change, duplicate the tab list in the active style and clip it to the active tab with `clip-path`.
- Hold to confirm a destructive action: overlay fills with `clip-path: inset(0 100% 0 0)` → `inset(0)`, 2 s linear; snaps back on release.
- Before / after image: two stacked images, the top one clipped at the drag position.
- Expand and collapse: `<details>` or `grid-template-rows`; icon rotates with the panel.

## 5. Drag and gestures
- Dismiss on a quick flick: velocity (distance / time) above ~0.11 px/ms dismisses, whatever the distance.
- Past a boundary: increasing friction, never a hard stop.
- Pointer capture once dragging starts; ignore extra touch points mid-drag.
- Swipe-to-dismiss leaves the way it came in.

## 6. Check
- Every state rendered once (screenshot or story), keyboard path walked, 320 px wide.
- Scroll containers: shadows fade smoothly to the background, no cut edge; `scrollWidth <= innerWidth`.
- Gap above the first card unchanged after the shadow fix.
