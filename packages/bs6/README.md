# @dblimp/bs6

Bootstrap 6 alpha component package for DBLimp schema-first applications.

## Status

Alpha (`0.1.0-alpha.x`), pinned to `bootstrap@6.0.0-alpha.2`. This package is a
fresh, independent copy of the `@dblimp/bs5` component surface so it can evolve
with Bootstrap 6 tokens, prefixes (`md:d-none`), CSS Grid and container queries
without carrying compatibility constraints from Bootstrap 5.

## Compatibility contract (D-07)

Keep public export names aligned with `@dblimp/bs5` so migration can be as
transparent as possible:

```ts
// Before
import { bs5Components } from "@dblimp/bs5";
// After
import { bs6Components } from "@dblimp/bs6";
```

Both maps are spread into `appCtrl.init({ components })`. Component names in
schemas stay stable (`GridContainer`, `Action`, `SelectField`, `Navigation`,
`Table`, ...). Breaking changes that cannot be hidden must be documented in the
migration table.

## Development

- Build: `yarn workspace @dblimp/bs6 run build`
- Tests: `yarn vitest run`
- Follow `docs/architecture/ADR-002-bs6-package.md` and
  `docs/architecture/ADR-003-responsive-style-contract.md`.
