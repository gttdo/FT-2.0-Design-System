---
'@ft/react': minor
'@ft/web-components': minor
---

Add the first five organisms (React + Lit, identical APIs, tokens-only, both themes):

- **Card** (`149:341`) — surface container; `variant` Elevated (shadow + subtle border) / Outlined.
- **Section Header** (`123:20`) — title + optional subtitle with a trailing action slot.
- **Account Card** (`125:22`) — eyebrow, account name, brand mark, balance and action buttons.
- **Transaction Row** (`126:9`) — icon badge, merchant + meta and a trailing amount (positive → success).
- **Transaction List** (`127:10`) — surface card composing a Section Header and a divided row list.

(Card's Figma "Style" variant maps to the `variant` prop to avoid the reserved `style` attribute; WC
Section Header / Account Card / Transaction List use `heading` and array/slot inputs.)
