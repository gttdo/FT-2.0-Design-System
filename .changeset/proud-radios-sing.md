---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Radio component (React `Radio` + Lit `<ft-radio>`) with an identical API. Mirrors Figma
component `33:30`: `label`, `selected`, `state` (default/disabled/focus). Tokens-only, verified in both
themes. Native radio input with label association and `:focus-visible` ring via `--ft-focus-ring`;
`accent/default` ring + dot when selected. jest-axe / axe-core clean. (Cross-element grouping for the WC
awaits a Radio Group container.)
