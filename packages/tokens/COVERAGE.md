# Token Coverage Report

**Source:** Figma Plugin API (`figma.variables.getLocalVariablesAsync`), file `4nC8cUF7eO0tIzZfZtDI5v`,
2026-07-02. Authoritative — reads every variable's value across **both** modes plus the alias graph
and `codeSyntax` web names.

**Status: complete.** The earlier interim node-crawl left 11 Light values unresolved; this authoritative
extraction closes all of them. Nothing is guessed.

## ✅ Complete & verified

| Group                                       | Coverage | Notes                                                                               |
| ------------------------------------------- | -------- | ----------------------------------------------------------------------------------- |
| Primitives — neutral (13)                   | 100%     | single "Value" mode                                                                 |
| Primitives — teal/green/blue/lime/red/amber | 100%     | includes `teal/800` `#0b7065` (no Figma web name; needed by `accent/default` Light) |
| Spacing (`space-0..12`)                     | 100%     | mode-invariant (adds `space/0 = 0`)                                                 |
| Radius (`none/sm/md/lg/xl/full`)            | 100%     | mode-invariant                                                                      |
| Semantic — **Dark + Light** (28 tokens)     | 100%     | true alias graph per mode                                                           |
| Type ramp (13 styles, Roboto)               | 100%     | Figma **text styles**, not variables                                                |
| Elevation (`1..4`)                          | 100%     | Figma **effect styles**, not variables                                              |

## Two-tier structure (as built)

- **Primitives collection** (single mode) → `--ft-<ramp>-<step>`, literal values in `:root`.
- **Semantic collection** (Dark default / Light) → each token either **aliases a primitive**
  (emitted as `var(--ft-<primitive>)`) or holds a **raw hex**, per mode.
- CSS `:root` carries Dark; `[data-theme="light"]` re-points the 24 tokens whose Light value differs.
  The 4 `brand/gradient-*` are mode-invariant and omitted from the Light block.

### Notable per-mode values (previously unresolved, now confirmed)

| Token                 | Dark                     | Light                           |
| --------------------- | ------------------------ | ------------------------------- |
| `accent/default`      | teal/500                 | teal/800 (`#0b7065`)            |
| `accent/hover`        | teal/300                 | `#0a6157` (raw)                 |
| `accent/pressed`      | teal/700                 | `#08524a` (raw)                 |
| `status/error`        | red/500                  | red/700                         |
| `status/error-subtle` | `#1a181d`                | `#ecdddf`                       |
| `focus/ring`          | teal/300                 | teal/700                        |
| `border/strong`       | neutral/600              | neutral/300                     |
| `bg/inverse`          | neutral/0                | neutral/950                     |
| `status/warning`      | amber/500                | `#996205` (custom darker amber) |
| `brand/gradient-1..4` | teal/green/lime/blue 500 | **identical** (mode-invariant)  |

## Provenance

`figma-extract.json` is the source-of-record (alias graph + both modes). `build.mjs` transforms it via
Style Dictionary. Type/elevation come from Figma text/effect styles; if those are later promoted to
variables, re-run the Plugin API read to pick them up automatically.
