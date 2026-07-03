---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Checkbox component (React `Checkbox` + Lit `<ft-checkbox>`) with an identical API. Mirrors Figma
component `28:32`: `label`, `selected` (unchecked/checked/indeterminate), `state`
(default/disabled/focus). Tokens-only, verified in both themes. Native checkbox with proper
`indeterminate` + `aria-checked="mixed"`, label association, and `:focus-visible` ring via
`--ft-focus-ring`. jest-axe / axe-core clean.
