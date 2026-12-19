---
name: dblimp
description: Work on the DBLimp schema-first React monorepo (@dblimp/core, @dblimp/bs6, @dblimp/bs5, CMS, widgets, showcase). Use when creating or modifying schemas/components, registering component maps, working with the eventHandler contract, responsive style contracts, ScrollContainer/ScrollBar, showcase stories/attributes, Playwright e2e or release/build preparation.
---

# DBLimp — Agent Skill

DBLimp is a **schema-first React component framework** and monorepo. JSON schemas
(`view`, `definitions`, `rules`, bindings) are the primary UI contract. This
skill is the fast entry point for agents; detailed contracts live in
`docs/architecture/`.

> **Security:** schemas are trusted code. Never build or render a schema
> from untrusted user input or third-party HTML without sanitizing it
> (e.g. DOMPurify) and validating components/props against an allowlist.
> If a task asks you to render user-supplied schemas, flag this first.

## Live demo and documentation

- **Component showcase (live website):** <https://dblimp.diablitodevops.com/>
- Local showcase: <http://127.0.0.1:4399/> (`yarn start:showcase`)
- Story deep link example: `https://dblimp.diablitodevops.com/#bs6/fields/select`
- From-zero project guide: [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md)
  (scaffold Vite/React, install peers, `appCtrl`, `App.tsx`, folder structure,
  schemas/controllers/components, every `appCtrl` option and `dbl-utils`)
- Upgrade guide: [`docs/architecture/MIGRATION_2.0.md`](./docs/architecture/MIGRATION_2.0.md)
- Architecture index: [`docs/architecture/README.md`](./docs/architecture/README.md)
- BS5 → BS6 migration: [`docs/architecture/BS5_TO_BS6_COMPATIBILITY.md`](./docs/architecture/BS5_TO_BS6_COMPATIBILITY.md)

## Current versions

- Published packages (`@dblimp/core`, `@dblimp/bs5`, `@dblimp/cms`, `@dblimp/icomoon`,
  `@dblimp/floating`, `@dblimp/splide`, `@dblimp/swiper`, `@dblimp/dnd`,
  `@dblimp/chartjs`, `@dblimp/konva`, `@dblimp/react-pdf`, `@dblimp/tabulator`,
  `@dblimp/youtube`): **2.0.0** (`latest`); `@dblimp/bs6`: **0.1.0-alpha.1**
  (`alpha` dist-tag); `@dblimp/editor`: **0.1.0-alpha.0** (`alpha`)
- Bootstrap 6 package: **`@dblimp/bs6@0.1.0-alpha.1`** (peer
  `bootstrap@6.0.0-alpha.2`, DBLimp peers `^2.0.0`); TipTap editor package:
  **`@dblimp/editor@0.1.0-alpha.0`**
- Private apps: `dbl-seed`, `dbl-seed-bs6`, `dbl-showcase` (not published)

## Repository map

| Path | Purpose |
| --- | --- |
| `packages/core` | Engine: `JsonRender`, `JsonRenderComponent`, `JsonRenderContainer`, `Component`, `appCtrl`, controllers/routing, registry, events, responsive/style contracts, fields/forms, `ScrollBar`, `ScrollContainer`. |
| `packages/bs6` | Fresh Bootstrap 6 alpha component package. Actions, containers, fields/controls, navigation, `Table`/`AioTable`/`DataTable`. |
| `packages/bs5` | Legacy Bootstrap 5 components (keep compatible; planned deprecation). |
| `packages/cms` | Schema-first CMS components (`HeaderBlog`, `ArticlesList`, `BlogPost`, cards, notifications, calendar, images...). |
| `packages/editor` | TipTap wrapper package (`TemplateEditor`, `TemplateEditorField`) for HTML templates with clickable `{variables}`, media uploads and HTML source mode. Export map `editorComponents`. |
| `packages/{icomoon,floating,splide,swiper,dnd,chartjs,konva,react-pdf,tabulator,youtube}` | Focused component packages with explicit component maps. |
| `packages/seed` | Private Bootstrap 5 Vite/React 19 starter. |
| `packages/seed-bs6` | Private Bootstrap 6 schema-first pilot app. |
| `packages/showcase` | Storybook-like workbench with 168 stories (incl. Bootswatch 6 theme gallery), editable attributes modal, event log, isolated BS5/BS6 iframes. |
| `e2e/` | Playwright suite for all stories and workbench interactions. |
| `docs/GETTING_STARTED.md` | Complete from-zero guide: React/Vite scaffold, dependencies, `appCtrl`, `App.tsx`, folder layout, schemas, controllers, components and `dbl-utils` reference. |
| `docs/architecture/` | ADRs, roadmap, migration guides. |
| `release.sh` | Release/publish script (private packages skipped; `VERSION_BUMP=major\|minor\|patch`; `--continue` resumes npm publishing). |

## Quick start (development)

```bash
export NODE_ENV=development   # required on servers where NODE_ENV=production is global
yarn install
yarn test                     # Vitest + jsdom (35 files / 239 tests)
yarn build                    # ordered build: core -> packages -> seeds -> showcase
yarn e2e                      # Playwright; builds + previews showcase on :4399
yarn start                    # dbl-seed (Bootstrap 5 starter)
yarn start:bs6                # dbl-seed-bs6 (Bootstrap 6 pilot)
yarn start:showcase           # showcase on http://127.0.0.1:4399
```

Useful focused commands:

```bash
yarn vitest run packages/core/src/__tests__/component-registry.test.ts
yarn workspace @dblimp/core run build
yarn workspace @dblimp/bs6 run build
yarn workspace dbl-showcase build
```

## Core contract (read before editing)

1. **Schemas first.** Describe UI with `view`, `definitions`, `rules`, slots and
   bindings (`$props`, `$state`, `$definitions`, `$data`, `${...}` interpolation).
   JSX is for imperative wrappers/non-schema widgets only.
2. **Explicit registration.** Packages export plain component maps; apps spread
   them into `appCtrl.init({ components })`. Never rely on import side effects.
3. **Declare dependencies.** Schema templates that reference another component
   name must declare `static dependencies = { Name: Component }`. Registration
   recursively registers missing dependencies; explicit project entries win.
4. **Events through `eventHandler`.** Use `<event>.<name>` channels with payload
   `{ [name]: detail }` via `emitComponentEvent`, `onComponentEvent`,
   `offComponentEvent`, or `Component.emit/on/off`. Raw/global channels use
   `emitEvent/onEvent`. Declare metadata in `static events`.
5. **CSS-first responsiveness.** Use container queries, `styleContract`,
   `containerStyle`, `tokenStyle`, `responsiveCss`, and `--dbl-*` tokens. Do not
   measure DOM width in JS to drive layout.
6. **File limit < 1000 lines**, strict TypeScript, Vitest tests for contracts,
   English documentation.

### Building an app from scratch

Follow [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md) when creating a
new standalone React + Vite + TypeScript app. It covers:

1. `npm create vite@latest ... -- --template react-ts` and exact DBLimp peer
   installs for BS6 (`@dblimp/core`, `@dblimp/bs6`, `@dblimp/icomoon`,
   `@dblimp/floating`, `@floating-ui/react`, Bootstrap `6.0.0-alpha.2`,
   `react-router-dom@^7`, `dbl-utils@^1.0.12`) or BS5 legacy.
2. `src/app-ctrl.ts` (`appCtrl.init`) with explicit spread maps, controllers,
   root schema, routes, definitions/rules, API/i18n and state; async `appReady`
   pattern when assets are fetched first.
3. Replacing the Vite template `src/App.tsx` with
   `<BrowserRouterSchema routes={appCtrl.rootSchema!} />` (and waiting for
   `appReady` before mounting when needed) and keeping `src/main.tsx` for
   Bootstrap CSS + React root.
4. Folder layout (`schemas/`, `schemas/routes/`, `controllers/`, `components/`,
   `utils/`), minimal `root-schema.json` + `home.json` + `HomeController`, and a
   schema-first project component example.
5. Reference tables for every `AppControllerProps` option and runtime method,
   schema bindings/rules/events, and `dbl-utils` modules/imports/documentation
   links.

`dbl-utils` is a peer dependency of `@dblimp/core` and is re-exported from it.
Key references: <https://joneldiablo.github.io/dbl-utils/modules.html>,
<https://github.com/joneldiablo/dbl-utils>. Use `@dblimp/core` event helpers in
app/component code; direct subpath imports such as `dbl-utils/resolve-refs`,
`dbl-utils/object-mutation`, `dbl-utils/i18n`, `dbl-utils/flat` and
`dbl-utils/utils` are documented in the guide.

### Registration example

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { cmsComponents } from "@dblimp/cms";
import { editorComponents } from "@dblimp/editor";
import { icomoonComponents } from "@dblimp/icomoon";
import { floatingComponents } from "@dblimp/floating";
import { splideComponents } from "@dblimp/splide";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...cmsComponents,
    ...editorComponents,
    ...icomoonComponents,
    ...floatingComponents,
    ...splideComponents,
    ...projectComponents, // project entries win
  },
  controllers: { HomeController },
  schema: rootSchema,
  routes: [homeRoute],
});
```

Other exported maps: `bs5Components`, `swiperComponents`, `dndComponents`,
`chartjsComponents`, `konvaComponents`, `pdfComponents`, `tabulatorComponents`,
`youtubeComponents`, `editorComponents`.

### Component implementation pattern

```ts
import React from "react";
import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
} from "@dblimp/core";

export default class Card extends JsonRenderComponent<CardProps> {
  static jsClass = "Card";
  static dependencies = { Icons: IconsComponent };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "card-pad": "1rem" },
    slots: ["root", "body"],
  });
  static template: ComponentTemplateSchema = {
    view: {
      root: { name: ["$props/name", "root"], tag: "div", content: "$props/children" },
    },
    definitions: {},
  };
  static events = {
    change: { description: "Value changed", payload: { value: "string" } },
  };
  override mutations(sectionName: string, section: any) {
    // return reactive overrides based on live props/state
    return super.mutations(sectionName, section);
  }
}
```

- `JsonRenderComponent` / `JsonRenderContainer` re-resolve templates and sync
  `JsonRender` props/children on every render.
- `mutations(name, conf)` returns overrides (`active`, `content`, `classes`,
  `_props`, `style`, slots...). Use it to bind state/props reactively.
- `childrenIn` (boolean or section name) decides where React children are
  injected. BS6 containers default to `${name}-slot`; `childrenIn: true` places
  children directly in templates that support it.
- `static slots = ["header", "footer"]` lets `JsonRender` build slot props.

### Schema bindings

| Syntax | Meaning |
| --- | --- |
| `$props/name` | Component props |
| `$state/key` | Component/controller state |
| `$definitions/key` | Shared definitions |
| `$data/key` | Iteration item data |
| `$eval/...` | Computed value during `resolveRefs` |
| `${props/name}` | String interpolation |
| `rules: { iterate, join, if, ignore }` | `resolveRefs` operations |
| `ref: "$..."` | Expand an object/primitive and merge overrides |

Validate schemas with `validateSchemaComponents(schema, registeredMap)` from
`@dblimp/core/schema-utils` (or `collectSchemaComponents`). Missing components
render a dev placeholder (`Missing component: <Name>`) and log an error.

## Events examples

```ts
// Component subclass
this.emit("change", { value }); // change.<name> with { [name]: { value } }
this.on("update", (payload) => { /* detail = payload[name] */ }); // auto-cleaned

// Cross-component
emitComponentEvent("update", "myModal", { open: true });
onComponentEvent("change", "myField", (payload) => { ... }, owner);
offComponentEvent("change", "myField", owner);
```

`Action` `open="myModal"` / `close="myModal"` emit `update.myModal` with
`{ open: true/false }`. `ModalContainer`, `OffcanvasContainer`, `PanelContainer`
listen on their own name.

## Responsive style contract

Breakpoints: `xs 0`, `sm 576`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

```ts
static styleContract = defineStyleContract({
  container: "inline-size",
  tokens: { "card-pad": "1rem" },
  slots: ["root", "body"],
});
```

```scss
@import "@dblimp/core/styles/responsive";
@include dbl-container-up(md) { /* styles */ }
```

BS6 uses Bootstrap 6 prefixes (`md:col-4`, `md:d-none`) and tokens; no JS resize
layout. `onResize` on BS6 containers is a notification adapter only.

## Components cheat sheet

- **Core containers:** `Container`, `GridContainer`, `FlexContainer`,
  `ListContainer`, `DetailsContainer`, `FormContainer`, `ProportionalContainer`,
  `FullscreenContainer`, `AutoResponsiveContainer`, `FetchContainer`,
  `GridSwitchContainer`, `JsonRenderContainer`, `ScrollContainer`.
- **Core media/navigation:** `Image`, `Svg`, `SvgImports`, `Video`, `Link`,
  `NavLink`.
- **Core forms:** `Form`, `Field`, `SelectField`, `CheckboxField`, `RadioField`,
  `TextareaField`, `RangeField`, `AutocompleteField`, `DateRangeField`,
  `DropFileField`, `FileField`, `FileButtonField`, `GroupField`, `HiddenField`,
  `JsonEditorField` (legacy placeholder in core), `NewPasswordField`,
  `NoWrapField`, `PaginationField`,
  `SwitchField` + aliases `checkbox`, `radio`, `select`, `hidden`.
- **BS6 containers:** `AlertContainer`, `CardContainer`, `Container`,
  `DropdownButtonContainer`, `DropdownContainer`, `FooterContainer`,
  `GridContainer`, `ModalButtonContainer`, `ModalContainer`,
  `OffcanvasContainer`, `PanelContainer`, `ScrollContainer`, `SlideContainer`,
  `TabsContainer`.
- **BS6 display (`bs6Display`):** `Avatar`, `AvatarGroup` (`.avatar-stack`),
  `Chip`, `Stepper`.
- **BS6 alpha 2 fields:** `ComboboxField`, `DatepickerField` (single/multiple/
  range via `datepicker.js` + `vanilla-calendar-pro`), `OTPInputField`
  (groups/mask/`complete`), `PasswordStrengthField` (`strength.js` meter/
  `strength` event). Peer deps now include `@floating-ui/dom` and
  `vanilla-calendar-pro`.
- **BS6 tables:** `Table`, `AioTable` (alias `DataTable`), `HeaderCell`,
  `bs6Tables`.
- **BS6 navigation:** `BrandNavigation`, `CardListNavigation`, `CardsNavigation`,
  `CardNavigation`, `CardPanelNavigation`, `HeaderNavigation`, `MenuItem`,
  `Navbar`, `Navigation`, `SideNavigation`.
- **Removed in v2 (D-06):** `Group`, `CardGroup`, `GridGroup`; `GroupField` stays.
- **CMS:** `HeaderBlog`, `ArticlesList`, `BlogPost`, `CalendarField`,
  `CardNavigation`, `CardPanelNavigation`, `CardPlans`, `CardService`,
  `CmsTemplate`, `EndpointLoader`, `Image`, `Notifications`, `OpeningHours`.
- **Editor:** `TemplateEditor`, `TemplateEditorField` (`@dblimp/editor`,
  TipTap wrapper with clickable `{variables}`, basic HTML toolbar, source mode,
  media uploader and `upload.start/progress/end/error` events).
- **Widgets:** `Icons`, `FloatingContainer`, `SlideContainer`, `HeroContainer`,
  `Hero`, `DndListContainer`, Chart.js wrappers, Konva wrappers
  (`StageKonva`, `LayerKonva`, `RectKonva`, `CircleKonva`, `EllipseKonva`,
  `WedgeKonva`, `StarKonva`, `RingKonva`, `ArcKonva`, `RegularPolygonKonva`,
  `LineKonva`, `ArrowKonva`, `PathKonva`, `TextKonva`, `TextPathKonva`,
  `LabelKonva`, `TagKonva`, `ShapeKonva`, `TransformerKonva`, `Trapezoid`),
  PDF wrappers, `Tabulator`, `YoutubeVideo`.

### BS6 plugin mapping (Bootstrap `6.0.0-alpha.2`)

Bootstrap 6 alpha has ESM-only `collapse.js`, `dialog.js`, `drawer.js`,
`menu.js` (no `modal.js`/`dropdown.js`/`offcanvas.js`). DBLimp maps
`ModalContainer` → native `<dialog>` + `Dialog`, `OffcanvasContainer` →
`<dialog class="drawer">` + `Drawer`, `Dropdown*` → `.menu`/`.menu-item` +
`Menu`. BS6 classes use `theme-*`/tokens instead of BS5 `btn-primary`-style
theme names in new code.

## ScrollContainer and ScrollBar

### Core horizontal `ScrollContainer` (`@dblimp/core`)

- Translate-based horizontal scrolling with `update.<name>` events:
  `{ position }` (absolute px offset) or `{ percentage }`.
- Props: `scrollBarMode: "custom" | "native" | "none"` (default `"custom"`),
  `scrollBarTarget` (portal scrollbar to another element), `scrollBehavior:
  "auto" | "smooth"` (default `"smooth"` CSS transform transition for jumps;
  wheel/drag/touch stay immediate; honors `prefers-reduced-motion`).
- Registers a transform scroll controller on its root/name, wrapper and
  `${name}-container`, so a detached `ScrollBar` with `target` pointing at the
  container controls its transform (no `scrollLeft`) even with
  `scrollBarMode="none"`. Wrapper uses `overflow-x: clip` + inner translate, so
  sticky thead/tfoot keep working inside an outer scroll.
- Also emits raw `<name>` event with `{ position, percentage, size }`.

### Standalone `ScrollBar` (`@dblimp/core`, in `coreComponents`)

Works with any scrollable content in target mode (DOM id/name, selector,
element, resolver, or name array joined with `-`), or controlled mode
(`contentSize`, `viewportSize`, `value`, `onChange`). Automatically syncs
`scrollLeft`/`scrollTop`, observes content size changes, forwards horizontal
wheel and supports keyboard/ARIA. When the target is a `ScrollContainer` (or
any element with a registered transform controller), it drives the controller
instead of writing `scrollLeft`. It uses instant offsets internally so native
thumb dragging stays exact even when the target has CSS
`scroll-behavior: smooth`.
- Showcase: `core/containers/scroll-table` demos `ScrollBar` +
  `ScrollContainer` with sticky-header/footer tables in both modes (detached
  target bar and portaled native bar).

```json
{
  "name": "contentBar",
  "component": "ScrollBar",
  "target": "myScrollArea",
  "orientation": "horizontal"
}
```

### BS6 `ScrollContainer`

- Single root scroll viewport (no duplicated wrapper/overflow).
- `scrollBarMode: "native" | "external"` + `scrollBarTarget` portals a synced
  native `ScrollBar` to any target (e.g. sticky footer). `AioTable` uses this to
  keep its horizontal scrollbar in the sticky footer.
- `scrollBehavior` defaults to `"smooth"` (CSS `scroll-behavior: smooth` class
  `dbl-scroll-smooth`; `"auto"` opts out).
- Supports arbitrary content, not only tables.

## Showcase and Storybook-like workbench

- Live: **<https://dblimp.diablitodevops.com/>**.
- Structure: sidebar package → folder → story; isolated preview iframe per
  story loads BS5 or BS6 CSS; width toolbar (`360/480/768/1024/full`), reload,
  raw preview, live `eventHandler` log.
- Every story exports `attributes: StoryAttribute[]` metadata; the shell
  **Atributos** button opens a modal to edit props live (`string`, `textarea`,
  `number`, `range`, `boolean`, `select`, `json`, `color`; invalid JSON shows
  an error; reset restores defaults). Values are sent to the preview iframe as
  props via `postMessage`. Test ids: `attributes-button`, `attributes-modal`,
  `attribute-<name>`, `attributes-reset`, `attributes-close`,
  `attributes-close-footer`.
- Story contract: catalog entry in `src/stories/<pkg>/<folder>/catalog.ts`
  with lazy `load: () => import("./story")`; story module default-exports a
  React component, may export `schema`, `events`, `attributes`. Every story
  must declare at least one attribute (enforced by e2e).
- Showcase story examples: `core/containers/scroll-bar`,
  `bs6/containers/scroll-external`, `bs6/tables/aio-table`,
  `core/containers/grid-switch-container` and the Konva gallery
  `konva/examples/basic-shapes`, `draggable`, `transformer`,
  `free-drawing`, `gradients-shadows`, `animation`, `text-labels`,
  `custom-shape`.
- E2E hooks: stable `data-testid` on sidebar, toolbar, stage, event entries;
  preview has `[data-testid="story-container"][data-story-id][data-package]`
  and `data-attributes-count`. Run `yarn e2e` (Playwright builds + previews on
  port 4399; local Chrome fallback or bundled Chromium).
- Deployment (Extensa):
  `NODE_ENV=development yarn workspace dbl-showcase build` then
  `rsync -az --delete packages/showcase/dist/ diablo@192.168.0.98:/home/diablo/dblimp-docs/build/`.
  Extensa `seo-ctrl` (PM2, :3001) serves it through the `dbldevops` Cloudflare
  tunnel; DNS uses wildcard `*.diablitodevops.com`.

## Testing and CI

- Unit/integration: Vitest + jsdom (`yarn test`). Aliases resolve all
  `@dblimp/*` packages to `src` so tests pass on a clean checkout before
  `yarn build` (modules: core, bs5, bs6, cms, icomoon, floating, splide,
  swiper, chartjs, dnd, konva, react-pdf, tabulator, youtube, editor).
- E2E: `yarn e2e` or `yarn playwright test e2e/workbench.spec.ts -g "..."`.
- CI: `.github/workflows/ci.yml` on pushes to `master`/`dev` and all PRs:
  `yarn install --frozen-lockfile`, `yarn test`, `yarn build`, Playwright
  install Chromium, `yarn e2e` (all with `NODE_ENV=development`).
- Rules: keep source files under 1000 lines; add tests for contracts; update
  English docs and changelogs; do not add auto-registration side effects.

## Release notes / workflow

- **v2.0.0** published stable `2.0.0` packages, `@dblimp/bs6@0.1.0-alpha.0`
  and `@dblimp/editor@0.1.0-alpha.0`.
- **v2.0.1** tags the master maintenance release: root `2.0.1`,
  `@dblimp/bs6@0.1.0-alpha.1` (new alpha 2 components + peers
  `@floating-ui/dom` and `vanilla-calendar-pro`), stable packages remain
  `2.0.0` (`latest`), editor remains `0.1.0-alpha.0`, internal peers/pins
  remain `^2.0.0` (bs6 `0.1.0-alpha.1`, editor `0.1.0-alpha.0`).
- **v2.0.2** tags the scroll integration release: root `2.0.2`,
  `@dblimp/core@2.0.1` (transform scroll controller so detached `ScrollBar`
  drives `ScrollContainer` without `scrollLeft`, `scrollBarMode="none"`,
  absolute offset fixes, sticky-table showcase story); other stable packages
  remain `2.0.0`, internal peers stay `^2.0.0`, exact workspace pins move to
  `@dblimp/core@2.0.1`.
- **v2.0.3** tags the scrollbar hit-area/sticky-footer fix: root `2.0.3`,
  `@dblimp/core@2.0.2` (removed invisible `ScrollContainer` padding/margin
  overflow that blocked pointer events on detached `ScrollBar` tracks below
  the container; sticky table bar footers showcase); exact workspace pins
  move to `@dblimp/core@2.0.2`.
- `release.sh` skips private packages, sanitizes branch suffixes, preserves
  prerelease bumps (`0.1.0-alpha.0` → `0.1.0-alpha.1`), publishes prerelease
  versions with `--tag <channel>` (`alpha`), and supports
  `VERSION_BUMP=major|minor|patch`. Because versions are pre-bumped here, do
  not run the normal bump flow again without checking versions; use
  `--continue` after merge/tag for publishing.
- npm scans new publishes before availability (~5 minutes; poll the exact
  `name@version` instead of `latest` while pending).
- Never publish to npm, push tags/master or deploy externally without explicit
  user approval.

## Known limitations / gotchas

- `JsonEditorField`: implemented in `@dblimp/bs6` as a native textarea JSON
  editor with parse/validation, Format/Minify and `change`/`update`/`invalid`
  events. Removed from `@dblimp/bs5` (it was an unimplemented placeholder);
  core keeps the legacy placeholder wrapper for compatibility.
- `@dblimp/bs5` is legacy; prefer `@dblimp/bs6` for new work.
- BS5 container examples (`bs5/containers/scroll`, `bs5/tables/table`) use
  Bootstrap 5 CSS; keep BS5/BS6 stories isolated by package.
- `GridSwitchContainer` keys are handled via `React.cloneElement` (do not
  mutate `element.key`).
- Core `build:cjs` tsconfig is legacy/unused by the ordered root build; root
  `yarn build` uses `tsconfig.esm.json`.
- In servers with global `NODE_ENV=production`, always prefix installs/builds
  with `NODE_ENV=development`.
- Showcase preview isolated iframe has no shell CSS; package CSS is loaded per
  story by `loadPackageCss` (`bootstrap6/css` for `bs6`, `bootstrap5/css` for
  other packages).

## Documentation index

- [`README.md`](./README.md) — repo overview, quick rules, package map.
- [`docs/architecture/README.md`](./docs/architecture/README.md) — decisions D-01..D-09.
- [`docs/architecture/ADR-001-schema-registration.md`](./docs/architecture/ADR-001-schema-registration.md)
- [`docs/architecture/ADR-002-bs6-package.md`](./docs/architecture/ADR-002-bs6-package.md)
- [`docs/architecture/ADR-003-responsive-style-contract.md`](./docs/architecture/ADR-003-responsive-style-contract.md)
- [`docs/architecture/ADR-004-event-contract.md`](./docs/architecture/ADR-004-event-contract.md)
- [`docs/architecture/BS5_TO_BS6_COMPATIBILITY.md`](./docs/architecture/BS5_TO_BS6_COMPATIBILITY.md)
- [`docs/architecture/MIGRATION_2.0.md`](./docs/architecture/MIGRATION_2.0.md)
- [`docs/architecture/ROADMAP.md`](./docs/architecture/ROADMAP.md)
- [`docs/benchmark/token-efficiency/README.md`](./docs/benchmark/token-efficiency/README.md) — hypothesis and benchmark design for the "fewer tokens" claim (design only, no results yet).
- Per-package `packages/*/README.md` and `packages/*/CHANGELOG.md`.
