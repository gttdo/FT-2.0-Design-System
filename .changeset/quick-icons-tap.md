---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Icon Button component (React `IconButton` + Lit `<ft-icon-button>`) with an identical API.
Mirrors Figma component `44:74`: `variant` (primary/secondary/ghost — Figma "Style"), `state`
(default/disabled/focus), `icon`. Icon-only sibling of Button, sharing its style tokens; 40×40,
`radius/md`. Tokens-only, verified in both themes. Requires an accessible name (`aria-label` in React,
`label` attribute in the WC); icon is hidden from the a11y tree. `:focus-visible` ring via
`--ft-focus-ring`. axe-clean.
