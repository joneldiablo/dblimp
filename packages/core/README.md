# @dblimp/core

Core engine and contracts for DBLimp schema-first React applications. For
agents: this is the source of truth for rendering, component registration,
events, responsive style contracts and routing.

New to DBLimp? Start with the from-zero project guide:
[`docs/GETTING_STARTED.md`](../../docs/GETTING_STARTED.md).

## Installation

```bash
npm install @dblimp/core
# or
yarn add @dblimp/core
```

Peer dependencies: `react`, `react-dom`, `react-router-dom@^7`, `dbl-utils@^1.0.12`.

## Public surface

| Export | Purpose |
| --- | --- |
| `JsonRender` | Renders JSON schemas (`section`, `tag`, `component`, `content`, `slots`). |
| `JsonRenderComponent` | Base class for components with `static template = { view, definitions }` and `mutations()`. |
| `JsonRenderContainer` | Container base class with breakpoint-aware rendering and JSON templates. |
| `Controller`, `TitleController` | Route/view controllers extending `JsonRenderContainer`. |
| `Component` | Base class with classes/styles helpers, event helpers (`emit/on/off`), `static dependencies`, `static events`, `static styleContract`. |
| `ComplexComponent`, `ComplexResponsiveComponent` | Complex schema/rule-based components. |
| `appCtrl`, `AppController` | App bootstrap, explicit component/controller/field registration, routing schema builder, fetch, global state. |
| `SchemaController`, `Route`, `withRouteWrapper` | Schema-driven React Router routing. |
| `addComponent`, `addComponents`, `getComponent(s)`, `resetComponents` | Component registry. |
| `coreComponents` | Plain map of core components to spread into `appCtrl.init({ components })`. |
| `emitComponentEvent`, `onComponentEvent`, `offComponentEvent`, `emitEvent`, `onEvent`, `offEvent` | Event bus helpers over `dbl-utils/event-handler`. |
| `DEFAULT_BREAKPOINTS`, `containerQueryUp/Below/Between`, `BREAKPOINT_ORDER` | Shared responsive breakpoints/queries (Bootstrap 6 aligned). |
| `defineStyleContract`, `containerStyle`, `tokenStyle`, `responsiveCss` | Style/container-query contract helpers. |
| `collectSchemaComponents`, `validateSchemaComponents` | Schema component usage collection/validation. |
| `useJsonRender` | Hook wrapper around `JsonRender` for function components. |
| `ScrollBar` | Reusable native scrollbar bridge. Standalone with any scrollable element (`target` id/selector/element/resolver) or controlled via `contentSize`/`viewportSize`/`value`/`onChange`; place it anywhere in the layout (e.g. sticky footer) and it stays synced with the content. |
| Containers / media / navigation / form fields | Base containers, `Image`/`Svg`/`Video`, `Link`/`NavLink`, form fields and `Form`. |

### Independent scrollbar (`ScrollBar`)

```tsx
import { ScrollBar } from "@dblimp/core";

<div id="my-scroll" style={{ overflowX: "hidden" }}>
  {...arbitraryWideContent}
</div>
<ScrollBar target="my-scroll" ariaLabel="Horizontal scroll" />
```

Target mode mirrors `scrollLeft`/`scrollTop` in both directions and observes
size/content changes. Controlled mode (`contentSize`, `viewportSize`, `value`,
`onChange`) drives transform-based containers. `ScrollContainer` accepts
`scrollBarMode: "custom" | "native" | "none"` and `scrollBarTarget` to portal
the native `ScrollBar` into any layout position.

A detached `ScrollBar` can also target a `ScrollContainer` directly (its root
`name` id or `${name}-container`). `ScrollContainer` registers a transform
controller on its elements, so the bar reads its real content/viewport metrics
and moves the content through `transform: translate` instead of `scrollLeft`.
Use `scrollBarMode="none"` on the container to avoid a second built-in bar:

```tsx
<ScrollContainer name="myTable" scrollBarMode="none">
  {...wideTable}
</ScrollContainer>
<ScrollBar target="myTable" ariaLabel="Horizontal scroll" />
```

`ScrollContainer` clips with `overflow-x: clip` on the wrapper and translates
the inner element, so it never creates a scroll container on the horizontal
axis and `position: sticky` (thead/tfoot, sticky columns) keeps working inside
an outer vertical or page scroll.

#### Schema usage

`ScrollBar` is registered in `coreComponents`, so it can be declared in JSON
templates. `target` accepts a component name/id, `#id` or CSS selector, or a
name array resolved like template names (`["$props/name", "barSlot"]` →
`"<name>-barSlot"`):

```json
{
  "name": "contentBar",
  "component": "ScrollBar",
  "target": ["$props/name", "scrollArea"],
  "orientation": "horizontal",
  "ariaLabel": "Scroll horizontal"
}
```

Containers expose `id` equal to their schema `name`, so `target` can point to
that name directly. Plain `tag` nodes can define `_props: { "id": "..." }`.
Unlike `Action` open/close (event-driven `update.<target>` toggles), the
scrollbar link is a continuous DOM sync identified by target id/name; props,
`scrollBarMode`, `scrollBarTarget` and `$props`/`$state` bindings are all
schema/mutation driven.

#### Smooth jumps

`ScrollContainer` defaults to `scrollBehavior="smooth"`: programmatic jumps
(`update.<name>` events / `scrollTo` / next-prev buttons) animate with CSS
(`transform` transition in core, native `scroll-behavior: smooth` in BS6).
Wheel, drag and touch interactions stay immediate, and reduced-motion users
get instant jumps. Set `scrollBehavior="auto"` to disable animation. For
standalone `ScrollBar` targets, add CSS `scroll-behavior: smooth` on the target
element; the bridge uses instant offsets internally so thumb dragging stays in
sync.

## Registration

Packages do not auto-register. Apps spread maps into `appCtrl.init`:

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...projectComponents,
  },
  // controllers, schema, routes, definitions...
});
```

Component template dependencies:

```ts
static dependencies = { GridContainer, Image, SlideContainer };
```

`addComponent` registers missing dependencies recursively; explicit project
registrations take precedence. Missing components render a dev placeholder and
log an error.

## Events

```ts
class MyWidget extends Component<MyProps> {
  static events = {
    change: { description: "Value changed", payload: { value: "string" } },
  };

  protected onClickEvent(value: string) {
    this.emit("change", { value }); // -> "change.<name>" { [name]: { value } }
  }
}
```

Use `this.on("change", callback)` / `this.off("change")` in components (auto
cleanup on unmount); use `emitComponentEvent` / `onComponentEvent` across
components. Raw global channels (`location`, `global.<key>`) use
`emitEvent` / `onEvent`. Full contract: `docs/architecture/ADR-004-event-contract.md`.

## Responsive/style contract

Breakpoints: `xs 0`, `sm 576`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.

```ts
import { defineStyleContract, containerStyle, tokenStyle, responsiveCss } from "@dblimp/core";

class Card extends JsonRenderComponent<CardProps> {
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "card-pad": "1rem" },
    slots: ["root", "body"],
  });
}
```

SCSS mixins: `@import "@dblimp/core/styles/responsive";` then
`@include dbl-container-up(md) { ... }`. Do not drive layout from JS resize
measurements. Full contract: `docs/architecture/ADR-003-responsive-style-contract.md`.

## Schema example

```json
{
  "view": {
    "name": "card",
    "component": "GridContainer",
    "classes": "align-items-center",
    "content": {
      "title": { "tag": "h2", "content": "$props/title" },
      "image": { "component": "Image", "src": "$props/imageSrc" }
    }
  }
}
```

```tsx
export default class Card extends JsonRenderComponent<CardProps> {
  static jsClass = "Card";
  static template = schema;
  static dependencies = { GridContainer, Image };
  static styleContract = defineStyleContract({ container: "inline-size" });
}
```

Bindings: `$props/`, `$state/`, `$definitions/`, `$data/`; `rules` are passed
to `resolveRefs`. Mutations mutate sections by `name`.

## Testing and build

```bash
NODE_ENV=development yarn install
yarn build:core
yarn test
```

See root `README.md` and `docs/architecture/` for agent rules, registration
contract, bs5/bs6 strategy and roadmap.
