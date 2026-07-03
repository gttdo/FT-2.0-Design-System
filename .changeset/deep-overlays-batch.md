---
'@ft/react': minor
'@ft/web-components': minor
---

Add six more molecules (React + Lit, identical APIs, tokens-only, both themes):

- **Toast** (`86:198`) — raised pill with icon, message and optional action; `role="status"`.
- **Menu** (`75:76`) — raised list; selected item checked; `role="menu"` / `menuitemradio`.
- **Modal** (`76:95`) — centered `role="dialog"` over a scrim; closes on Escape / scrim / close button.
- **Coach Tip** (`96:264`) — accent-outlined callout with title, body and actions.
- **Mobile Top App Bar** (`89:151`) — back control, title, trailing action.
- **Mobile Bottom Nav** (`82:123`) — icon+label items with an active accent state; `aria-current`.

(WC Modal/Coach Tip/Top App Bar use `heading` to avoid the native `title` attribute; Menu / Bottom Nav
take an `items` property.)
