# Getting Started — Build a DBLimp App from Scratch

This guide walks a developer or AI agent from a standard React + Vite
TypeScript scaffold to a running **schema-first DBLimp application**:
dependencies, `appCtrl` bootstrap, `App.tsx`, folder layout, JSON schemas,
routes, controllers, project components, styles, events and the `dbl-utils`
utilities that power the framework.

Reference implementations in this repository:

- [`packages/seed-bs6`](../packages/seed-bs6/README.md) — recommended
  Bootstrap 6 starter (`Vite + React 19 + TypeScript`, explicit `bs6Components`
  map, project component, controller and tests).
- [`packages/seed`](../packages/seed/README.md) — Bootstrap 5 legacy starter
  with additional asset/showcase routes.
- Live component catalog: <https://dblimp.diablitodevops.com/>
- Agent quick contract: [`SKILL.md`](../SKILL.md)
- Migration/upgrade guide: [`docs/architecture/MIGRATION_2.0.md`](./architecture/MIGRATION_2.0.md)

> Versions used below match the v2.0.0 release: stable packages `2.0.0`,
> `@dblimp/bs6@0.1.0-alpha.1`, `@dblimp/editor@0.1.0-alpha.0`. Update version
> numbers if you start from a newer release.

## 0. Mental model (read this first)

1. **Schemas are the UI source.** Pages and components are described with JSON
   (`view`, `content`, `definitions`, `rules`, `routes`) and rendered by the
   engine. JSX is reserved for bootstrapping and imperative widgets.
2. **`appCtrl` is the application bootstrap singleton.** Call `appCtrl.init({...})`
   once with component/controller maps, the root schema, routes, definitions,
   rules, i18n dictionaries, API base URL and initial state. It builds
   `appCtrl.rootSchema` (the processed root route plus nested routes).
3. **Explicit registration.** Packages export plain maps (`coreComponents`,
   `bs6Components`, `bs5Components`, `editorComponents`, ...). There is no
   auto-registration on import. Spread them in `appCtrl.init({ components })`;
   project entries spread last so they can override package components.
4. **Two UI layers.** Reusable widgets extend `JsonRenderComponent` /
   `JsonRenderContainer`; page controllers extend `Controller` and bind state
   to schema sections with `mutations(name, section)`.
5. **Events use `eventHandler`.** Canonical channels are
   `<event>.<componentName>` with `{ [name]: detail }` envelopes (`change.x`,
   `update.x`, `ready.x`, `click.x`, ...). Raw global channels are `location`
   and `global.<key>`.
6. **`@dblimp/core` re-exports `dbl-utils`.** `resolveRefs`, `deepMerge`,
   `eventHandler`, `i18n`, `formatValue` and friends are the foundation under
   schemas, bindings, translations and events.

## 1. Choose the UI package path

| Path | Packages | Bootstrap CSS | When |
| --- | --- | --- | --- |
| **Recommended** | `@dblimp/core@2.0.0`, `@dblimp/bs6@0.1.0-alpha.1`, `@dblimp/icomoon@2.0.0`, `@dblimp/floating@2.0.0` | `bootstrap@6.0.0-alpha.2` | New applications. BS6 mirrors BS5 public component names, so schemas stay compatible. |
| Legacy | `@dblimp/core@2.0.0`, `@dblimp/bs5@2.0.0`, `@dblimp/icomoon@2.0.0`, `@dblimp/floating@2.0.0` | `bootstrap@^5.3.3` | Existing BS5 apps or apps depending on `@dblimp/cms`. |

Requirement: Node `>= 20.18.1`, React `18.3.1+` or `19` (the Vite template
ships React 19), TypeScript.

`@dblimp/core` alone provides the engine, `JsonRender*` bases, `Controller`,
routing (`BrowserRouterSchema`), core containers/media/navigation, event/style
schema helpers and `appCtrl`. A component package supplies the visual widgets
(`Navbar`, `CardContainer`, fields, `Action`, `AioTable`, ...).

## 2. Create a standard React application

```bash
npm create vite@latest my-dblimp-app -- --template react-ts
cd my-dblimp-app
npm install
```

You can use `yarn`, `pnpm` or `npm`; examples below use `npm`. Delete the
template sample UI (`src/App.css`, `src/assets/react.svg`) when you replace
`App.tsx` with the DBLimp bootstrap. Keep `index.html`, `vite.config.ts` and
`tsconfig.json`. Make sure `resolveJsonModule: true` is enabled (see
[`packages/seed-bs6/tsconfig.json`](../packages/seed-bs6/tsconfig.json)) so
JSON schemas can be imported.

> In environments where `NODE_ENV=production` is exported globally (for example
> the Inmortal server), prefix installs/builds with `NODE_ENV=development`.

## 3. Install DBLimp dependencies

### Bootstrap 6 path (recommended)

```bash
npm install \
  @dblimp/core@2.0.0 \
  @dblimp/bs6@0.1.0-alpha.1 \
  @dblimp/icomoon@2.0.0 \
  @dblimp/floating@2.0.0 \
  @floating-ui/react@^0.26.0 \
  @floating-ui/dom@^1.8.0 \
  vanilla-calendar-pro@^3.4.0 \
  bootstrap@6.0.0-alpha.2 \
  react-router-dom@^7.0.0 \
  dbl-utils@^1.0.12
```

### Bootstrap 5 legacy path

```bash
npm install \
  @dblimp/core@2.0.0 \
  @dblimp/bs5@2.0.0 \
  @dblimp/icomoon@2.0.0 \
  @dblimp/floating@2.0.0 \
  @floating-ui/react@^0.26.0 \
  bootstrap@^5.3.3 \
  @popperjs/core@^2.11.8 \
  react-router-dom@^7.0.0 \
  dbl-utils@^1.0.12
```

Why these peers are listed explicitly:

- `@dblimp/core` peers: `react`, `react-dom`, `react-router-dom@^7.0.0`,
  `dbl-utils@^1.0.12`.
- `@dblimp/bs6` / `@dblimp/bs5` peers: `@dblimp/core`, `@dblimp/icomoon`,
  `@dblimp/floating`, Bootstrap (`6.0.0-alpha.2` / `^5.3.3`), React; BS6 also
  declares `@floating-ui/dom@^1.8.0` and `vanilla-calendar-pro@^3.4.0` for its
  combobox/datepicker plugins.
- `@dblimp/floating` peers: `@floating-ui/react@^0.26.0`.
- `@dblimp/icomoon` bundles its default icon catalog (95 icons); no extra
  selection JSON fetch is required. Use `getList()`, `addIcons()` or
  `setIconSet()` when customizing.

### Optional packages

Spread only the packages you install. Each package README lists extra peers.

| Package | Component map | Notes |
| --- | --- | --- |
| `@dblimp/editor@0.1.0-alpha.0` | `editorComponents` | TipTap template editor (`TemplateEditor`, `TemplateEditorField`) + TipTap 3 peers from [`packages/editor/README.md`](../packages/editor/README.md). |
| `@dblimp/cms@2.0.0` | `cmsComponents` | High-level CMS components; peers include bs5, icomoon, floating, splide, moment, object-hash, react-calendar, react-router. |
| `@dblimp/chartjs@2.0.0` | `chartjsComponents` | Chart.js wrappers. |
| `@dblimp/dnd@2.0.0` | `dndComponents` | Drag-and-drop list container. |
| `@dblimp/konva@2.0.0` | `konvaComponents` | Konva/react-konva canvas components. |
| `@dblimp/react-pdf@2.0.0` | `pdfComponents` | PDF rendering components. |
| `@dblimp/splide@2.0.0` | `splideComponents` | Splide slider container. |
| `@dblimp/swiper@2.0.0` | `swiperComponents` | Swiper hero/slider. |
| `@dblimp/tabulator@2.0.0` | `tabulatorComponents` | Tabulator table wrapper. |
| `@dblimp/youtube@2.0.0` | `youtubeComponents` | YouTube player component. |

## 4. Recommended folder structure

```text
my-dblimp-app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx                    # React entry: imports CSS + mounts <App />
    ├── App.tsx                     # mounts BrowserRouterSchema with appCtrl.rootSchema
    ├── app-ctrl.ts                 # appCtrl.init(...): the application contract
    ├── index.css                   # app tokens/theme + container-query styles
    ├── schemas/
    │   ├── root-schema.json        # root layout + outlet + nested routes list
    │   ├── routes/
    │   │   └── home.json           # page schema for the "home" route
    │   └── definitions/            # optional shared JSON definitions/templates
    ├── components/                 # project JsonRenderComponent widgets
    ├── controllers/
    │   └── home-controller.tsx     # page state + mutations + event subscriptions
    └── utils/                      # optional project helpers
```

Responsibilities:

- `app-ctrl.ts` — the single initialization point. Creates no JSX; it wires
  components, controllers, schemas, routes, definitions/rules, i18n, API and
  state, then exports `appCtrl` (and usually `appReady`).
- `schemas/root-schema.json` — root layout (`name`, outlet section, navbar or
  shell) plus `routes: ["$routes/home", ...]`. The root route launches through
  the default `Controller`.
- `schemas/routes/*.json` — one `RouteSchema` per page, with `view.name`,
  `view.path`/`index`, optional `component` controller name, `content` tree and
  optional `definitions`, `rules`, `data`.
- `controllers/*` — extend `Controller`; hold page state, subscribe to
  `eventHandler` channels in `componentDidMount`, return overrides from
  `mutations(name, section)`.
- `components/*` — project widgets extending `JsonRenderComponent` with
  `static template`, `static dependencies`, `static events` and
  `static styleContract`.
- `utils/*` — app-specific helpers (asset resolution, formatting, constants).

## 5. Create `src/app-ctrl.ts`

Register the component maps explicitly. Package maps come first; project
components come last so they can override any package entry.

```ts
// src/app-ctrl.ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";

import HomeController from "./controllers/home-controller";
import homeRoute from "./schemas/routes/home.json";
import rootSchema from "./schemas/root-schema.json";

const components = {
  ...coreComponents,        // JsonRender bases, core containers/media/routing
  ...bs6Components,         // Navbar, CardContainer, Action, fields, AioTable...
  ...floatingComponents,    // FloatingContainer
  ...icomoonComponents,     // Icons
  // ...projectComponents,  // project entries last win over package names
};

appCtrl.init({
  components,
  controllers: { HomeController },
  schema: rootSchema,
  routes: [homeRoute],
  api: "/",
  lang: "en",
  dictionary: {
    en: {
      Home: "Home",
      "Type your name": "Type your name",
    },
  },
  initialState: {
    app: { name: "my-dblimp-app" },
  },
});

export default appCtrl;
```

Swap `bs6Components` for `bs5Components` (and import from `@dblimp/bs5`) when
using the legacy Bootstrap 5 path. Do **not** call `addComponents` manually in
an `appCtrl` project; `appCtrl.init` registers the maps and recursively
registers any `static dependencies` declared by components.

### Async initialization (assets, fetched icons, translations)

If `appCtrl.init` must wait for fetched data, export an `appReady` promise and
resolve it after `init`:

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";

import HomeController from "./controllers/home-controller";
import homeRoute from "./schemas/routes/home.json";
import rootSchema from "./schemas/root-schema.json";

const baseOptions = {
  components: {
    ...coreComponents,
    ...bs6Components,
    ...floatingComponents,
    ...icomoonComponents,
  },
  controllers: { HomeController },
  schema: rootSchema,
  routes: [homeRoute],
  api: "/",
  lang: "en",
};

export const appReady: Promise<void> = fetch("/assets/app-data.json")
  .then((response) => (response.ok ? response.json() : {}))
  .catch(() => ({}))
  .then((data) => {
    appCtrl.init({
      ...baseOptions,
      definitions: [{ appData: data }],
    });
  });

export default appCtrl;
```

Always call `appCtrl.init` exactly once per application boot. See
[`packages/seed/src/app-ctrl.ts`](../packages/seed/src/app-ctrl.ts) for the
full async asset/SVG loading variant.

## 6. Wire `App.tsx` and `main.tsx`

The standard Vite template renders `<App />` from `src/main.tsx`. Keep
`main.tsx` as the CSS + React root entry:

```tsx
// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Replace the template counter UI in `src/App.tsx` with the schema router. If
`appCtrl.init` is synchronous:

```tsx
// src/App.tsx
import { BrowserRouterSchema } from "@dblimp/core";

import appCtrl from "./app-ctrl";

export default function App() {
  return <BrowserRouterSchema routes={appCtrl.rootSchema!} />;
}
```

If initialization is asynchronous (`appReady`), wait for it before mounting
the router:

```tsx
// src/App.tsx
import { useEffect, useState } from "react";
import { BrowserRouterSchema } from "@dblimp/core";

import appCtrl, { appReady } from "./app-ctrl";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    appReady.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return <main className="app-loading">Loading application…</main>;
  }

  return <BrowserRouterSchema routes={appCtrl.rootSchema!} />;
}
```

Notes:

- Importing `./app-ctrl` executes `appCtrl.init` before the render because `App.tsx`
  imports `appCtrl` at module scope.
- `BrowserRouterSchema` uses the browser History API. Use `HashRouterSchema`
  instead for static hosts without SPA fallback rewrites.
- The reference starters mount this loader directly in `src/index.tsx`; keeping
  `App.tsx` as the wrapper is equally valid and fits the stock Vite template.
- For a single schema fragment inside an existing React tree (without routes or
  `appCtrl`), use `useJsonRender(props, schema, options)` or the `JsonRender`
  class from `@dblimp/core`. Most DBLimp apps should use the router layout
  above so controllers, locations and nested routes work consistently.

## 7. Create the first schemas, route and controller

### `src/schemas/root-schema.json`

The root view is the shell. `childrenIn` names the section where nested route
elements (`<Outlet />`) are injected.

```json
{
  "view": {
    "name": "root",
    "path": "/",
    "tag": "div",
    "classes": "app-root",
    "childrenIn": "rootOutlet",
    "content": {
      "rootHeader": {
        "tag": "header",
        "classes": "app-header",
        "content": {
          "brand": {
            "tag": "strong",
            "content": "My DBLimp app"
          },
          "homeLink": {
            "component": "Link",
            "to": "/",
            "content": "Home"
          }
        }
      },
      "rootOutlet": {
        "name": "rootOutlet",
        "tag": "main",
        "classes": "app-main"
      }
    }
  },
  "routes": ["$routes/home"]
}
```

`$routes/home` resolves to the schema registered in `appCtrl.init({ routes })`
whose `view.name` is `"home"`. Nested route schemas can also be declared inline
inside `view.routes`.

### `src/schemas/routes/home.json`

```json
{
  "view": {
    "name": "home",
    "index": true,
    "component": "HomeController",
    "classes": "app-home",
    "content": {
      "introCard": {
        "name": "introCard",
        "component": "CardContainer",
        "childrenIn": true,
        "fullWidth": true,
        "classes": "app-card",
        "content": {
          "introHeader": {
            "name": "introHeader",
            "container": "header",
            "tag": "h1",
            "classes": "h3",
            "content": "Hello DBLimp"
          },
          "introBody": {
            "name": "introBody",
            "container": "body",
            "tag": "div",
            "content": {
              "nameField": {
                "name": "nameField",
                "component": "Field",
                "label": "Name",
                "placeholder": "Type your name"
              },
              "statusMessage": {
                "name": "statusMessage",
                "tag": "p",
                "classes": "mb-0",
                "content": "Type a name to see controller state."
              }
            }
          }
        }
      }
    }
  }
}
```

`view.component` names the controller registered in
`appCtrl.init({ controllers })`. Omit it to use the built-in `Controller`.

### `src/controllers/home-controller.tsx`

Controllers hold page state and return per-section overrides from
`mutations(name, section)`. `this.on(...)` subscriptions are tracked and
auto-cleaned on unmount.

```tsx
// src/controllers/home-controller.tsx
import {
  Controller,
  type ControllerProps,
  type ControllerState,
} from "@dblimp/core";

interface HomeControllerState extends ControllerState {
  name: string;
  message: string;
}

export default class HomeController extends Controller<
  ControllerProps,
  HomeControllerState
> {
  static override jsClass = "HomeController";

  constructor(props: ControllerProps) {
    super(props);
    this.state = {
      ...this.state,
      name: "",
      message: "Type a name to see controller state.",
    };
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("change.nameField", this.handleNameChange);
  }

  protected handleNameChange = (payload: any): void => {
    const value = String(payload?.nameField ?? payload ?? "");
    this.setState({
      name: value,
      message: value ? `Hello, ${value}!` : "Type a name to see controller state.",
    });
  };

  override mutations(
    name: string,
    section: any
  ): { [key: string]: unknown } | void {
    if (name === "statusMessage") {
      return { content: this.state.message };
    }
    return super.mutations(name, section);
  }
}
```

Update any field with an event, for example from a controller action:

```ts
import { emitEvent } from "@dblimp/core";

emitEvent("update.nameField", { value: "" });
```

## 8. Add a project component (schema-first)

Project components extend `JsonRenderComponent`, declare a JSON template and
are registered by name in `appCtrl.init({ components })`.

```tsx
// src/components/status-badge.tsx
import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
} from "@dblimp/core";

export interface StatusBadgeProps extends JsonRenderComponentProps {
  label?: string;
}

const template: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "span",
      classes: "StatusBadge",
      content: "$props/label",
    },
  },
  definitions: {},
};

export default class StatusBadge extends JsonRenderComponent<StatusBadgeProps> {
  static override jsClass = "StatusBadge";
  static override template = template;

  static override events = {
    ready: {
      description: "StatusBadge mounted.",
      payload: {},
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "badge-gap": "0.25rem" },
    slots: ["root"],
  });
}
```

Register it after package maps:

```ts
import StatusBadge from "./components/status-badge";

const components = {
  ...coreComponents,
  ...bs6Components,
  ...floatingComponents,
  ...icomoonComponents,
  StatusBadge,
};
```

Use it in any schema:

```json
{
  "name": "appStatus",
  "component": "StatusBadge",
  "label": "Schema-first"
}
```

Contracts to preserve for every reusable schema component:

- `static template = { view, definitions }` and `static jsClass`.
- `static dependencies = { Name: Component }` for every component referenced
  inside its JSON template (auto-registered when missing; explicit app entries
  win).
- `static events = { change: { description, payload } }` metadata for public
  events, emitted with `this.emit(...)`.
- `static styleContract = defineStyleContract({ container, tokens, slots })`
  and container-query CSS. Never drive layout from JS resize measurements.
- `override mutations(name, section)` for reactive overrides based on props/state.
  See [`packages/seed-bs6/src/components/demo-badge.tsx`](../packages/seed-bs6/src/components/demo-badge.tsx)
  for a full example (template JSON file, dependencies, events, tokens).

## 9. `appCtrl` reference — every option

`appCtrl.init(props: AppControllerProps)` accepts:

| Option | Type | Default | Purpose |
| --- | --- | --- | --- |
| `components` | `Record<string, ComponentType \| ComponentClass \| object>` | `{}` | Explicit component registry used by schemas. Spread package maps + project components; entries spread last win. Dependencies from `static dependencies` register recursively. |
| `controllers` | `Record<string, typeof Controller>` | `{}` | Route controller registry. `view.component` in a route schema selects one; fallback is built-in `Controller` (`TitleController` is also built in). |
| `fields` | `Record<string, any>` | `{}` | Extra field map registered through `addFields`, which also adds them to the component registry. Extension hook; normal fields come from `bs6Components`/`bs5Components`. |
| `schema` | `RouteSchema` | empty root view `{ name: "appEmpty", path: "/", content: "Root empty site" }` | Root application schema (`view`, optional `definitions`, `rules`, `routes`, `data`). Processed into `appCtrl.rootSchema`. |
| `routes` | `RouteSchema[]` | `[]` | Page route schemas indexed by `view.name`. Reference them from `schema.routes` with `$routes/<name>`; duplicate names warn and overwrite. |
| `definitions` | `object \| object[]` | `[]` | Global reusable definitions/templates deep-merged with root/route/component definitions; accessed as `$definitions/key`. |
| `rules` | `object \| object[]` | `[]` | Global `resolveRefs` rules merged before schema rules. Built-in tasks: `iterate`, `join`, `ignore`, `if`; supports custom rule entries. |
| `api` | `string` | `"http://localhost:3000/"` | Base URL joined with request paths by `appCtrl.fetch`. |
| `apiHeaders` | `Record<string, string> \| string` | `{}` | Default headers for `appCtrl.fetch`. String form uses `Key: value|Key2: value2`. |
| `fetchBefore` | `(url, options) => options` | identity | Adjust fetch options before the request (`RequestApp`). |
| `fetchAfter` | `(result) => result` | identity | Transform the resolved response data. |
| `fetchError` | `(error, url) => error` | returns the error | Error fallback/handler for failed or aborted requests. |
| `maxTimeout` | `number` (ms) | `0` | Default per-request timeout for `appCtrl.fetch` (`0` disables timeout). |
| `minTimeout` | `number` (ms) | `1000` | Minimum time before a fetch promise resolves (`minTimeout` helper). |
| `dictionary` | `Record<string, Record<string, string>>` | `{}` | i18n dictionaries passed to `dbl-utils/i18n`; strings in schema content pass through `t(...)`. |
| `lang` | `string` | `"default"` | Global locale set with `setLang`; selects dictionary and date/number formats. Read with `appCtrl.getLang()`. |
| `formatDate` | `Record<string, string>` | `{}` | Per-locale date formats registered with `addFormatDate` (moment tokens, e.g. `"DD/MM/YYYY"`). |
| `formatNumber` | `Record<string, Intl.NumberFormatOptions>` | `{}` | Per-locale number formats registered with `addFormatNumber`. |
| `formatTime` | `Record<string, string>` | `{}` | Per-locale time formats registered with `addFormatTime` (e.g. `"HH:mm"`). |
| `formatDateTime` | `Record<string, string>` | `{}` | Per-locale date-time formats registered with `addFormatDateTime`. |
| `initialState` | `Record<string, any>` | `{}` | Seeds global state keys. Values already stored in `localStorage`/`sessionStorage` under `_gs.<key>` take precedence; otherwise the initial value is used. |
| `icons` | `{ icons: any[] } \| false` | `false` | Legacy/reserved compatibility field; icon sets are registered through `@dblimp/icomoon` (`addIcons`/`setIconSet`/`getList`), not through `appCtrl`. |

### Runtime `appCtrl` surface

| Member | Purpose |
| --- | --- |
| `rootSchema` | Fully resolved root `RouteProps` (with nested `routes`). Pass to `<BrowserRouterSchema routes={appCtrl.rootSchema!} />`. |
| `props` | Snapshot of normalized `init` options. |
| `routes` | Route index keyed by `view.name`. |
| `set(key, value, { storage, dispatch, encrypt })` | Persist in memory + `local` (default), `session` or `null` storage and dispatch `global.<key>`. |
| `get(key)` | Read global state (memory → sessionStorage → localStorage). |
| `remove(key, { storage, dispatch })` | Remove a key from memory and storage. |
| `fetch(url, options)` | Fetch relative to `api` with `query` flattening, JSON body/headers, abort of duplicate in-flight `METHOD+url`, `timeout`, `format` (`json`/`text`/`blob`/`raw`), `fetchBefore`/`fetchAfter`/`fetchError` and `minTimeout`. |
| `addHeaders(headers)` / `removeHeaders(...names)` | Mutate default API headers. |
| `getLang()` | Current language. |
| `getRootDefinitions()` / `getViewDefinitions(name)` / `getGlobalDefinitions()` | Resolved definitions helpers. |
| `buildRootSchema(schema)` | Rebuild/process a route schema (resets route counter). |

Example `fetch` call:

```ts
const users = await appCtrl.fetch("users", {
  query: { page: 2, active: true },
  method: "GET",
  timeout: 8000,
});
```

## 10. Schema bindings, rules and events

### Bindings

| Syntax | Resolves from |
| --- | --- |
| `$props/name`, `$props/name/path` | Section/component props (including values injected by mutations) |
| `$state/key` | Controller/component state |
| `$definitions/key` | Global, route or component definitions |
| `$data/key` | Route `data` / iteration item data |
| `$eval/...` | Computed values during reference resolution |
| `${props/name}` | String interpolation inside a value |
| `ref: "$..."` | Template inheritance / object reuse with overrides |
| `rules` | `resolveRefs` operations (`iterate`, `join`, `ignore`, `if`) |

`childrenIn` (boolean or section name) decides where React children/Outlet are
injected; `static slots = ["header", "footer"]` exposes named schema slots.

### Rules example

```json
{
  "view": {
    "name": "home",
    "content": {
      "list": {
        "name": "usersList",
        "component": "ListContainer",
        "content": "$definitions/userTemplate"
      }
    }
  },
  "data": {
    "totalUsers": "$definitions/usersArr/length"
  },
  "rules": {
    "$definitions/userTemplate": ["iterate", "$definitions/usersArr", "user"]
  }
}
```

Rules can be global (`appCtrl.init({ rules })`), route-level (`schema.rules`) or
component template-level (`static template.rules`). Global definitions/rules
are merged before local ones.

### Events

Canonical channel: `<event>.<componentName>`, payload
`{ [componentName]: detail }`.

```ts
// Subscribe inside a Controller/Component (auto-cleaned on unmount)
this.on("change.nameField", (payload) => {
  const value = payload?.nameField ?? payload;
});

// Cross-component helpers
import {
  emitComponentEvent,
  onComponentEvent,
  offComponentEvent,
  emitEvent,
  onEvent,
  offEvent,
} from "@dblimp/core";

emitComponentEvent("update", "myModal", { open: true }); // -> "update.myModal" { myModal: ... }
```

Use `@dblimp/core/events` helpers in application code; raw channels
`location` and `global.<key>` use `emitEvent`/`onEvent`. Declare metadata in
`static events`. Full contract: [`ADR-004`](./architecture/ADR-004-event-contract.md).

## 11. `dbl-utils` reference (from zero)

`dbl-utils` is the utility library under DBLimp: reference resolution, deep
mutation, events, i18n/formatting, flattening, random/hash helpers and fetch
queue. `@dblimp/core` declares it as a peer dependency and **re-exports its
main entry plus `extractNodeString`**, so both of these work:

```ts
// Convenience: through core (includes core helpers)
import {
  eventHandler,
  resolveRefs,
  deepMerge,
  t,
  formatValue,
  flatten,
  unflatten,
  slugify,
  randomS4,
} from "@dblimp/core";

// Direct / subpath imports (use package exports, no deep node_modules paths)
import resolveRefs from "dbl-utils/resolve-refs";
import { deepMerge, mergeWithMutation, transformJson } from "dbl-utils/object-mutation";
import { addDictionary, setLang, t } from "dbl-utils/i18n";
import formatValue from "dbl-utils/format-value";
import { flatten, unflatten } from "dbl-utils/flat";
import { slugify, randomS4, hash, splitAndFlat, delay } from "dbl-utils/utils";
import FetchQueue from "dbl-utils/fetch-queue";
```

External references:

- API docs: <https://joneldiablo.github.io/dbl-utils/modules.html>
- Repository: <https://github.com/joneldiablo/dbl-utils>
- DeepWiki analysis: <https://deepwiki.com/joneldiablo/dbl-utils>

### Modules used by DBLimp

| Module | Key exports | How it fits |
| --- | --- | --- |
| `resolve-refs` | `resolveRefs` | The schema engine behind `$props`/`$state`/`$definitions`/`$data`, `${...}` interpolation, template inheritance `ref` and `rules` (`iterate`, `join`, `ignore`, `if`). `appCtrl` uses it to build root/routes and merge global definitions/rules. |
| `object-mutation` | `deepMerge`, `mergeWithMutation`, `transformJson` | Deep merges definitions, schema overrides, mutations and i18n config without mutating originals. |
| `i18n` | `t`, `addDictionary`, `setLang`, `getLang`, `formatDate`, `formatTime`, `formatDateTime`, `formatNumber`, `formatCurrency`, `addFormat*`, `trackingTexts` | Translation dictionary and locale formats wired by `appCtrl` options (`dictionary`, `lang`, `formatDate`, `formatNumber`, `formatTime`, `formatDateTime`). Schema text strings are translated with `t(...)`. |
| `format-value` | `formatValue(value, conf)` | Formats values with `conf.format`: `number`, `number-compact`, `currency`, `dictionary`, `date`, `time`, `date-time`/`datetime`; configured by `format*` options and locale. |
| `flat` | `flatten`, `unflatten`, `formatAs`, `addFormatters`, `serialize`, `deserialize` | Flatten/unflatten nested objects, query/parameter handling, serialization helpers. |
| `utils` | `sliceIntoChunks`, `splitAndFlat`, `randomS4`, `randomString`, `hash`, `slugify`, `normalize`, `delay`, `timeChunks`, color helpers | General app helpers (IDs, slugs, hashes, delays, list splitting). |
| `fetch-queue` | `FetchQueue` | Deduplicates concurrent HTTP calls; used by table fetch integrations. |
| `extract-react-node-text` | `extractNodeString` | Extracts text from React nodes (used for messages/labels); also re-exported from `@dblimp/core`. |
| `event-handler` | `eventHandler` (`subscribe`, `dispatch`, `unsubscribe`, wildcard patterns) | Shared event bus under DBLimp events. In app/component code prefer `@dblimp/core` helpers (`Component.emit/on/off`, `emitComponentEvent`, `onComponentEvent`, `emitEvent`, `onEvent`) rather than importing `dbl-utils/event-handler` directly. |

### Practical `dbl-utils` examples

```ts
import { resolveRefs } from "dbl-utils/resolve-refs";

const template = {
  userList: "$buildUserList",
  summary: "$joinItems",
};
const data = { users: ["Alice", "Bob"], items: [1, 2, 3] };
const rules = {
  "$buildUserList": ["iterate", "$users", "user"],
  "$joinItems": ["join", "$items", " + "],
};

resolveRefs(template, data, rules);
// Resolves the rules with the built-in iterate/join tasks (see dbl-utils docs).
```

```ts
import { addDictionary, setLang, t } from "dbl-utils/i18n";

addDictionary({ en: { Welcome: "Welcome" }, es: { Welcome: "Bienvenido" } });
setLang("es");
t("Welcome"); // "Bienvenido"
```

```ts
import formatValue from "dbl-utils/format-value";

formatValue(1234.5, { format: "currency", currency: "USD", formatConf: { currency: "USD" } });
formatValue(new Date(), { format: "date" });
```

```ts
import { deepMerge } from "dbl-utils/object-mutation";

const merged = deepMerge({}, { theme: { dark: false } }, { theme: { dark: true } });
// { theme: { dark: true } }
```

```ts
import { flatten, unflatten } from "dbl-utils/flat";
import { slugify, randomS4 } from "dbl-utils/utils";

flatten({ a: { b: 1 } }); // { "a.b": 1 }
unflatten({ "a.0": 1, "a.1": 2 }); // { a: [1, 2] }
slugify("Hello World"); // "hello-world"
randomS4(); // short random suffix, e.g. "9f3b"
```

## 12. Styles, responsive layout and theme

- Import Bootstrap CSS once in `src/main.tsx` (BS6: `bootstrap/dist/css/bootstrap.css`,
  BS5: `bootstrap/dist/css/bootstrap.min.css`).
- Put app tokens and layout in `src/index.css`; use `--dbl-*` tokens and CSS
  container queries (`container-type: inline-size`, `@container`) instead of JS
  width listeners. Shared breakpoints: `xs 0`, `sm 576`, `md 768`, `lg 1024`,
  `xl 1280`, `2xl 1536`.
- Components expose `static styleContract = defineStyleContract({ container,
  tokens, slots })`, applied via `containerStyle`/`tokenStyle`. SCSS mixins are
  available at `@dblimp/core/styles/responsive`.
- Full responsive contract: [`ADR-003`](./architecture/ADR-003-responsive-style-contract.md).

## 13. Verify, test and run

```bash
npm run dev       # Vite dev server
npm run build     # production build
npm run preview   # preview built app
```

Schema/registration smoke test pattern (Vitest + Testing Library):

```ts
import { appCtrl, getComponents, validateSchemaComponents } from "@dblimp/core";
import rootSchema from "../schemas/root-schema.json";
import homeRoute from "../schemas/routes/home.json";

const issues = validateSchemaComponents(
  [rootSchema.view, homeRoute.view.content],
  getComponents()
);
expect(issues).toEqual([]);
expect(appCtrl.rootSchema?.routes?.length).toBeGreaterThan(0);
```

Also validate that every component referenced in JSON exists in the registered
map; missing components log an error and render a dev placeholder
(`Missing component: <Name>`). When adding new fields/components, add unit tests
and keep source files below 1000 lines.

## 14. Checklist for a new DBLimp app

- [ ] Vite React TS app scaffolded; template sample UI removed.
- [ ] Dependencies installed with matching peers (`@dblimp/core`, UI package,
      Bootstrap pinned version, `react-router-dom@^7`, `dbl-utils@^1.0.12`).
- [ ] `src/app-ctrl.ts` created with explicit component maps, controllers,
      root schema, routes, API/i18n and optional definitions/rules/state.
- [ ] `src/App.tsx` renders `<BrowserRouterSchema routes={appCtrl.rootSchema!} />`
      (waiting for `appReady` when initialization is async).
- [ ] `src/schemas/root-schema.json` has outlet (`childrenIn`) and nested routes;
      `src/schemas/routes/home.json` defines the first page.
- [ ] Controller returns state overrides from `mutations(name, section)` and
      listens with `this.on("change.<field>", ...)`.
- [ ] Project components declare `static template`, `static dependencies`,
      `static events` and `static styleContract`.
- [ ] Styles use Bootstrap import + `--dbl-*` tokens + container queries.
- [ ] `validateSchemaComponents` test passes; `npm run build` succeeds.
