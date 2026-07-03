---
'@ft/web-components': minor
---

Add the Text Field web component (`<ft-text-field>`, Lit) — identical public API to `@ft/react`'s
Text Field (`label`, `value`, `helper`, `show-leading-icon`, `leading-icon` slot, `show-helper`,
`required`, `state`). Compiled shadow-DOM CSS against `--ft-*`, so it looks pixel-identical to the
React Text Field and re-themes with `[data-theme]`. Renders a native `<input>` with label association,
`aria-describedby`, `aria-invalid`, and `aria-required`; axe-clean. (Not yet form-associated via
ElementInternals — read `value` or listen for the composed `input` event; a follow-up.) Completes Text
Field's Definition of Done (React + Web Component).
