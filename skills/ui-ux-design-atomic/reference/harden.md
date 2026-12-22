# Reference: harden (real data, real failures)

Pulled in by `refine`, `critique` (edge tester persona) and before shipping anything users fill with their own data.
Analogy: a bridge is tested with trucks, not with the architect walking across.

## Throw the worst at it
- Text: empty, one character, 100+ characters with no space, emoji, accents, RTL (Arabic, Hebrew), CJK.
- Numbers: 0, negative, millions, long decimals, currencies.
- Lists: 0, 1, 1000+ items, 50+ options in a select.
- Network: offline, slow (throttled), timeout, error codes.
- People: double click on submit, refresh mid-flow, back button, two tabs.

## Text that does not fit
- Key data (names, places, prices, times, dates) is never cut: wrap it, or drop secondary text first. Ellipsis is for secondary text only.
- One line: `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` and the full text in a tooltip or on the detail view.
- Several lines: `-webkit-line-clamp: 3` (with `display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden`).
- Long words and URLs: `overflow-wrap: anywhere` (or `break-word`), `hyphens: auto` with a `lang` attribute.
- Flex and grid children that hold text: `min-width: 0` so they can shrink.
- No fixed widths on anything that holds text: buttons size by padding. Leave 30-40 % room for translations.

## Languages and formats
- Logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`) so RTL works; mirror directional icons under `[dir="rtl"]`.
- Dates, numbers, currencies through `Intl.DateTimeFormat` / `Intl.NumberFormat`, never hand-built strings.
- Plurals through the i18n library (`t('items', { count })`), never `item${n > 1 ? 's' : ''}`.
- UTF-8 everywhere.

## Errors
- One failing part never blanks the whole screen: error inside that part, with a retry.
- By status: 400 errors on the fields; 401 to sign in, then back where the user was; 403 says why and who can grant access; 404 a real "not found" state; 429 says when to retry; 500 apology + another way forward.
- Offline: say so, keep what the user typed, retry when the connection returns.
- Wording: `reference/ux-writing.md`.

## Concurrency
- Submit button disabled and showing progress while the request runs: no double send.
- Optimistic updates roll back visibly on failure.
- Stale data or edit conflict: show both versions or say who changed what.

## Large data
- Pagination or virtual scrolling past a few hundred rows; never load 10 000 items at once.
- Search and filter as soon as a list outgrows one screen.
- Data that grows with time (history, days, weeks): show a bounded window (last 8-12 weeks) with a way to see more, never 52 bars after a year.

## Inputs
- Client constraints for speed (`required`, `maxlength`, `type="email"`, `inputmode`, `autocomplete`), hint linked with `aria-describedby`.
- The server validates everything again: the client check is comfort, not security.

## Permissions
- No access to view, to edit, read-only: each has its own state that says why and how to get access.

## Accessibility under stress
- Live updates announced (`aria-live="polite"`) for async results and errors.
- Forced colors (Windows high contrast): borders and focus still visible; color never the only cue.

## Check
- Paste a 200-character name everywhere, add emoji, switch to an RTL language, go offline, throttle the network, click submit 10 times, empty every list. Each screen survives.
