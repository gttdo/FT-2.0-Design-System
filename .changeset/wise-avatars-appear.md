---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Avatar component (React `Avatar` + Lit `<ft-avatar>`) with an identical API. Mirrors Figma
component `39:37`: `type` (initials/icon), `size` (small/medium/large — 32/40/48px), `initials`.
Tokens-only, verified in both themes — Initials use an `accent/default` circle with `text/on-accent`;
Icon uses a `bg/surface-raised` circle with a built-in person glyph. `role="img"` with an accessible
name from `label` (falling back to the initials). axe-clean.
