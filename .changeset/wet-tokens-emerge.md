---
'@ft/tokens': minor
---

Initial token pipeline. Style Dictionary build emits CSS variables (`:root` Dark + `[data-theme="light"]` overrides), a Tailwind preset, TS (`dark`/`light`/`tokens`), and JSON from the Figma-verified `--ft-*` token set: full primitive ramps, 28 semantic tokens, spacing, radius, elevation, and the Roboto type ramp. Dark is complete; 17 Light overrides are verified and 11 are flagged for the authoritative source (see `COVERAGE.md`). Interim values sourced via the Figma Dev Mode MCP node-crawl.
