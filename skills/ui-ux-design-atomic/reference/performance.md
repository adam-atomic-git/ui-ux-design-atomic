# Reference: page speed

Pulled in by `surfaces/web.md` and `refine` when a page feels slow. Animation smoothness: `needs/motion.md`. Font loading: `reference/typography.md`. Images in markup: `surfaces/web.md`.
Analogy: a restaurant; the bread arrives at once, the kitchen cooks behind it.

## Measure first
- Find the real bottleneck for this page (load, interaction, animation), fix the biggest one, measure again. No optimization without a before and after.
- Measure on a mid-range phone with a throttled network, not a fast desktop.
- Tools: Lighthouse and the Performance panel in DevTools, WebPageTest; field data (Chrome UX Report) when the site has traffic.

## Core Web Vitals (good thresholds, 75th percentile of page loads)
Source: web.dev/articles/vitals (updated 31/10/2024). INP replaced FID as a Core Web Vital in 2024.
| Metric | Good | Usual fixes |
|---|---|---|
| LCP (main content shown) | ≤ 2.5 s | right-sized hero image, preloaded, never lazy; critical CSS inline; server rendering |
| INP (answer to a tap or key) | ≤ 200 ms | break long tasks, defer non-critical JS, heavy work in a web worker |
| CLS (layout jumps) | ≤ 0.1 | size or `aspect-ratio` on images, videos, embeds; never inject content above what is read |

## Images
- AVIF or WebP; quality ~80-85 % is rarely visible.
- Never ship a 3000 px file for a 300 px slot (`srcset`, `sizes`: `surfaces/web.md`).

## JavaScript and CSS
- Split by route; lazy-load heavy components (`lazy(() => import('./Chart'))`); remove unused dependencies and third-party scripts.
- `async` / `defer` on non-critical scripts.
- Unused CSS removed; critical CSS inline, the rest async.

## Fonts
- Subset to the characters used (`unicode-range`); load only used weights; system fonts when personality is not needed.

## Rendering
- Batch DOM reads, then writes: alternating them forces a layout on every element.
- `contain` on independent regions; `content-visibility: auto` on long off-screen sections; virtual scrolling for very long lists.
- Smaller DOM, flatter tree.
- Scroll and resize handlers throttled; `IntersectionObserver` instead of scroll listeners.
- Clean up listeners, timers, subscriptions and pending requests when a view closes.

## Network
- Compression (brotli or gzip), cache headers, CDN for static files.
- Prefetch the likely next page; pagination instead of loading everything.

## Never
- Lazy-load what is above the fold.
- `will-change` everywhere (memory).
- Trade accessibility or a working feature for a score.
