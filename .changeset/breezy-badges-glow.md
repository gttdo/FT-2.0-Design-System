---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Badge component (React `Badge` + Lit `<ft-badge>`) with an identical API. Mirrors Figma
component `24:24`: `label`, `type` (neutral/success/error/warning/info), `emphasis` (subtle/solid),
`showIcon`, `icon`. Tokens-only, verified in both themes — Subtle uses `status/*-subtle` backgrounds
with `status/*` text; Solid uses `status/*` fills with `text/on-accent`. Every badge carries a text
label, so color is never the sole status indicator. axe-clean.
