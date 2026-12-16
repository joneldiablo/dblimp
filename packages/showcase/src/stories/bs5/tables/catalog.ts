import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs5/tables/table",
    package: "bs5",
    folder: "Tables",
    title: "Table",
    description:
      "Data table with static rows, column ordering, filter field, checkbox selection and header/footer slots.",
    tags: ["table", "data", "sort", "filter", "selection"],
    load: () => import("./table.story"),
  },
] satisfies StoryDescriptor[];
