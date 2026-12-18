# Migrating to DBLimp v2.0.0

This release is a **major schema-first rewrite**. Published packages are
versioned `2.0.0`; the new packages are published as
`@dblimp/bs6@0.1.0-alpha.1` and `@dblimp/editor@0.1.0-alpha.0` (aligned with
`@dblimp/core@^2.0.0`).

## Install / peer requirements

```bash
yarn add @dblimp/core@^2.0.0
# other published packages (bs5, cms, chartjs, icomoon, ...) are 2.0.0
yarn add @dblimp/bs6@0.1.0-alpha.1 bootstrap@6.0.0-alpha.2
yarn add @dblimp/editor@0.1.0-alpha.0 \
  @tiptap/react @tiptap/core @tiptap/pm @tiptap/starter-kit \
  @tiptap/extension-image @tiptap/extension-placeholder \
  @tiptap/extension-text-align @tiptap/extensions
```

All published DBLimp packages now declare peer ranges on `^2.0.0` for the
other DBLimp packages they depend on. Update every `@dblimp/*` dependency and
peer in consuming apps together.

## 1. Explicit component registration (breaking)

Packages no longer register components as an import side effect. Spread the
exported maps into `appCtrl.init` (or pass them to `addComponents`):

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { cmsComponents } from "@dblimp/cms";
import { editorComponents } from "@dblimp/editor";
import { icomoonComponents } from "@dblimp/icomoon";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...cmsComponents,
    ...editorComponents,
    ...icomoonComponents,
    ...projectComponents,
  },
});
```

Export mapping:

| Package | Component map |
| --- | --- |
| `@dblimp/core` | `coreComponents` |
| `@dblimp/bs5` | `bs5Components` |
| `@dblimp/bs6` | `bs6Components` |
| `@dblimp/cms` | `cmsComponents` |
| `@dblimp/icomoon` | `icomoonComponents` |
| `@dblimp/floating` | `floatingComponents` |
| `@dblimp/splide` | `splideComponents` |
| `@dblimp/swiper` | `swiperComponents` |
| `@dblimp/dnd` | `dndComponents` |
| `@dblimp/chartjs` | `chartjsComponents` |
| `@dblimp/konva` | `konvaComponents` |
| `@dblimp/react-pdf` | `pdfComponents` |
| `@dblimp/tabulator` | `tabulatorComponents` |
| `@dblimp/youtube` | `youtubeComponents` |
| `@dblimp/editor` | `editorComponents` |

Components with a JSON template must declare `static dependencies` for every
component name used by the template. Missing dependencies are registered
recursively by `addComponent`; explicit project entries always win.

## 2. Removed groups (breaking)

`Group`, `CardGroup` and `GridGroup` were removed from `@dblimp/core`.
`GroupField` remains for grouped form controls. Replace layout groups with
`GridContainer`, `CardContainer` or other explicit containers.

## 3. Event contract (breaking)

Cross-component events use `eventHandler` channels `<event>.<name>` with
payload `{ [name]: detail }`. Use the exported helpers:

```ts
import {
  emitComponentEvent,
  onComponentEvent,
  offComponentEvent,
} from "@dblimp/core";

emitComponentEvent("update", "myModal", { open: true });
```

Raw app channels (`location`, `global.<key>`, core `update.<name>` commands)
continue to use `emitEvent` / `onEvent`. Declare component events with
`static events = { ... }`.

## 4. Responsive layout (breaking)

Layout responsiveness is CSS-first:

- use `responsive` props, `styleContract`, `tokenStyle`, `responsiveCss`;
- use `@container` queries with shared breakpoints
  (`xs 0, sm 576, md 768, lg 1024, xl 1280, 2xl 1536`);
- BS6 uses Bootstrap 6 prefixed utilities (`md:col-4`, `md:d-none`);
- avoid JS resize measurements for layout (the BS6 `onResize` adapter is
  notification-only).

## 5. Schema rendering updates

`JsonRenderComponent` and `JsonRenderContainer` re-resolve templates and sync
`JsonRender` props/children on every update. Components react to prop changes
without `key` remount workarounds. Use `$props`, `$state`, `$definitions` and
`$data` bindings normally.

## 6. Scroll containers

- `@dblimp/core` `ScrollContainer` (horizontal translate):
  - fixed stale closures, wheel/drag/touch and `update.<name>` events;
  - `scrollBarMode: "custom" | "native" | "none"` (default `"custom"`);
  - `scrollBarTarget` to portal the scrollbar into another DOM location;
  - `scrollBehavior: "auto" | "smooth"` (default `"smooth"`) animates
    programmatic jumps with a CSS transform transition;
  - registers a transform controller so a detached `ScrollBar` can target the
    container and drive its translate without `scrollLeft` (keeps sticky
    header/footer working; wrapper uses `overflow-x: clip`).
- `ScrollBar` (`@dblimp/core`): standalone native scrollbar bridge for any
  scrollable element (`target` id/selector/element/resolver or name array) or
  controlled mode (`contentSize`, `viewportSize`, `value`, `onChange`). When
  the target exposes a transform controller (e.g. `ScrollContainer`), it reads
  its metrics and moves it via the controller instead of `scrollLeft`.
- `@dblimp/bs6` `ScrollContainer`: single root viewport, `scrollBarMode:
  "native" | "external"`, `scrollBarTarget` portal, `scrollBehavior`
  (`"smooth"` by default) CSS smooth scrolling.
- `@dblimp/bs5` `ScrollContainer`: single scroll viewport; duplicated wrapper
  removed.

## 7. BS5 → BS6

`@dblimp/bs5` remains the legacy Bootstrap 5 surface in v2.0.0 and will be
deprecated. New work should target `@dblimp/bs6@0.1.0-alpha.1` and Bootstrap
`6.0.0-alpha.2`; see
[BS5_TO_BS6_COMPATIBILITY.md](./BS5_TO_BS6_COMPATIBILITY.md) for the component
mapping and migration checklist.

## Verification

```bash
NODE_ENV=development yarn test
NODE_ENV=development yarn build
NODE_ENV=development yarn e2e
```

The showcase at <https://dblimp.diablitodevops.com/> documents all components
and editable attributes.
