---
'@ft/react': minor
'@ft/web-components': minor
---

Add the final six organisms (React + Lit, identical APIs, tokens-only, both themes), completing the
Figma §8 inventory:

- **Settings List** (`146:262`) — surface card of divided rows (`SettingsListItem`): label + description
  with a trailing switch, value + chevron, or navigational chevron.
- **KPI Row** (`150:335`) — responsive grid of KPI cards from an `items` array.
- **Product Card** (`151:362`) — media banner, accent eyebrow, title, description, rate + unit and action.
- **Article Card** (`151:375`) — media banner, meta line, linked title, excerpt and a "Read more" link.
- **Tabs Panel** (`152:347`) — surface card with a Tabs strip and the active tab's content below.
- **Form** (`153:382`) — a titled `<form>` card wrapping fields and a right-aligned actions row.

With this batch every atom, molecule and organism in the Figma inventory has a React + Web Component
implementation with matching public APIs.
