# DBLimp Monorepo

Schema-first React component framework and utilities for declarative web
applications. This file is written for **AI agents and developers** who need to
understand and extend the repository quickly. **Schemas are the primary UI
contract.**

> **Release v2.0.3:** `@dblimp/core` is `2.0.2`, the remaining stable
> packages are `2.0.0`; `@dblimp/bs6` is `0.1.0-alpha.1` and
> `@dblimp/editor` is `0.1.0-alpha.0`.
> See the upgrade guide:
> [`docs/architecture/MIGRATION_2.0.md`](./docs/architecture/MIGRATION_2.0.md).
> **Agent skill:** [`SKILL.md`](./SKILL.md) (usage, architecture, contracts,
> commands and live demo link).
> **Build an app from scratch:** [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md)
> (Vite/React scaffold, dependencies, `appCtrl`, `App.tsx`, folder layout,
> schemas/controllers, component pattern and `dbl-utils` reference).
> **Token-efficiency claim (design only, not measured):** [`docs/benchmark/token-efficiency/README.md`](./docs/benchmark/token-efficiency/README.md).
> **Live component showcase:** <https://dblimp.diablitodevops.com/>

## Security: schemas are trusted code

@dblimp renders schemas as UI, including raw HTML in the places that
support it (for example through `html-react-parser` in core and
`innerHTML` in the editor). Treat schemas the way you treat source code:
only render schemas you wrote or fully trust.

Never render a schema or HTML string that comes from an untrusted user,
a CMS field anyone can edit, or a third party, without sanitizing it
first (for example with DOMPurify) and validating it against your own
allowlist of components and props. An attacker who controls a schema
controls what your app renders — the same as an attacker who controls
your JSX.

## Agent quick rules (read first)

1. **Describe UI with JSON schemas first.** Components are composed with
   `view`, `definitions`, `rules` and bindings (`$props`, `$state`,
   `$definitions`, `$data`). Use JSX only for imperative internals or
   non-schema widgets.
2. **Schema-driven components** extend `JsonRenderComponent` (template-based
   component) or `JsonRenderContainer` (layout/controller-driven). Controllers
   handle state/logic and expose it to the schema via `mutations()`.
3. **Register explicitly.** Packages export plain component maps; apps spread
   them into `appCtrl.init({ components })`. There is no auto-registration on
   import.
4. **Declare template dependencies.** Components whose template references
   other component names must declare `static dependencies = { Name: Ctor }`.
   `addComponent` registers missing dependencies recursively; explicit project
   registrations always win.
5. **Events go through `eventHandler`.** Use `@dblimp/core/events` helpers
   (`emitComponentEvent`, `onComponentEvent`, `Component.emit/on/off`).
   Channels are `<event>.<componentName>` with payload `{ [name]: detail }`.
6. **Responsive layout is CSS-first.** Use native container queries,
   `styleContract`, tokens and shared breakpoints. Do not measure DOM width in
   JS to drive layout.
7. **Bootstrap 5 is legacy; Bootstrap 6 is the fresh path.**
   `@dblimp/bs5` will eventually be deprecated. `@dblimp/bs6` is a fresh copy
   pinned to `bootstrap@6.0.0-alpha.2` and keeps public names compatible so
   apps can swap `bs5Components` → `bs6Components`.
8. **Keep files under 1000 lines, tests with Vitest, docs in English.**
   Architecture decisions live in [`docs/architecture/`](./docs/architecture/README.md).

## Package map

| Package | Status | Description |
| :--- | :--- | :--- |
| [`@dblimp/core`](packages/core/README.md) | stable | Engine (`JsonRender`, `JsonRenderComponent`, `JsonRenderContainer`, `appCtrl`), registry, controllers, routing, forms base, events/style contracts, responsive helpers. |
| [`@dblimp/bs5`](packages/bs5/README.md) | legacy | Bootstrap 5 components: actions, containers, fields, navigation, table. Export map `bs5Components`. |
| [`@dblimp/bs6`](packages/bs6/README.md) | alpha | Bootstrap 6 alpha fresh implementation: actions, containers, forms/controls, navigation, tables (`Table` + `AioTable`/`DataTable`). Mirrors bs5 public surface; export map `bs6Components`. |
| [`@dblimp/cms`](packages/cms/README.md) | stable | High-level CMS components with JSON templates (`HeaderBlog`, `ArticlesList`, `BlogPost`, cards, notifications, `OpeningHours`, `CalendarField`, ...). Export map `cmsComponents`. |
| [`@dblimp/editor`](packages/editor/README.md) | alpha | TipTap-powered HTML template editor (`TemplateEditor`, `TemplateEditorField`) with clickable `{variables}`, media upload events and HTML source mode. Export map `editorComponents`. |
| [`@dblimp/icomoon`](packages/icomoon/README.md) | stable | Vector icon component (`Icons`) and icon registration. Export map `icomoonComponents`. |
| [`@dblimp/floating`](packages/floating/README.md) | stable | Floating UI containers (`FloatingContainer`). Export map `floatingComponents`. |
| [`@dblimp/splide`](packages/splide/README.md) | stable | Splide slider container (`SlideContainer`). Export map `splideComponents`. |
| [`@dblimp/swiper`](packages/swiper/README.md) | stable | Swiper hero/slider (`HeroContainer`, `Hero`). Export map `swiperComponents`. |
| [`@dblimp/dnd`](packages/dnd/README.md) | stable | Drag-and-drop list container (`DndListContainer`). Export map `dndComponents`. |
| [`@dblimp/chartjs`](packages/chartjs/README.md) | stable | Declarative Chart.js wrappers. Export map `chartjsComponents`. |
| [`@dblimp/konva`](packages/konva/README.md) | stable | Konva/react-konva canvas components. Export map `konvaComponents`. |
| [`@dblimp/react-pdf`](packages/react-pdf/README.md) | stable | PDF components via `@react-pdf/renderer`. Export map `pdfComponents`. |
| [`@dblimp/tabulator`](packages/tabulator/README.md) | stable | Tabulator table wrapper. Export map `tabulatorComponents`. |
| [`@dblimp/youtube`](packages/youtube/README.md) | stable | YouTube player component. Export map `youtubeComponents`. |
| `dbl-seed` | starter | Vite + React 19 demo app showing appCtrl, schemas, registry maps and preview screens (Bootstrap 5 legacy). |
| `dbl-seed-bs6` | starter | Vite + React 19 + Bootstrap 6 demo app exercising `bs6Components` with schemas: Navbar, Grid/Card containers, Field/Select/Checkbox, Action, AioTable and a project schema component (`DemoBadge`). |
| [`dbl-showcase`](packages/showcase/README.md) | workbench | Storybook-like showcase with package → folder → story tree, isolated preview iframe per story (BS5/BS6 CSS split), width/container-query toolbar, live `eventHandler` log and Playwright e2e hooks. 168 stories across all packages + core. |

## Registration contract (explicit, no side effects)

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { cmsComponents } from "@dblimp/cms";
import { editorComponents } from "@dblimp/editor";
import { icomoonComponents } from "@dblimp/icomoon";
import { floatingComponents } from "@dblimp/floating";
import { splideComponents } from "@dblimp/splide";
import { swiperComponents } from "@dblimp/swiper";
import { projectComponents } from "./components";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...cmsComponents,
    ...editorComponents,
    ...icomoonComponents,
    ...floatingComponents,
    ...splideComponents,
    ...swiperComponents,
    ...projectComponents, // project entries win
  },
  // controllers, schema, routes, definitions, api, ...
});
```

- **Using `appCtrl`?** Do not call `addComponents` manually; `appCtrl.init`
  registers the map.
- **Dependencies:** if `HeaderBlog` uses `GridContainer`, `Image`,
  `SlideContainer` in its template, it declares:
  ```ts
  static dependencies = { GridContainer, Image, SlideContainer };
  ```
  Registering `HeaderBlog` registers missing dependencies automatically.
- **Selective imports:** import only what you need from subpaths:
  ```ts
  import GridContainer from "@dblimp/core/containers/grid-container";
  import Action from "@dblimp/bs5/actions/action";
  ```
- **Missing component in development:** `JsonRender` logs an error and renders
  `Missing component: <Name>` instead of silently falling back.
- **Validation:** `validateSchemaComponents(schema, registeredMap)` from
  `@dblimp/core/schema-utils` reports unregistered component references.

## Schema model

A route schema is a JSON object with `view`, optional `definitions` and
`routes`:

```json
{
  "view": {
    "name": "home",
    "path": "/",
    "component": "HomeController",
    "content": {
      "hero": {
        "name": "hero",
        "component": "HeaderBlog",
        "title": "$state/hero/title",
        "imageSrc": "$props/imageSrc"
      }
    }
  },
  "definitions": {
    "path": "/"
  }
}
```

Common binding conventions:

| Syntax | Source |
| :--- | :--- |
| `$props/name` | Component props (including values injected by mutations) |
| `$state/key` | Controller/component state |
| `$definitions/key` | Reusable definitions from global/route/component templates |
| `$data/key` | Iteration/item data (`$data/...`) |
| `$eval/...` | Values computed during `resolveRefs` |
| `rules` | `resolveRefs` rules (join, iterate, if, ignore, ...) |

Component contracts:

- `static template = schema` → `{ view, definitions }` JSON for
  `JsonRenderComponent`.
- `static slots = ["title", "description"]` → slots built by `JsonRender` and
  passed as React nodes.
- `mutations(name, conf)` → returns reactive overrides for schema sections
  (bind state/props, toggle `active`, replace `content`, merge `style`/`_props`).
- `childrenIn` → match a section name to inject React children in that spot.
- `static dependencies` → component names used inside the template JSON.

See `packages/cms/src/components/header-blog/` and
`packages/seed/src/app-ctrl.ts` for canonical examples.

## Events contract

`eventHandler` is the single bus for cross-component/app communication.

```ts
// inside a Component subclass
this.emit("change", { value: "hello" });
// dispatches "change.<componentName>" with { [componentName]: detail }

this.on("update", (payload) => { /* ... */ }); // auto-cleaned on unmount
```

- Channel format: `<event>.<componentName>` (`ready.x`, `change.x`,
  `update.x`, `open.x`, `close.x`, `select.x`, `submit.x`, `invalid.x`).
- Raw/global channels: `location`, `global.<key>` via `emitEvent`/`onEvent`.
- Declare metadata with `static events = { change: { description, payload } }`.
- Bridge third-party plugins (Bootstrap, Swiper, Splide, Konva) into the bus;
  do not add a parallel event system.
- Full contract: [`ADR-004`](./docs/architecture/ADR-004-event-contract.md).

## Responsive styles contract

Layout responsiveness is CSS-native (container queries), replacing JS
`ResizeSensor`/breakpoint logic.

| Breakpoint | px |
| :--- | ---: |
| `xs` | 0 |
| `sm` | 576 |
| `md` | 768 |
| `lg` | 1024 |
| `xl` | 1280 |
| `2xl` | 1536 |

```tsx
import {
  defineStyleContract,
  containerStyle,
  tokenStyle,
  responsiveCss,
} from "@dblimp/core";

class Card extends JsonRenderComponent<CardProps> {
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "card-pad": "1rem" },
    slots: ["root", "header", "body"],
  });
}
```

SCSS mixins live in `@dblimp/core/styles/responsive`
(`dbl-container`, `dbl-container-up`, `dbl-container-below`,
`dbl-container-between`); TS breakpoint helpers live in
`@dblimp/core/responsive/breakpoints`. Full contract:
[`ADR-003`](./docs/architecture/ADR-003-responsive-style-contract.md).

## Installation and development

> In environments where `NODE_ENV=production` is exported globally (e.g., the
> Inmortal server), prefix installs/builds with `NODE_ENV=development` so dev
> dependencies (TypeScript, Vitest) are installed.

```bash
NODE_ENV=development yarn install
yarn build          # ordered build: core -> plugins -> bs5 -> bs6 -> cms -> apps -> showcase
yarn test           # Vitest + jsdom (unit/integration)
yarn test:watch
yarn clean
yarn start          # dbl-seed Vite dev server
yarn start:bs6      # dbl-seed-bs6 Vite dev server (port 3002)
yarn start:showcase # dbl-showcase workbench (port 4399)
yarn e2e            # Playwright e2e against built showcase (builds + previews on 4399)
yarn e2e:headed
```

Package-level scripts:

```bash
yarn workspace @dblimp/core run build
yarn workspace @dblimp/bs6 run build
yarn vitest run packages/core/src/__tests__/component-registry.test.ts
```

## Showcase and E2E workbench

`packages/showcase` (`dbl-showcase`) is a Storybook-like workbench organized by
**package → folder → story**:

- Every package has its own folder tree and stories (Core, BS6 Actions/Containers/Display/Fields/Navigation/Tables, Design System Bootswatch 6 gallery, BS5, CMS, Editor, IcoMoon, Floating, Splide, Swiper, DnD, Chart.js, Konva, React PDF, Tabulator, YouTube).
- Each story renders in an **isolated iframe** that loads Bootstrap 5 or
  Bootstrap 6 CSS depending on the package, so both ecosystems can be tested
  side by side without style collisions.
- Toolbar width presets (`360/480/768/1024/full`) exercise container queries;
  the event bus panel mirrors `eventHandler` dispatches from the preview.
- The **Atributos** (Attributes) button opens a live property editor modal built from each
  story's exported `attributes` metadata (string, textarea, number, range,
  boolean, select, json, color) and sends edits back to the preview as props
  (`attributes-button`, `attributes-modal`, `attribute-<name>`,
  `attributes-reset`).
- Stories are hash-addressable (`/#bs6/fields/select`) and expose stable
  `data-testid` hooks. Playwright e2e (`e2e/`) covers every story load plus
  interactive workbench flows (modal, drawer, dropdown, tabs, fields,
  navigation, AioTable pagination/filters/selection/states, responsive width).
- Live documentation: **https://dblimp.diablitodevops.com/** (static `packages/showcase/dist` build served from Extensa via `seo-ctrl` on port 3001 and the `dbldevops` Cloudflare tunnel; DNS is covered by the existing `*.diablitodevops.com` wildcard CNAME to the tunnel).
- See [`packages/showcase/README.md`](packages/showcase/README.md).

## Template editor package (`@dblimp/editor`)

- Version: `0.1.0-alpha.0`, wrapper over TipTap/ProseMirror.
- Components: `TemplateEditor` and `TemplateEditorField` (`editorComponents`).
- Basic HTML WYSIWYG toolbar (headings, lists, quote, code, links, images,
  alignment, undo/redo) plus HTML source mode.
- Clickable `{variable}` / `{{variable}}` chips rendered as inline atoms and
  serialized back to clean `{key}` tokens.
- Media uploads via `mediaUploader` (picker, paste, drop) with `upload.start`,
  `upload.progress`, `upload.end` and `upload.error` events; falls back to
  local data URLs with `FileReader`.
- Events: `change`, `update`, `insertVariable`, `focus`, `ready` (field adds
  `invalid`), exposed through `eventHandler`.
- Peer dependencies: TipTap 3 packages and `@dblimp/core@^2.0.0`; see
  [`packages/editor/README.md`](packages/editor/README.md).

## Bootstrap 6 package (`@dblimp/bs6`)

- Version: `0.1.0-alpha.1`, peer `bootstrap@6.0.0-alpha.2`.
- Fresh independent copy of `@dblimp/bs5`; BS5 will be deprecated later.
- Complete families: **Actions**, **Containers**, **Display**
  (`bs6Display`: `Avatar`, `AvatarGroup`, `Chip`, `Stepper`), **Forms/controls**
  (`bs6Fields`, including BS6 alpha 2 `ComboboxField`, `DatepickerField`,
  `OTPInputField`, `PasswordStrengthField`), **Navigation** (`bs6Navigation`)
  and **Tables** (`bs6Tables`: `Table`, `AioTable`, `DataTable`).
  `Group`/`CardGroup`/`GridGroup` removed; `GroupField` kept.
- Swap compatibility: replace `bs5Components` with `bs6Components` in
  `appCtrl.init` without touching schemas; compatibility test asserts every
  `bs5Components` key exists in `bs6Components`.
- Bootstrap 6 alpha module mapping: uses ESM `bootstrap/js/dist/collapse.js`,
  `dialog.js`, `drawer.js`, `menu.js` (not bs5's `modal.js`/`dropdown.js`/
  `offcanvas.js`). `ModalContainer`→`<dialog>`+`Dialog`,
  `OffcanvasContainer`→`drawer`+`Drawer`, `Dropdown*`→`menu`+`Menu`.
- Uses Bootstrap 6 tokens/CSS variables, prefix utilities (`md:d-none`), ESM JS
  plugins, CSS Grid and container queries; no `@import "~bootstrap"`.
- The Design System section in showcase includes a Bootswatch 6 theme gallery
  with all 26 Bootswatch themes + default BS6, switchable live from the page.
- Details and migration checklist:
  [`ADR-002`](./docs/architecture/ADR-002-bs6-package.md).

## Roadmap and contributing

- Multi-agent plan, epics and waves:
  [`docs/architecture/ROADMAP.md`](./docs/architecture/ROADMAP.md).
- Accepted decisions:
  [`docs/architecture/README.md`](./docs/architecture/README.md).
- Legacy `Group`, `CardGroup`, `GridGroup` were removed; `GroupField` stays.
- `static dependencies`, `static events`, `static styleContract` are the
  metadata triple every schema component should expose where applicable.
- Keep PRs/commits focused, add Vitest tests, update English docs, and do not
  exceed 1000 lines per file.

## License

MIT
