import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "tabulator/components/tabulator",
    package: "tabulator",
    folder: "Components",
    title: "Tabulator",
    description: "Tabla Tabulator con columnas y filas estáticas.",
    tags: ["table", "grid", "data"],
    load: () => import("./stories/tabulator.story"),
  },
] satisfies StoryDescriptor[];
