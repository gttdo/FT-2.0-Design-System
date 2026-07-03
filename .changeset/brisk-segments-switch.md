---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Segmented Control component (React `SegmentedControl` + Lit `<ft-segmented-control>`). Mirrors
Figma component `85:241`: a single-select button group (`options`, `value`, `onChange`) where the active
segment gets an `accent/default` pill. Tokens-only, verified in both themes; `role="group"` with
`aria-pressed` per segment and a `:focus-visible` ring. (React takes an `options` prop; the WC takes an
`options` property.)
