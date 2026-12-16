# DBLimp Architecture Decisions

Agent-oriented index of the contracts and decisions for the schema-first
rewrite. Read this before changing `@dblimp/core`, component packages or
schemas.

## Accepted decisions

| ID | Decision | ADR |
| --- | --- | --- |
| D-01 | Duplicate `@dblimp/bs5` into a fresh `@dblimp/bs6` package; bs5 will be deprecated later. No shared runtime between bs5 and bs6. | [ADR-002](./ADR-002-bs6-package.md) |
| D-02 | `@dblimp/bs6` starts at `0.1.0-alpha.x` with `bootstrap` peer pinned to `6.0.0-alpha.2`. | [ADR-002](./ADR-002-bs6-package.md) |
| D-03 | Responsive layout uses native CSS container queries, shared breakpoints and CSS tokens. | [ADR-003](./ADR-003-responsive-style-contract.md) |
| D-04 | Cross-component/app events flow through `eventHandler` with a normalized naming/payload contract. | [ADR-004](./ADR-004-event-contract.md) |
| D-05 | Schema-first is the default, but canvas/PDF/rich editors may stay imperative wrappers registered in the schema registry. | [ADR-001](./ADR-001-schema-registration.md) |
| D-06 | Remove `Group`, `CardGroup`, `GridGroup`. Keep `GroupField`. | [ADR-001](./ADR-001-schema-registration.md) |
| D-07 | `@dblimp/bs6` mirrors `@dblimp/bs5` public names/exports as far as possible so apps can swap `bs5Components` → `bs6Components` transparently. | [ADR-002](./ADR-002-bs6-package.md) |
| D-08 | Vitest + jsdom is the test runner. | [ROADMAP](./ROADMAP.md) |
| D-09 | Commit the explicit-registration baseline before starting parallel rewrite branches. | done (`feat/schema-first-v2`) |

## Non-negotiable rules for agents

1. **Schemas are the primary UI contract.** Prefer JSON templates + bindings
   (`$props`, `$state`, `$definitions`, `$data`, `rules`) over ad-hoc JSX.
2. **No package auto-registration.** Packages export plain component maps; apps
   register explicitly with `appCtrl.init({ components: { ...maps, ...project } })`.
3. **Declare template dependencies.** Every schema-driven component with a JSON
   template must declare `static dependencies = { ... }` for every component name
   used by its template.
4. **Events go through `eventHandler`.** Use the helpers exported from
   `@dblimp/core` (`emitComponentEvent`, `onComponentEvent`, `Component.emit/on/off`).
   Third-party plugins must be bridged; no parallel event systems.
5. **Responsive layout is CSS-first.** Use `@container` + `styleContract`; JS
   measurements are only for optional notifications/adapters, never for layout.
6. **Keep files under 1000 lines.** Split engines/helpers before growing files.
7. **Documentation is English and agent-oriented.** Every package README leads
   with usage/contracts, not marketing copy.
8. **Tests with Vitest.** Add unit tests for new contracts and component parity
   checks. `yarn test` must pass.
9. **Bootstrap 5 is legacy, Bootstrap 6 is the fresh path.** Do not duplicate
   bs6 work back into bs5 unless it is a compatibility fix.

## Workstreams / roadmap

See [ROADMAP.md](./ROADMAP.md).

## Getting started

See [`../GETTING_STARTED.md`](../GETTING_STARTED.md) for the full from-zero
walkthrough (React/Vite scaffold, dependencies, `appCtrl`, `App.tsx`, folder
layout, schemas/controllers/components and the `dbl-utils` reference).

## Releases and migrations

- Current major release: **v2.0.0** (`@dblimp/bs6@0.1.0-alpha.0`,
  `@dblimp/editor@0.1.0-alpha.0`). Upgrade guide:
  [MIGRATION_2.0.md](./MIGRATION_2.0.md).
- BS5 → BS6 component mapping:
  [BS5_TO_BS6_COMPATIBILITY.md](./BS5_TO_BS6_COMPATIBILITY.md).
