import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "icomoon/components/icons",
    package: "icomoon",
    folder: "Components",
    title: "Icons",
    description: "Iconos por defecto, inline/bloque y tamaños configurables.",
    tags: ["icons", "svg"],
    load: () => import("./stories/icons.story"),
  },
  {
    id: "icomoon/components/icon-search",
    package: "icomoon",
    folder: "Components",
    title: "searchIcon / addIcons",
    description: "Registro de icono personalizado y búsqueda por nombre.",
    tags: ["icons", "registry"],
    load: () => import("./stories/icon-search.story"),
  },
] satisfies StoryDescriptor[];
