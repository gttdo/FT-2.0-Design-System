---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Status Dot component (React `StatusDot` + Lit `<ft-status-dot>`) with an identical API. Mirrors
Figma component `47:84`: `type` (neutral/success/error/warning/info) + a text `label`. Tokens-only,
verified in both themes — the dot uses `status/*` (neutral = `text/tertiary`) and is always paired with
text, so color is never the sole indicator. axe-clean.
