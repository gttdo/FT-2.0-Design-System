---
'@ft/react': minor
'@ft/web-components': minor
---

Add five more molecules (React + Lit, identical APIs, tokens-only, verified in both themes):

- **Checkbox Group / Radio Group / Chip Group** (`94:237` / `94:251` / `94:261`) — labelled compositions
  of the selection atoms; `role="group"`/`"radiogroup"` with `aria-labelledby`.
- **Breadcrumbs** (`66:42`) — `nav` + `ol`, "/" separators, last crumb `aria-current="page"`.
- **Pagination** (`66:89`) — prev/next + numbered pages with a compact ellipsis list; current page gets
  an `accent/default` pill and `aria-current`.
- **Stepper** (`95:258`) — decrement / value / increment with min/max bounds.
