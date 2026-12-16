import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs6/actions/action",
    package: "bs6",
    folder: "Actions",
    title: "Action",
    description:
      "Schema-first Bootstrap 6 button with icon/status slots, open/close targets and click event emission.",
    tags: ["smoke", "interactive", "events", "button"],
    load: () => import("./action.story"),
  },
] satisfies StoryDescriptor[];
