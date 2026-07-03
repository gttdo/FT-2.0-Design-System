---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Chip component (React `Chip` + Lit `<ft-chip>`) with an identical API. Mirrors Figma component
`37:29`: `label`, `selected`, `state` (default/disabled/focus), `showIcon`, `icon`. A toggle pill that
exposes its selected state via `aria-pressed`. Tokens-only, verified in both themes — unselected is a
`border/default` outline; selected fills `accent/subtle` with an `accent/default` border and text.
`:focus-visible` ring via `--ft-focus-ring`. axe-clean.
