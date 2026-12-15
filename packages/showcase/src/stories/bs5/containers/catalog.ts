import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs5/containers/alert",
    package: "bs5",
    folder: "Containers",
    title: "AlertContainer",
    description:
      "Dismissible Bootstrap 5 alert with label, icon, content and show/hide controls.",
    tags: ["container", "alert", "feedback"],
    load: () => import("./alert.story"),
  },
  {
    id: "bs5/containers/card",
    package: "bs5",
    folder: "Containers",
    title: "CardContainer",
    description:
      "Responsive card container splitting header, body and footer children.",
    tags: ["container", "card", "layout"],
    load: () => import("./card.story"),
  },
  {
    id: "bs5/containers/modal",
    package: "bs5",
    folder: "Containers",
    title: "ModalContainer",
    description:
      "Bootstrap 5 modal opened/closed through update events and lifecycle logs.",
    tags: ["container", "modal", "overlay"],
    load: () => import("./modal.story"),
  },
  {
    id: "bs5/containers/offcanvas",
    package: "bs5",
    folder: "Containers",
    title: "OffcanvasContainer",
    description:
      "Bootstrap 5 offcanvas drawer with header, body and footer slots.",
    tags: ["container", "offcanvas", "drawer"],
    load: () => import("./offcanvas.story"),
  },
  {
    id: "bs5/containers/panel",
    package: "bs5",
    folder: "Containers",
    title: "PanelContainer",
    description:
      "Schema-first collapsible side panel with menu, nested submenu and fixed toggle.",
    tags: ["container", "panel", "sidebar"],
    load: () => import("./panel.story"),
  },
  {
    id: "bs5/containers/tabs",
    package: "bs5",
    folder: "Containers",
    title: "TabsContainer",
    description:
      "Bootstrap 5 tab list with interactive switching between tab panes.",
    tags: ["container", "tabs", "navigation"],
    load: () => import("./tabs.story"),
  },
  {
    id: "bs5/containers/footer",
    package: "bs5",
    folder: "Containers",
    title: "FooterContainer",
    description: "Semantic footer container with custom classes and content.",
    tags: ["container", "footer", "layout"],
    load: () => import("./footer.story"),
  },
  {
    id: "bs5/containers/modal-button",
    package: "bs5",
    folder: "Containers",
    title: "ModalButtonContainer",
    description:
      "Button that dispatches update.<target> to open a modal container.",
    tags: ["container", "button", "modal"],
    load: () => import("./modal-button.story"),
  },
  {
    id: "bs5/containers/dropdown-button",
    package: "bs5",
    folder: "Containers",
    title: "DropdownButtonContainer",
    description:
      "Bootstrap 5 dropdown triggered by a button with clickable menu items.",
    tags: ["container", "dropdown", "button"],
    load: () => import("./dropdown-button.story"),
  },
  {
    id: "bs5/containers/dropdown",
    package: "bs5",
    folder: "Containers",
    title: "DropdownContainer",
    description:
      "Inline dropdown triggered by a text/span element instead of a button.",
    tags: ["container", "dropdown"],
    load: () => import("./dropdown.story"),
  },
  {
    id: "bs5/containers/container",
    package: "bs5",
    folder: "Containers",
    title: "Container",
    description:
      "Responsive bs5 container measuring its width and exposing breakpoint events.",
    tags: ["container", "responsive", "breakpoint"],
    load: () => import("./container.story"),
  },
  {
    id: "bs5/containers/grid",
    package: "bs5",
    folder: "Containers",
    title: "GridContainer",
    description: "Row/column grid wrapper built on the responsive bs5 container.",
    tags: ["container", "grid", "layout"],
    load: () => import("./grid.story"),
  },
  {
    id: "bs5/containers/scroll",
    package: "bs5",
    folder: "Containers",
    title: "ScrollContainer",
    description: "Scrollable container with bounded height and overflow control.",
    tags: ["container", "scroll", "overflow"],
    load: () => import("./scroll.story"),
  },
  {
    id: "bs5/containers/slide",
    package: "bs5",
    folder: "Containers",
    title: "SlideContainer",
    description: "Splide-backed carousel container with responsive per-page options.",
    tags: ["container", "carousel", "splide"],
    load: () => import("./slide.story"),
  },
] satisfies StoryDescriptor[];
