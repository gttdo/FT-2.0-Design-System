---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Switch component (React `Switch` + Lit `<ft-switch>`) with an identical API. Mirrors Figma
component `35:36`: `label`, `value` (On/Off), `state` (default/disabled/focus). Tokens-only, verified in
both themes. Native checkbox with `role="switch"`, label association, and `:focus-visible` ring via
`--ft-focus-ring`; `accent/default` track when on, `border/strong` track when off. jest-axe / axe-core
clean.
