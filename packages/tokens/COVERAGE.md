# Token Coverage Report (interim node-crawl)

**Source:** Figma Dev Mode MCP `get_variable_defs`, file `4nC8cUF7eO0tIzZfZtDI5v`, 2026-07-02.
**Method:** node-crawl (interim). Values are Figma variable definitions, not rendered fills.
**Golden rule:** unresolved values are **flagged, never guessed**. See `figma-extract.json` for verified data.

## ✅ Complete & verified

| Group                                                           | Coverage           | Read from                |
| --------------------------------------------------------------- | ------------------ | ------------------------ |
| Primitives — neutral (13 steps)                                 | 100%               | `13:98`, Colors `4:5`    |
| Primitives — brand/status (teal, green, blue, lime, red, amber) | 100% (steps shown) | `13:152`                 |
| Semantic — **Dark** (all 28 tokens)                             | 100%               | `13:8` + Atoms `4:13`    |
| Type ramp (13 styles, Roboto)                                   | 100%               | Typography `4:6`         |
| Spacing (`space-1..12`)                                         | 100%               | Spacing `4:7`            |
| Radius (`none/sm/md/lg/xl/full`)                                | 100%               | Elevation & Radius `4:9` |
| Elevation (`1..4`)                                              | 100%               | `4:9`                    |

The Dark semantic layer aliases the primitive ramps cleanly (exact-hex match) — e.g. `accent/default`
= teal/500, `status/error` = red/500, `border/strong` = neutral/600. The `*-subtle` tints are custom
values that do not match a captured primitive.

## ⚠️ Gaps — **Light mode** (11 semantic tokens unresolved)

The file exposes only **two** Light-mode boards (Theming samplers `228:89` and `228:3497`); Colors,
Atoms, Molecules, Organisms are all authored in Dark. These 11 tokens are never exercised on a
Light-mode node, so their Light values **cannot be read via node-crawl**. They are left `null` in
`figma-extract.json` and are **not** emitted as Light overrides (see build behavior below).

| Token                 | Dark (verified)          | Light | Unverified candidate — DO NOT ship without confirmation      |
| --------------------- | ------------------------ | ----- | ------------------------------------------------------------ |
| `bg/inverse`          | `#ffffff`                | ❌    | likely `neutral/950` `#0a0b0d` (Dark aliases neutral/0)      |
| `border/strong`       | `#3b424b`                | ❌    | likely `neutral/300` `#aeb6bf`                               |
| `accent/hover`        | `#5fd6c7`                | ❌    | a darker teal (Light accent trends darker)                   |
| `accent/pressed`      | `#0e8073`                | ❌    | a darker teal                                                |
| `status/error`        | `#e5484d`                | ❌    | likely `red/700` `#b4373b` (brief: Light status → /700–/800) |
| `status/error-subtle` | `#1a181d`                | ❌    | a light red tint (cf. other Light `*-subtle`)                |
| `focus/ring`          | `#5fd6c7`                | ❌    | a teal that holds AA on light bg                             |
| `brand/gradient-1..4` | teal/green/lime/blue 500 | ❌    | **likely mode-invariant** (brand colors usually constant)    |

Candidates are shown to scope the fix only. Per the golden rule they are **not** written into tokens.

### Two custom Light values worth noting (verified, but reference unshown primitives)

- `accent/default` Light = `#0b7065` — darker than the shown teal/700 (`#0e8073`); implies a **teal/800**
  primitive not on the ramp board.
- `status/warning` Light = `#996205` — the brief's "custom darker amber for warning"; implies an
  **amber/800** primitive not on the ramp board.

Capture teal/800 and amber/800 when the authoritative source lands.

## Build behavior for gaps

- Dark (`:root`) is emitted in full.
- Light (`[data-theme="light"]`) emits overrides **only** for the 17 verified Light values. The 11
  unresolved tokens are **omitted** from the Light block and annotated with a `TODO(light)` marker, so
  they visibly fall back to Dark rather than silently shipping a wrong color. The theming smoke test
  asserts only verified tokens.

## Recommendation to close gaps

Swap the interim crawl for one authoritative source:

1. **Figma Variables REST API** (`GET /v1/files/:key/variables/local`) — Enterprise-only; returns every
   collection, mode, and alias edge. Preferred.
2. **Tokens Studio JSON export** — no plan tier required.

Either yields all modes + true alias graph; `figma-extract.json` is structured so the swap is a
drop-in.
