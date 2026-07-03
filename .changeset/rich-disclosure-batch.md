---
'@ft/react': minor
'@ft/web-components': minor
---

Add six more molecules (React + Lit, identical APIs, tokens-only, both themes):

- **KPI** (`95:266`) — label / value / delta card, delta tone by sign.
- **Empty State** (`87:166`) — accent medallion + title + message + optional action.
- **Tooltip** (`69:44`) — hover/focus bubble above the trigger; `role="tooltip"` + `aria-describedby`.
- **Tabs** (`60:50`) — tab strip with an accent underline; `role="tablist"`/`"tab"` + `aria-selected`.
- **Accordion** (`86:156`) — titled collapsible panel; `aria-expanded` + labelled region.
- **Search Field** (`56:67`) — search input with a leading icon and a clear button.

(The WC Accordion/Empty State use a `heading` property instead of `title` to avoid the native
`HTMLElement.title` attribute; Tabs takes an `options`-style `tabs` property.)
