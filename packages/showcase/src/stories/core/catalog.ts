import type { StoryDescriptor } from "../../types";

export default [
  // ---------------------------------------------------------------------------
  // Engine
  // ---------------------------------------------------------------------------
  {
    id: "core/engine/registry",
    package: "core",
    folder: "Engine",
    title: "Registry (legacy example)",
    description:
      "Ejemplo histórico conservado: JsonRender con coreComponents y ProjectBadge schema-first registrado.",
    tags: ["json-render", "registry", "schema-first"],
    load: () => import("./registry.story"),
  },
  {
    id: "core/engine/json-render",
    package: "core",
    folder: "Engine",
    title: "JsonRender",
    description:
      "Schema básico con tags nativos, Container core y componente project schema-first (ProjectBadge) + botón interactivo.",
    tags: ["json-render", "schema-first", "project-component"],
    load: () => import("./json-render.story"),
  },
  {
    id: "core/engine/json-render-component",
    package: "core",
    folder: "Engine",
    title: "JsonRenderComponent",
    description:
      "Componente de clase schema-first con static template, state, mutations, styleContract y evento increment.",
    tags: ["json-render", "template", "events", "style-contract"],
    load: () => import("./json-render-component.story"),
  },
  {
    id: "core/engine/json-render-container",
    package: "core",
    folder: "Engine",
    title: "JsonRenderContainer",
    description:
      "Container responsive que resuelve una vista JSON y reporta breakpoint/width en onResize.",
    tags: ["json-render", "container", "responsive"],
    load: () => import("./json-render-container.story"),
  },
  {
    id: "core/engine/complex-component",
    package: "core",
    folder: "Engine",
    title: "ComplexComponent",
    description:
      "Schema con referencias $data/... y definiciones reutilizables resueltas con resolveRefs.",
    tags: ["json-render", "schema", "definitions"],
    load: () => import("./complex-component.story"),
  },

  // ---------------------------------------------------------------------------
  // Contracts
  // ---------------------------------------------------------------------------
  {
    id: "core/contracts/events",
    package: "core",
    folder: "Contracts",
    title: "Events (emit / on / off)",
    description:
      "Canal canónico <evento>.<name>, suscripción activa/desactivable y event log visible.",
    tags: ["events", "eventHandler", "emit", "on", "off"],
    load: () => import("./events.story"),
  },
  {
    id: "core/contracts/style-contract",
    package: "core",
    folder: "Contracts",
    title: "Style contract & container queries",
    description:
      "defineStyleContract, tokens, responsiveCss y container queries reales al cambiar el ancho del preview.",
    tags: ["responsive", "container-query", "style-contract", "tokens"],
    load: () => import("./style-contract.story"),
  },
  {
    id: "core/contracts/schema-validation",
    package: "core",
    folder: "Contracts",
    title: "Schema validation",
    description:
      "collectSchemaComponents y validateSchemaComponents con whitelist vs registry.",
    tags: ["schema", "validation"],
    load: () => import("./schema-validation.story"),
  },
  {
    id: "core/contracts/component-registry",
    package: "core",
    folder: "Contracts",
    title: "Component registry & static dependencies",
    description:
      "Registro explícito con addComponents y resolución automática de static dependencies.",
    tags: ["registry", "dependencies", "json-render"],
    load: () => import("./component-registry.story"),
  },

  // ---------------------------------------------------------------------------
  // Containers
  // ---------------------------------------------------------------------------
  {
    id: "core/containers/container",
    package: "core",
    folder: "Containers",
    title: "Container",
    description:
      "Container con ResizeSensor, breakpoint/orientation, fluid y fullWidth interactivos.",
    tags: ["container", "responsive", "resize"],
    load: () => import("./containers/container.story"),
  },
  {
    id: "core/containers/grid-container",
    package: "core",
    folder: "Containers",
    title: "GridContainer",
    description:
      "GridContainer con rowClasses/colClasses y hijo por columna responsive.",
    tags: ["container", "grid", "responsive"],
    load: () => import("./containers/grid-container.story"),
  },
  {
    id: "core/containers/flex-container",
    package: "core",
    folder: "Containers",
    title: "FlexContainer",
    description:
      "FlexContainer d-flex con colClassNames string/array y toggle de layout.",
    tags: ["container", "flex"],
    load: () => import("./containers/flex-container.story"),
  },
  {
    id: "core/containers/list-container",
    package: "core",
    folder: "Containers",
    title: "ListContainer",
    description:
      "ListContainer con li por hijo, clases even/odd y liClasses.",
    tags: ["container", "list"],
    load: () => import("./containers/list-container.story"),
  },
  {
    id: "core/containers/details-container",
    package: "core",
    folder: "Containers",
    title: "DetailsContainer",
    description:
      "DetailsContainer nativo con label/summary, open controlado por update.<name> y evento de toggle.",
    tags: ["container", "details", "events"],
    load: () => import("./containers/details-container.story"),
  },
  {
    id: "core/containers/form-container",
    package: "core",
    folder: "Containers",
    title: "FormContainer",
    description:
      "FormContainer coordinando fields core por eventHandler (update/change/valid/invalid).",
    tags: ["container", "form", "events"],
    load: () => import("./containers/form-container.story"),
  },
  {
    id: "core/containers/proportional-container",
    package: "core",
    folder: "Containers",
    title: "ProportionalContainer",
    description:
      "ProportionalContainer con ratio responsive por breakpoint y contenido absoluto.",
    tags: ["container", "aspect-ratio", "responsive"],
    load: () => import("./containers/proportional-container.story"),
  },
  {
    id: "core/containers/fullscreen-container",
    package: "core",
    folder: "Containers",
    title: "FullscreenContainer",
    description:
      "FullscreenContainer con altura fullscreen/gutter y overflow toggle.",
    tags: ["container", "fullscreen", "scroll"],
    load: () => import("./containers/fullscreen-container.story"),
  },
  {
    id: "core/containers/auto-responsive-container",
    package: "core",
    folder: "Containers",
    title: "AutoResponsiveContainer",
    description:
      "Wrapper AutoResponsiveContainer con grid auto-fit y ancho medido en vivo.",
    tags: ["container", "responsive", "grid"],
    load: () => import("./containers/auto-responsive-container.story"),
  },
  {
    id: "core/containers/fetch-container",
    package: "core",
    folder: "Containers",
    title: "FetchContainer",
    description:
      "FetchContainer con fetch de un Blob URL local y HTML inyectado (sin red).",
    tags: ["container", "fetch", "html"],
    load: () => import("./containers/fetch-container.story"),
  },
  {
    id: "core/containers/grid-switch-container",
    package: "core",
    folder: "Containers",
    title: "GridSwitchContainer",
    description:
      "GridSwitchContainer con orden zig-zag de columnas y breakpoint reportado.",
    tags: ["container", "grid", "zigzag"],
    load: () => import("./containers/grid-switch-container.story"),
  },
  {
    id: "core/containers/scroll-container",
    package: "core",
    folder: "Containers",
    title: "ScrollContainer",
    description:
      "ScrollContainer horizontal con translate, rueda/drag, update.<name> y event log.",
    tags: ["container", "scroll", "events"],
    load: () => import("./containers/scroll-container.story"),
  },
  {
    id: "core/containers/scroll-bar",
    package: "core",
    folder: "Containers",
    title: "ScrollBar (independiente)",
    description:
      "Barra de scroll nativa desacoplada conectada a cualquier contenido scrollable mediante target.",
    tags: ["container", "scroll", "scrollbar", "standalone"],
    load: () => import("./containers/scroll-bar.story"),
  },
  {
    id: "core/containers/scroll-table",
    package: "core",
    folder: "Containers",
    title: "ScrollContainer + ScrollBar (tablas sticky)",
    description:
      "Tablas con thead/tfoot sticky y scroll horizontal por transform controlado por ScrollBar: barra independiente con target y barra nativa portaleada al footer.",
    tags: [
      "container",
      "scroll",
      "scrollbar",
      "standalone",
      "sticky",
      "table",
    ],
    load: () => import("./containers/scroll-table.story"),
  },

  // ---------------------------------------------------------------------------
  // Forms
  // ---------------------------------------------------------------------------
  {
    id: "core/forms/form",
    package: "core",
    folder: "Forms",
    title: "Form + fields",
    description:
      "Form schema-driven con Field, SelectField, RadioField, CheckboxField y TextareaField; validación, submit y reset.",
    tags: ["form", "fields", "validation", "events"],
    load: () => import("./forms/form.story"),
  },
  {
    id: "core/forms/fields",
    package: "core",
    folder: "Forms",
    title: "Fields (Field, Select, Textarea, Checkbox, Radio)",
    description:
      "Campos core independientes, canales crudos y actualización programática update.<name>.",
    tags: ["fields", "form", "events"],
    load: () => import("./forms/fields.story"),
  },

  // ---------------------------------------------------------------------------
  // Media & Navigation
  // ---------------------------------------------------------------------------
  {
    id: "core/media-navigation/image",
    package: "core",
    folder: "Media & Navigation",
    title: "Image",
    description:
      "Image con data URI SVG local, src string/objeto de sources y figcaption.",
    tags: ["media", "image"],
    load: () => import("./media-navigation/image.story"),
  },
  {
    id: "core/media-navigation/svg",
    package: "core",
    folder: "Media & Navigation",
    title: "Svg",
    description:
      "Svg con use href a símbolos SVG inline, inline on/off y clases.",
    tags: ["media", "svg"],
    load: () => import("./media-navigation/svg.story"),
  },
  {
    id: "core/media-navigation/svg-imports",
    package: "core",
    folder: "Media & Navigation",
    title: "SvgImports",
    description:
      "addSvgs + SvgImports resolviendo un SVG registrado por nombre.",
    tags: ["media", "svg", "registry"],
    load: () => import("./media-navigation/svg-imports.story"),
  },
  {
    id: "core/media-navigation/video",
    package: "core",
    folder: "Media & Navigation",
    title: "Video",
    description:
      "Video con controls/loop/muted/poster y WebM mínimo embebido como data URI.",
    tags: ["media", "video"],
    load: () => import("./media-navigation/video.story"),
  },
  {
    id: "core/media-navigation/link",
    package: "core",
    folder: "Media & Navigation",
    title: "Link",
    description:
      "Link de react-router-dom dentro de un MemoryRouter con location visible.",
    tags: ["navigation", "link", "router"],
    load: () => import("./media-navigation/link.story"),
  },
  {
    id: "core/media-navigation/nav-link",
    package: "core",
    folder: "Media & Navigation",
    title: "NavLink",
    description:
      "NavLink de react-router-dom en MemoryRouter con ruta activa visible.",
    tags: ["navigation", "nav-link", "router"],
    load: () => import("./media-navigation/nav-link.story"),
  },
  {
    id: "core/media-navigation/use-json-render",
    package: "core",
    folder: "Media & Navigation",
    title: "useJsonRender hook",
    description:
      "Hook useJsonRender en componente funcional con data, ProjectBadge y CounterCard interactivo.",
    tags: ["hook", "json-render", "schema-first"],
    load: () => import("./media-navigation/use-json-render.story"),
  },
] satisfies StoryDescriptor[];
