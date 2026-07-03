---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Progress component (React `Progress` + Lit `<ft-progress>`) with an identical API. Mirrors Figma
component "Progress Indicator" `46:31`: `type` (linear/circular) plus a `value` (0–100). Tokens-only,
verified in both themes — `border/strong` track with an `accent/default` fill/arc. Exposes
`role="progressbar"` with `aria-valuenow/min/max`. axe-clean.
