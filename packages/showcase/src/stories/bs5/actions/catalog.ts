import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs5/actions/action",
    package: "bs5",
    folder: "Actions",
    title: "Action",
    description:
      "Button/link action with icon, status states and click events forwarded to the event log.",
    tags: ["action", "button", "link", "icon"],
    load: () => import("./action.story"),
  },
] satisfies StoryDescriptor[];
