---
'@ft/react': minor
'@ft/tokens': patch
---

Add the Button component (React) — the first atom. Mirrors Figma component `22:59`: `size`
(medium/small), `variant` (primary/secondary/ghost — Figma "Style"), `state`
(default/hover/disabled/focus), `label`, `showIcon`, `icon`. Tokens-only Tailwind utilities, verified
in both themes; keyboard focus via `--ft-focus-ring` (`:focus-visible`); jest-axe clean; Code Connect
mapping included.

Tokens: flatten the Tailwind preset color names (`bg-accent`, `text-fg-on-accent`, `border-line`,
`ring-focus`, `ring-offset-canvas`) and add `ringColor`/`ringOffsetColor`.
