---
'@ft/react': minor
'@ft/web-components': minor
---

Add the final four molecules (React + Lit, identical APIs, tokens-only, both themes):

- **Calendar** (`85:143`) — month grid with header nav, weekday row and day cells; selected day fills
  accent, today is outlined, out-of-month days read tertiary. ISO `YYYY-MM-DD` value; `role="grid"`.
- **Date Picker** (`73:95`) — labelled field with a calendar icon that toggles a Calendar popover;
  Default / Filled / Disabled states.
- **Bottom Sheet** (`80:122`) — dialog anchored to the bottom edge over a scrim with a grabber, title,
  close, body and stacked actions; closes on Escape / scrim / close.
- **File Uploader** (`96:258`) — accessible `<label>` drop zone (click or drag-and-drop) with an accent
  icon badge, prompt and hint; emits selected `File[]`.

Also adds the Web Component Storybook stories for the previous overlay/mobile batch (Toast, Menu, Modal,
Coach Tip, Mobile Top App Bar, Mobile Bottom Nav).
