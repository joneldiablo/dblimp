# ADR-001 — Schema-first registration and component contract

- Status: Accepted and implemented in `feat/schema-first-v2`
- Scope: `@dblimp/core`, all component packages, app bootstrap.

## Context

`dbl-components` registered built-in components as an import side effect. That
made registration implicit, hurt tree-shaking and made it hard to know which
components a schema requires. With Bootstrap 6 and several rewritten families
coming, registration must be explicit and testable.

## Decision

1. Each package exports a plain component map:
   - `coreComponents`, `bs5Components`, `bs6Components`, `cmsComponents`,
     `icomoonComponents`, `floatingComponents`, `splideComponents`,
     `swiperComponents`, `dndComponents`, `chartjsComponents`, `pdfComponents`,
     `konvaComponents`, `tabulatorComponents`, `youtubeComponents`,
     `editorComponents`.
2. Apps register explicitly through `appCtrl.init({ components })`. Packaged
   helpers `addComponent` / `addComponents` remain available for non-appCtrl
   use, but projects using `appCtrl` do not call them directly.
3. `Component` supports `static dependencies = { Name: ComponentCtor }`.
   `addComponent` recursively registers missing dependencies and never
   overrides an explicit project registration.
4. Packages have no registration side effects on import. `JsonRender` shows a
   visible dev placeholder and logs an error when a component is missing.
5. `static styleContract` and `static events` are the metadata a component
   exposes for CSS/container-query and event contracts.
6. Schema-first is mandatory for UI/composition components; low-level
   imperative widgets (canvas, PDF, rich editors) may remain imperative but
   must be registered and wrapped by a schema component when used in schemas.
7. Remove legacy `Group`, `CardGroup`, `GridGroup`. Keep `GroupField`.

## Consequences

- Every app owns its component surface; tree-shaking works when importing
  component subpaths.
- Dependencies are discoverable and auditable (`validateSchemaComponents`).
- Missing registrations are loud in development instead of silently falling
  back to `Component`.
- Project-specific overrides are deterministic: explicit registrations win.

## Related files

- `packages/core/src/component-registry.ts`
- `packages/core/src/components.ts`
- `packages/core/src/schema-utils.ts`
- `packages/seed/src/app-ctrl.ts`
