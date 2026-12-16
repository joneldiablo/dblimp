import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs6/tables/table",
    package: "bs6",
    folder: "Tables",
    title: "Table",
    description:
      "Tabla BS6 con formatos text/date/currency/boolean/component, orden local, filtros por header, selección y slots.",
    tags: ["table", "format", "sorting", "filter", "selection"],
    load: () => import("./table.story"),
  },
  {
    id: "bs6/tables/aio-table",
    package: "bs6",
    folder: "Tables",
    title: "AioTable",
    description:
      "AioTable completa con mock local: toolbar, búsqueda, filtros, orden, paginación, columnas, selección, acciones y estados.",
    tags: [
      "table",
      "aio-table",
      "toolbar",
      "pagination",
      "search",
      "filter",
      "selection",
      "slots",
    ],
    load: () => import("./aio-table.story"),
  },
  {
    id: "bs6/tables/data-table",
    package: "bs6",
    folder: "Tables",
    title: "DataTable (alias)",
    description:
      "Alias DataTable de AioTable con filas estáticas (apiService: false), selección, columnas y slots.",
    tags: ["table", "data-table", "alias", "static-data"],
    load: () => import("./data-table.story"),
  },
] satisfies StoryDescriptor[];
