# Reference: glass

Read only when glass is asked for or accepted (`core.md` bans it by default). Private recipe present: it wins.
Analogy: a shop window; it only looks like glass because there is something behind it, and you must still read the sign.

## When it earns its place
- A layer that floats over moving content: header, tab bar, menu, player controls. Never the content itself (articles, tables, forms), never glass on glass.
- One or two glass surfaces per screen. Glass everywhere = no depth at all.
- Native app: the system material first (SwiftUI `glassEffect(_:in:)`, iOS and macOS 26; `.ultraThinMaterial` before), never a hand-made copy.

## Recipe (web)
Four layers: thin veil, blur, 1 px edge, light on the top edge. Not a thick milky blur.
```css
:root {
  color-scheme: light dark;
  --glass-veil: light-dark(rgb(255 255 255 / .62), rgb(28 28 32 / .7));
  --glass-solid: light-dark(#f6f6f8, #1f1f23); /* tint both toward the brand */
  --glass-edge: light-dark(rgb(0 0 0 / .1), rgb(255 255 255 / .14));
  --glass-light: light-dark(rgb(255 255 255 / .9), rgb(255 255 255 / .22));
  --glass-drop: light-dark(rgb(0 0 0 / .1), rgb(0 0 0 / .4));
}
.glass {
  background: var(--glass-solid);
  border-radius: 20px;
  box-shadow: inset 0 0 0 1px var(--glass-edge), inset 0 1px 0 var(--glass-light), 0 8px 28px var(--glass-drop);
}
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .glass {
    background: var(--glass-veil);
    -webkit-backdrop-filter: blur(20px) saturate(1.5);
    backdrop-filter: blur(20px) saturate(1.5);
  }
}
@media (prefers-reduced-transparency: reduce) {
  .glass { background: var(--glass-solid); -webkit-backdrop-filter: none; backdrop-filter: none; }
}
```
- Tinted glass (status, selection): `background: color-mix(in srgb, var(--tone) 14%, var(--glass-veil))` and the edge at 40 % of the tone.
- The page behind needs something to blur: content that scrolls, a photo, soft light in the product's own colors. On a flat background, drop the glass and use a plain surface.

## Readable first
- Contrast (`core.md`) measured on the worst spot behind the glass: scroll the lightest and the darkest content under it. Fails: thicken the veil, never thin the text.
- Text on glass: full-strength text color, medium weight; no pale grey.
- The primary button on glass stays a solid fill.

## Traps
- Safari before 18 needs `-webkit-backdrop-filter`. `prefers-reduced-transparency` works in Chrome and Edge 118+, not in Safari: the default veil must already be readable.
- A parent with `filter`, `opacity` below 1 or its own `backdrop-filter` cuts the blur off from the page: a menu inside a glass header sees no page behind it. Put the menu outside, or the header's glass on a pseudo-element.
- Blur is expensive: never on a large animated surface or on each row of a list. Move with `transform` and `opacity` only.
- Edge as an inset shadow, not `border`: it stays crisp on rounded corners.

## Check
- Both themes, over the lightest and darkest content, on a real phone if you can.
- Blur turned off (remove the filter in DevTools): still readable, still separated from the page.
