# Changesets

This folder holds [Changesets](https://github.com/changesets/changesets). Add one whenever you
change a published package:

```bash
pnpm changeset
```

Pick the affected packages and a semver bump (patch/minor/major), then write a short human summary.
CI consumes these on release to version and publish packages. `@ft/docs` (Storybook) is not
published and is ignored.
