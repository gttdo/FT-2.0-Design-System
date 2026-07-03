---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Notification Banner component (React `NotificationBanner` + Lit `<ft-notification-banner>`).
Mirrors Figma component `62:59`: `type` (info/success/warning/error) + `message`. Tokens-only, verified
in both themes — a `status/*-subtle` box with a colored status icon and message; icon + text carry the
meaning, so color is never the sole indicator. `role="status"` (info/success) or `role="alert"`
(warning/error). axe-clean.
