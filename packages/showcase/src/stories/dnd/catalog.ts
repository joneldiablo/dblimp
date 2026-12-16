import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "dnd/components/dnd-list-container",
    package: "dnd",
    folder: "Components",
    title: "DndListContainer",
    description: "Lista reordenable con react-beautiful-dnd (arrastre).",
    tags: ["drag-and-drop", "list", "events"],
    load: () => import("./stories/dnd-list-container.story"),
  },
] satisfies StoryDescriptor[];
