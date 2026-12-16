# dbl-seed

Private Bootstrap 5 Vite + React 19 starter that demonstrates the DBLimp v2
schema-first application bootstrap.

## Stack

- React 19, Vite, TypeScript
- Bootstrap 5 + Bootswatch, `@dblimp/core`, `@dblimp/bs5`, `@dblimp/cms`,
  `@dblimp/icomoon` (`2.0.0`)

## Usage

```bash
NODE_ENV=development yarn install
yarn start     # Vite dev server for dbl-seed
yarn build     # production build (root ordered build also builds this app)
```

## What it demonstrates

- Explicit component registration via `appCtrl.init({ components })` using
  `coreComponents`, `bs5Components`, `cmsComponents` and `icomoonComponents`.
- Default icons come from the single bundled `@dblimp/icomoon` catalog
  (`getList()`), so the starter no longer fetches a duplicate `selection.json`.
- Schema/route/controller architecture (`packages/seed/src/app-ctrl.ts`).
- JSON templates, bindings, `mutations()` and `eventHandler` events.
- Bootstrap 5 legacy styling. For the fresh Bootstrap 6 path use
  [`packages/seed-bs6`](../seed-bs6/README.md).

## Documentation

- Live component showcase: <https://dblimp.diablitodevops.com/>
- Agent skill: [`SKILL.md`](../../SKILL.md)
- Migration guide: [`docs/architecture/MIGRATION_2.0.md`](../../docs/architecture/MIGRATION_2.0.md)
