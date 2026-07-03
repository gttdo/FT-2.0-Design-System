---
'@ft/tokens': minor
---

Initial token pipeline. Style Dictionary build emits CSS variables (`:root` Dark + `[data-theme="light"]` overrides), a Tailwind preset, TS (`dark`/`light`/`tokens`), and JSON from the Figma token set: full primitive ramps, 28 semantic tokens, spacing, radius, elevation, and the Roboto type ramp.

Values are sourced authoritatively from the Figma Plugin API (both modes + alias graph): Dark and Light are complete, and semantic CSS variables reference primitives via `var(--ft-*)` where they alias one — true two-tier theming. JS/JSON maps carry resolved hex per theme.
