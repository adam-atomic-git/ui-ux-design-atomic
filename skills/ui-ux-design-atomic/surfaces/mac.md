# Surface: Mac app (SwiftUI or AppKit)

Analogy: a well-made desk drawer; it opens the way every other drawer on the Mac does, then surprises you with how tidy it is inside.
Owner's house style, when there is one: `private/INDEX.md`.

## Native first
- System font (SF Pro), system symbols (SF Symbols), standard controls unless the product needs its own.
- Every command in the menu bar with its shortcut; ⌘, opens Settings.
- Light and dark from the start; check both. Dark: lines and hover fills must stay clearly visible.
- Window: sensible minimum size, layout holds when resized; content has a max width (~1100 pt, ~880 for a simple page) and centers beyond it.
- Hidden title bar (`fullSizeContentView`): content starts below the traffic lights; keep their zone clear.

## Structure
- Sidebar (sections) + detail panel. Settings and account at the bottom of the sidebar, separated by space, no line.
- Collapsible sidebar: full width ↔ a narrow icon rail, toggle next to the traffic lights, shortcut ⌃⌘S.
- Zones, lists and pages are blocks (own fill, 1 px hairline, radius ~12) separated by space; never a line between zones.
- A thin line is fine inside a block (rows of a settings card, a group header).
- Detail panel: rounded, 1 px border, no shadow.

## Sidebar that animates without shaking
- Avoid `NavigationSplitView` when the sidebar collapses to a rail: it animates the sidebar on its own clock and the page on another, so the page shakes.
- Custom `HStack(spacing: 0)`: a left column (`ZStack(alignment: .topLeading)`) holding either the sidebar or the rail, `.frame(width: shown ? full : rail, alignment: .leading).clipped()`, then the detail panel.
- One animation for everything: `withAnimation(curve) { shown.toggle() }`, a fast-out curve like `.timingCurve(0.2, 0, 0, 1, duration: 0.28)`.
- Inside, only a crossfade shorter than the move (`.transition(.opacity.animation(.easeOut(duration: 0.14)))`); nothing slides.
- Width-dependent content (grids, columns): freeze the column count during the move, never recompute it every frame.

## Settings
- Long settings: tabs (General, Appearance, …).
- Grouped cards on the page background; each card's title above it, outside, in secondary text; help text below the card.
- Rows spaced, few subtitles (only when they help).
- Any choice with an Auto option lists Auto first.
- Color choice: small swatches (~18 pt), not a menu.

## Closed scales
A Mac app drifts one "13.5" at a time. Fix the lists before the screens, in one tokens file; a screen picks from them, never types a number.
- Text: 4 sizes, e.g. 11 (caption), 13 (body), 15 (subheading), 20 (title). A 5th only for a control that needs it. iOS: Dynamic Type styles instead of fixed sizes.
- Icons: their own scale, apart from text, e.g. 10, 14, 20.
- Spacing: 2, 4, 8, 12, 16, 24. Radius: 4, 6, 8, 10, 12. Shadows: 3 at most (card, floating, pop).
- Outside the scales, on purpose: window and frame sizes, 1 pt lines, illustrations.
- Existing app: list the values in use, map each to the nearest step, show the visible changes before applying (`design-system-atomic` skill if installed).

## Buttons and rows
- Hover on a light button over a grey surface: stays light, border darkens, light shadow, lifts 1 pt. Never grey on grey.
- Primary button: accent fill (a subtle gradient at most) with a darker accent border.
- Selected row: accent tint ~6 % (≈11 % in dark) + accent border.
- Sidebar rows: hover tint, radius ~8, rows a few points apart.

## Check
- Build, launch, screenshot in light and dark, sidebar open and collapsed, smallest window size.
- Contrast measured in light AND dark for each text and fill pair (minimums: `core.md`): a white figure on a grey badge often passes in one and fails in the other.
- Toggle the sidebar several times: nothing in the page jumps.
