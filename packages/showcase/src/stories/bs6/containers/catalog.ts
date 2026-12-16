import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs6/containers/alert",
    package: "bs6",
    folder: "Containers",
    title: "AlertContainer",
    description:
      "Dismissible Bootstrap 6 alert with theme colors, icon slot and close event.",
    tags: ["smoke", "interactive", "events", "feedback"],
    load: () => import("./alert.story"),
  },
  {
    id: "bs6/containers/card",
    package: "bs6",
    folder: "Containers",
    title: "CardContainer",
    description:
      "Card shell distributing children into header, body and footer slots.",
    tags: ["smoke", "interactive", "layout", "slots"],
    load: () => import("./card.story"),
  },
  {
    id: "bs6/containers/container",
    package: "bs6",
    folder: "Containers",
    title: "Container",
    description:
      "CSS-first inline-size query container with fluid/fullWidth modes, responsive prop and resize adapter.",
    tags: ["smoke", "interactive", "responsive", "layout"],
    load: () => import("./container.story"),
  },
  {
    id: "bs6/containers/dropdown-button",
    package: "bs6",
    folder: "Containers",
    title: "DropdownButtonContainer",
    description:
      "Button-triggered Bootstrap 6 menu with open, close and select events.",
    tags: ["smoke", "interactive", "events", "overlay", "menu"],
    load: () => import("./dropdown-button.story"),
  },
  {
    id: "bs6/containers/dropdown",
    package: "bs6",
    folder: "Containers",
    title: "DropdownContainer",
    description:
      "Inline span-triggered Bootstrap 6 menu with label/value trigger and select events.",
    tags: ["smoke", "interactive", "events", "overlay", "menu"],
    load: () => import("./dropdown.story"),
  },
  {
    id: "bs6/containers/footer",
    package: "bs6",
    folder: "Containers",
    title: "FooterContainer",
    description:
      "Semantic footer container with CSS-token surface styling.",
    tags: ["smoke", "interactive", "layout"],
    load: () => import("./footer.story"),
  },
  {
    id: "bs6/containers/grid",
    package: "bs6",
    folder: "Containers",
    title: "GridContainer",
    description:
      "CSS-first Bootstrap 6 grid wrapping children in columns with responsive class prefixes.",
    tags: ["smoke", "interactive", "responsive", "layout", "grid"],
    load: () => import("./grid.story"),
  },
  {
    id: "bs6/containers/modal-button",
    package: "bs6",
    folder: "Containers",
    title: "ModalButtonContainer",
    description:
      "Trigger button emitting click plus update.<target> to open a target dialog.",
    tags: ["smoke", "interactive", "events", "overlay"],
    load: () => import("./modal-button.story"),
  },
  {
    id: "bs6/containers/modal",
    package: "bs6",
    folder: "Containers",
    title: "ModalContainer",
    description:
      "Native Bootstrap 6 dialog bridged to update, open, close and cancel events.",
    tags: ["smoke", "interactive", "events", "overlay", "responsive"],
    load: () => import("./modal.story"),
  },
  {
    id: "bs6/containers/offcanvas",
    package: "bs6",
    folder: "Containers",
    title: "OffcanvasContainer",
    description:
      "Native Bootstrap 6 Drawer over <dialog> with position variants and lifecycle events.",
    tags: ["smoke", "interactive", "events", "overlay", "responsive"],
    load: () => import("./offcanvas.story"),
  },
  {
    id: "bs6/containers/panel",
    package: "bs6",
    folder: "Containers",
    title: "PanelContainer",
    description:
      "Sidebar panel with icon/label menu, hover expansion, pin action and update events.",
    tags: ["smoke", "interactive", "events", "navigation", "responsive"],
    load: () => import("./panel.story"),
  },
  {
    id: "bs6/containers/scroll",
    package: "bs6",
    folder: "Containers",
    title: "ScrollContainer",
    description:
      "Overflow container with CSS tokens, max-height and programmatic scrolling.",
    tags: ["smoke", "interactive", "layout"],
    load: () => import("./scroll.story"),
  },
  {
    id: "bs6/containers/scroll-external",
    package: "bs6",
    folder: "Containers",
    title: "ScrollContainer (barra externa)",
    description:
      "ScrollContainer en modo external con barra nativa enlazada renderizada en un target independiente.",
    tags: ["smoke", "interactive", "layout", "scroll", "scrollbar"],
    load: () => import("./scroll-external.story"),
  },
  {
    id: "bs6/containers/slide",
    package: "bs6",
    folder: "Containers",
    title: "SlideContainer",
    description:
      "Splide carousel rendered through the bs6 schema wrapper with slide options.",
    tags: ["smoke", "interactive", "carousel"],
    load: () => import("./slide.story"),
  },
  {
    id: "bs6/containers/tabs",
    package: "bs6",
    folder: "Containers",
    title: "TabsContainer",
    description:
      "Schema-first tabs with disabled entries, select events and activeTab prop control.",
    tags: ["smoke", "interactive", "events", "navigation"],
    load: () => import("./tabs.story"),
  },
] satisfies StoryDescriptor[];
