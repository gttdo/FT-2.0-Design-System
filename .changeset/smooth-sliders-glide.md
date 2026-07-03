---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Slider component (React `Slider` + Lit `<ft-slider>`) with an identical API. Mirrors Figma
component `43:33`: `state` (default/disabled) plus `value`/`min`/`max`/`step`. A native range input
drives keyboard/drag/a11y (`role="slider"`); the token-styled track/fill/thumb sit below —
`accent/default` fill + thumb, `border/strong` track (disabled → `border/subtle`/`border/strong`).
`:focus-visible` ring via `--ft-focus-ring`. axe-clean.
