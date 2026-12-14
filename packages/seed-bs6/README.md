# dbl-seed-bs6

Schema-first Vite + React 19 + TypeScript demo application that validates
`@dblimp/bs6` end to end against Bootstrap `6.0.0-alpha.2`.

Use this app as the reference integration for:

- explicit component registration through `appCtrl.init({ components })` maps;
- swapping `@dblimp/bs5` → `@dblimp/bs6` without manual `addComponents`;
- schema-driven components (`GridContainer`, `CardContainer`, `Action`,
  `Navbar`, fields and `AioTable`);
- project components following the metadata triple (`static dependencies`,
  `static events`, `static styleContract`);
- route controllers exposing state through `mutations()`;
- CSS-native responsiveness with `--dbl-*` tokens and `@container` queries.

## Stack

| Dependency | Version / role |
| --- | --- |
| `react`, `react-dom` | `^19` |
| `react-router-dom` | `^7.18.0` (used by `BrowserRouterSchema`) |
| `bootstrap` | `6.0.0-alpha.2` (exact, CSS imported in `src/index.tsx`) |
| `@dblimp/core` | `1.0.3` |
| `@dblimp/bs6` | `0.1.0-alpha.0` |
| `@dblimp/icomoon` | `1.0.3` (bundled default icon set; no `addIcons` needed) |
| `@dblimp/floating` | `1.0.3` |
| Vite / React plugin / TS / Sass | dev tooling |

## Layout

```text
packages/seed-bs6/
├── index.html
├── vite.config.ts              # React plugin + react/react-dom/scheduler aliases
├── tsconfig.json
└── src/
    ├── index.tsx               # imports BS6 CSS, waits appReady, mounts BrowserRouterSchema
    ├── app-ctrl.ts             # appCtrl.init with explicit spread maps
    ├── index.css               # --dbl-* tokens and @container queries
    ├── schemas/
    │   ├── root-schema.json    # root layout + Navbar + outlet + nested routes
    │   └── home-route.json     # home route demo schema
    ├── components/
    │   ├── demo-badge.tsx      # JsonRenderComponent project component
    │   └── demo-badge.json     # JSON template for DemoBadge
    ├── controllers/
    │   └── home-controller.tsx # state, event subscriptions, mutations()
    └── __tests__/
        └── seed-bs6.test.tsx   # registration/schema/render contract tests
```

## Registration contract

`src/app-ctrl.ts` demonstrates the D-07 swap path:

```ts
appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,      // Bootstrap 6 surface, same public names as bs5
    ...icomoonComponents,
    ...floatingComponents,
    DemoBadge,             // project entries win
  },
  controllers: { HomeController },
  schema: rootSchema,
  routes: [homeRoute],
});
```

Do not call `addComponents` manually when using `appCtrl.init`. Components with
JSON templates declare their template references in `static dependencies`
(`AppCtrl` registers missing dependencies recursively).

## Schema demo surface

`src/schemas/root-schema.json` renders the root `Navbar` with router-backed
menu links and an outlet (`childrenIn: "rootOutlet"`) for the nested `home`
route.

`src/schemas/home-route.json` renders, via `HomeController`:

- `CardContainer` hero with `Action` buttons (`Add demo row`, `Reset demo`) and
  the project `DemoBadge`;
- `GridContainer` with two responsive columns;
- bs6 fields: `Field`, `SelectField`, `CheckboxField`;
- `AioTable` with static controller state data (`apiService: false`, no
  network) and `Table` rendered through its template;
- section mutations bound to controller state (`demoBadge`, `actionStatus`,
  `formHint`, `stateBadge`, `contractTable`, `rowsCounter`).

Note: `CardContainer` and `GridContainer` sections pass `childrenIn: true` so
their slot mutations are the only path that renders `props.children` (their
default `childrenIn: false` inherited from `JsonRenderComponent.defaultProps`
would otherwise append the same children after the template).

### DemoBadge project component

`src/components/demo-badge.tsx` extends `JsonRenderComponent`, loads its
template from `demo-badge.json` and declares:

- `static dependencies = { Icons }` for the icon component used in the template;
- `static events` (`ready`, `update`);
- `static styleContract` (inline-size container, `--dbl-badge-*` tokens, slots).

It emits `ready.<name>` through `eventHandler` and re-evaluates its template in
`render()` so controller mutations update props reactively.

### HomeController

`HomeController` initializes `name`, `role`, `subscribed`, `interactions`,
`message` and `rows`, subscribes to canonical channels
(`change.demoNameField`, `change.demoRoleField`, `change.demoSubscribedField`,
`click.addRowAction`, `click.resetAction`) and returns section overrides from
`mutations(name)`. Actions add/reset rows that re-render the `AioTable`; field
changes update the badge, hint text and status copy.

### Styles

`src/index.css` defines `--dbl-seed-*` / `--dbl-*` tokens and uses native
`@container` queries for the page and `DemoBadge`; there is no JS layout resize
measurement. Components expose their own container-query style contracts from
`@dblimp/bs6`.

## Commands

```bash
# from repo root (install once so yarn registers the workspace)
NODE_ENV=development yarn install

NODE_ENV=development yarn workspace dbl-seed-bs6 start    # Vite dev server :3002
NODE_ENV=development yarn workspace dbl-seed-bs6 build    # production build
NODE_ENV=development yarn workspace dbl-seed-bs6 preview  # preview built app

# tests use the root Vitest + jsdom setup
NODE_ENV=development yarn vitest run packages/seed-bs6
```

## Agent rules

- Keep UI in JSON schemas (`src/schemas/**`); use JSX only for imperative
  internals such as the app loader.
- Register components only through `appCtrl.init({ components })` in
  `src/app-ctrl.ts`.
- New schema components must expose `static dependencies`, `static events` and
  `static styleContract` (see `DemoBadge`).
- Use `--dbl-*` tokens and container queries; never measure DOM width in JS to
  drive layout.
- Keep files under 1000 lines and docs in English.
