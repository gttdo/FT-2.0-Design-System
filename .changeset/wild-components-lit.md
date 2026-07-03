---
'@ft/web-components': minor
---

Add the Button web component (`<ft-button>`, Lit) — identical public API to `@ft/react`'s Button
(`size`, `variant`, `state`, `label`, `show-icon` attribute, `icon` via a named slot). Styling is
compiled per-component CSS against the `--ft-*` custom properties, which pierce the shadow DOM, so it
looks pixel-identical to the React Button and re-themes with `[data-theme]`. Renders a native `<button>`
for accessibility; focus ring via `--ft-focus-ring`; axe-clean. Completes Button's Definition of Done
(React + Web Component).
