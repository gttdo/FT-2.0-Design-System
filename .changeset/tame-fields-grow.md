---
'@ft/react': minor
---

Add the Text Field component (React). Mirrors Figma component `30:39`: `label`, `value`, `helper`,
`showLeadingIcon`, `leadingIcon`, `showHelper`, `required`, and `state`
(default/focus/filled/error/success/disabled). Tokens-only, verified in both themes. Accessibility:
label association, `aria-describedby` for the helper/error message, `aria-invalid` on error,
`aria-required`; focus border via `accent/default`. jest-axe clean across states.
