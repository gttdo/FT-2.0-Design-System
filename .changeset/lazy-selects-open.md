---
'@ft/react': minor
'@ft/web-components': minor
---

Add the Select component (React `Select` + Lit `<ft-select>`), the first molecule. Mirrors Figma
component `58:39`: `label`, `value`, `helper`, `showHelper`, `required`, `state`
(default/focus/filled/error/success/disabled), and a `chevron`. Shares the Text Field's field visuals
plus a trailing chevron; a native `<select>` drives a11y/keyboard. Tokens-only, verified in both themes;
label association, `aria-describedby`, `aria-invalid`. (React takes `<option>` children; the WC takes an
`options` property since a native select can't consume slotted options across the shadow boundary.)
