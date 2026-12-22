# Reference: interaction

Pulled in by `create`, `refine` (states pass) and `component`. Focus ring and target minimums: `core.md`. Motion values: `needs/motion.md`.
Analogy: a lift button; it lights up when pressed, says when it is coming, and lets you change your mind.

## Eight states for every control
| State | When | Look |
|---|---|---|
| Default | at rest | base |
| Hover | pointer only | slight shift of color or fill |
| Focus | keyboard | visible ring (`core.md`) |
| Active | being pressed | pressed in, darker |
| Disabled | not usable | dimmed, no pointer, reason nearby if unclear |
| Loading | working | spinner in place or skeleton |
| Error | invalid | border + icon + message |
| Success | done | check, confirmation |
- Hover and focus are different states: design both. Keyboard users never see hover.
- Focus ring the same on every element.

## Forms
- Select: `appearance: none` and a drawn arrow 12-16 px from the right edge, right padding ≥ 40 px so text never runs under it; the native arrow sits on the edge on phones.
- Placeholder is not a label: it vanishes on typing. Format hints go under the label; a placeholder, if any, is a real example ("06 12 34 56 78"), never an instruction ("Type here").
- Up to ~6 options, one choice: radio buttons or a segmented control, all visible (USWDS: radios under 7 items; Baymard: dropdowns poor under 5). Several choices: checkboxes or chips that stay visible, never a multi-select dropdown. Dropdown only for long familiar lists (country) or a rarely changed default.
- A field label can be the question the person answers ("Which day suits you?") when a noun alone is ambiguous.
- Validate on blur, not on every keystroke (password strength is the exception).
- Error below the field, linked with `aria-describedby`; work typed is never lost.
- Instructions before the field; say why a non-obvious field is asked.

## Loading
- Skeleton of the real layout beats a spinner.
- Spinner inside the button that was pressed; the button keeps its width.
- Long waits: progress and a cancel; wording in `reference/ux-writing.md`.
- Optimistic updates for low-stakes actions only (`needs/motion.md`).

## Destructive actions: undo before confirm
- Remove at once, show an undo toast, delete for real when it expires. People click through confirmations without reading.
- Never the same weight as the main action beside it: quieter style, set apart, or in a menu. A tired thumb hits the bigger target.
- Confirm only for the truly irreversible (account deletion), costly, or batch actions. Copy for it: `reference/ux-writing.md`.

## Overlays
- Modal: native `<dialog>` with `showModal()` (focus trap and Escape built in), or `inert` on everything behind it.
- Tooltips, menus, non-modal panels: the `popover` attribute (top layer, light dismiss, no z-index fight).
- Icon-only buttons: a label is better; if none, a tooltip on hover and focus with the action in 1-2 words (Carbon, NN/g) and its shortcut if any, after a short delay (~500 ms) so it does not flash while the pointer passes.
- Most common dropdown bug: `position: absolute` inside a parent with `overflow: hidden` or `auto` → clipped. Escape it with `popover`, a portal (React `createPortal`, Vue `<Teleport>`), or `position: fixed` placed from the trigger's `getBoundingClientRect()`.
- CSS anchor positioning (`anchor-name`, `position-anchor`, `@position-try` to flip) tethers without JS. Baseline newly available since January 2026 (MDN, checked 19/12/2026): older browsers lack it, so keep a fallback.
- Near the viewport edge: flip above, or align to the trigger's other side.

## Keyboard
- Groups (tabs, menu items, radios): roving tabindex. One item has `tabindex="0"`, arrows move it, Tab leaves the group.
- Skip link to the main content, visible on focus.
- Shortcuts shown next to their command (menu, tooltip), never only in docs.

## Gestures
- Invisible by nature: hint (an item peeking from the edge, a first-use hint) and always a visible alternative (a menu with "Delete").
- Drag physics: `needs/component.md`.

## Check
- Tab through the whole screen: order logical, ring always visible, nothing trapped except open modals.
- Each control seen in its 8 states; every overlay tested inside a scrolling parent.
