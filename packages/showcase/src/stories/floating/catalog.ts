import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "floating/components/floating-container",
    package: "floating",
    folder: "Components",
    title: "FloatingContainer",
    description: "Contenedor flotante controlado por eventos update.<name>.",
    tags: ["floating", "popover", "events"],
    load: () => import("./stories/floating-container.story"),
  },
] satisfies StoryDescriptor[];
