# Need: motion

Add, fix or review animation. Analogy: a good waiter moves only when it helps the meal; you notice the service, not the steps.
Reduced motion rules live in `core.md`.

## 1. Should it move at all?
| How often the user sees it | Decision |
|---|---|
| 100+ times a day (shortcut, command palette) | No animation |
| Tens of times a day (hover, list navigation) | Remove or cut hard |
| Occasional (modal, drawer, toast) | Standard animation |
| Rare (onboarding, success, first run) | Room for delight |

- Never animate a keyboard-triggered action.
- Each animation says a relation: where it came from, what changed, what answered the user. No relation = no animation.
- Valid reasons: feedback, state change, spatial continuity (enters and leaves the same way), explanation, avoiding a jarring jump.
- "It looks nice" on something seen often = cut it.
- Pick the transition by the relation (Material motion system):
  - Same structure, content changes (top tabs, filters): the indicator slides to the new tab, content slides the same way. Unrelated destinations (bottom bar): fade through.
  - Going deeper (list → item, feed → post): slide on one axis, back reverses it.
  - Same object grows (card → full screen, mini player → player): the shared element morphs.
- Motion hierarchy: the main element moves, fixed controls only fade, secondary parts follow in a short stagger.

## 2. Motion thesis (write before coding)
- Focal moment: the one orchestrated sequence, if any. One per page; the rest stays quiet.
- Continuity: which state, layout or view changes need explaining.
- Feedback: which controls need an answer.
- Budget: costly effects and how often they run.
- A generic fade-and-rise, hover lift, parallax or scroll reveal is not a thesis.

## 3. Duration
| Element | Duration |
|---|---|
| Press, toggle, color change | 100-160 ms |
| Tooltip, small popover, hover | 125-200 ms |
| Dropdown, menu, tabs | 150-250 ms |
| Modal, drawer, accordion | 200-300 ms (400 max for large sheets) |
| Brand page entrance only | 500-800 ms |

- Product UI stays under 300 ms; no page-load choreography in a task.
- Exit at ~75 % of the entrance duration.
- Slow where the user decides, fast where the system answers (hold-to-delete fills in 2 s linear, snaps back in 200 ms).

## 4. Easing
- Default: ease-out, a strong custom curve, not the CSS keyword.
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1)`
- Moving or morphing on screen: `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- Sheets and drawers: `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Hover and color: short ease-out (~150 ms).
- Constant motion (progress, marquee): linear.
- Never ease-in on UI, exits included: it delays the moment the eye is watching.
- No bounce or elastic curves.

## 5. Springs
- Only for gestures: drag, swipe, flick, anything the user can interrupt mid-way. Springs keep velocity when retargeted.
- Settle without visible overshoot (bounce ≤ 0.1). Never springs as decoration.
- Shape: `{ type: "spring", duration: 0.4, bounce: 0.1 }`.

## 6. Materials
- Never animate layout properties (`width`, `height`, `top`, `left`, margin, padding). Use transform, FLIP, or `grid-template-rows: 0fr → 1fr` for expand and collapse.
- Default: transform and opacity.
- Blur, `clip-path`, mask, filter: allowed when they clearly improve the effect, kept to small areas, blur ≤ 20 px, checked smooth in Safari.
- Crossfade that looks like two objects swapping: add `filter: blur(2px)` during the swap.
- Never `transition: all`: list the properties.

## 7. Entrances
- Never from `scale(0)`: start at `scale(0.95)` with `opacity: 0`.
- Popovers and menus grow from their trigger (`transform-origin` = trigger side). Modals stay centered.
- Press feedback: `scale(0.97)` on `:active`, 100-160 ms.
- Enter without JS: `@starting-style`.
- Stagger: 30-80 ms per item, whole cascade ≤ 500 ms, never blocks input. Lists, not every section.
- Scroll reveals: `IntersectionObserver`, once, then unobserve.

## 8. Code that stays smooth
- Rapidly retriggered UI (toasts, toggles): CSS transitions, not keyframes. Transitions retarget; keyframes restart from zero.
- Predetermined animation: CSS (runs off the main thread). Dynamic or interruptible: JS or the Web Animations API.
- Framer Motion: under load, animate the full `transform` string, not the `x` / `y` shorthands.
- During a drag, set `transform` on the element, not a CSS variable on a parent (recalculates every child).
- `will-change` only while the animation is about to run.
- Many things moving at once: one clock. Every part of one transition shares the same curve and duration; inner content only fades, shorter than the move.

## 9. Perceived speed
- Start the transition at once, load behind it (skeleton, progressive content).
- Optimistic UI for low-stakes actions; never for payment or deletion.
- Next tooltip in a row opens instantly, no delay, no animation.
- Never use animation to hide a slow load.

## 10. Check
- Play it at 2-5× slower (DevTools animations panel): states overlapping, wrong origin, out-of-sync properties.
- Once with reduced motion on.
- Gestures on a real phone.
- Look again with fresh eyes before shipping a signature moment.
