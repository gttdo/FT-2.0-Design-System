# Decisions Log

Running record of conventions and choices, with rationale. Newest first.

## 2026-07-02 — Phase 1 scaffold

- **Package scope `@ft/*`.** Packages are named `@ft/tokens`, `@ft/react`, `@ft/web-components`,
  `@ft/brand-logos`, `@ft/docs`. The brief's starter used bare filter names (`--filter tokens`); we
  scope for publish correctness on the private registry, so the filter is `--filter @ft/tokens`.
  CLAUDE.md commands updated to match.
- **No `packages/icons`.** Lucide is consumed directly (`lucide-react` in React, `lucide-static` in
  Lit). Removed the custom icon package from the brief's §4 layout. _(user decision)_
- **`packages/brand-logos` added.** Minimal package for the ~9 payment/brand marks only, as
  tree-shakeable SVG components for React + Lit. _(user decision)_
  - Marks will be sourced from Font Awesome Brands and componentized as SVGs.
  - **Open flag:** these are trademarks with brand usage guidelines. Before production, legal/brand
    may require swapping to each network's official brand asset (Visa, Mastercard, etc. publish
    exact-spec SVGs). Not blocking for v1.
- **Tailwind for React only.** React uses Tailwind utilities that reference `--ft-*` via the generated
  preset. Lit web components do NOT use Tailwind (utilities don't cross the shadow DOM) — they consume
  `--ft-*` CSS variables directly and ship compiled per-component CSS. Same token contract both ways.
- **Tooling:** TypeScript 5.7, ESLint 9 flat config + typescript-eslint 8, Prettier 3, Changesets,
  GitHub Actions CI (`install → lint → typecheck → build → test`). Node ≥20, pnpm 10.
- **Changesets:** `access: restricted` (private registry); `@ft/docs` ignored (not published).

## 2026-07-02 — Token sourcing (interim)

- **Interim source = Figma Dev Mode MCP node-crawl.** `get_variable_defs` returns resolved values only
  for tokens used by the queried node, in that node's mode. We crawl Foundations pages + the Dark
  sampler (node 228:69) and Light sampler (node 228:89) + component symbols to assemble matched
  per-mode pairs, and emit a **coverage report** flagging any token we can't resolve. _(user decision)_
- **Eventual full-fidelity source:** Figma Variables REST API (Enterprise-only) or a Tokens Studio JSON
  export. Style Dictionary source will be structured so swapping the source later is low-friction.
- **Structural finding:** spacing/radius/type are mode-invariant; only color semantics flip per mode.
  Verified: `--ft-accent-default` `#16b8a6`(Dark)/`#0b7065`(Light), `--ft-text-on-accent`
  `#0a0b0d`/`#ffffff`, `--ft-status-warning` `#f5a623`/`#996205` (custom darker amber).
- **Not yet seen on-canvas** (to hunt on Foundations pages, else flag): `focus/ring`,
  `brand/gradient-*`, `status/error` + `status/*-subtle` variants, full primitive color ramp.
