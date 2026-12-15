import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "konva/components/trapezoid",
    package: "konva",
    folder: "Components",
    title: "Trapezoid",
    description: "Trapecio paramétrico con formulario y canvas Konva.",
    tags: ["canvas", "konva", "form"],
    load: () => import("./stories/trapezoid.story"),
  },
  {
    id: "konva/components/rect-konva",
    package: "konva",
    folder: "Components",
    title: "RectKonva / CircleKonva",
    description: "Formas Konva dentro de un Stage y Layer.",
    tags: ["canvas", "konva", "shapes"],
    load: () => import("./stories/rect-konva.story"),
  },
] satisfies StoryDescriptor[];
