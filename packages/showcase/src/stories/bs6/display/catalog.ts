import type { StoryDescriptor } from "../../../types";

export default [
  {
    id: "bs6/display/avatar",
    package: "bs6",
    folder: "Display",
    title: "Avatar",
    description:
      "Bootstrap 6 avatar and avatar stack with sizes, theme colors, subtle style, images, links and status indicators.",
    tags: ["avatar", "avatar-stack", "status", "display", "bs6"],
    load: () => import("./stories/avatar.story"),
  },
  {
    id: "bs6/display/chip",
    package: "bs6",
    folder: "Display",
    title: "Chip",
    description:
      "Bootstrap 6 chip with icon, theme colors, selected state, action/link tags and dismissible removal event.",
    tags: ["chip", "chips", "dismiss", "display", "bs6"],
    load: () => import("./stories/chip.story"),
  },
  {
    id: "bs6/display/stepper",
    package: "bs6",
    folder: "Display",
    title: "Stepper",
    description:
      "Bootstrap 6 stepper with active/colored steps, horizontal variant and select events.",
    tags: ["stepper", "steps", "navigation", "display", "bs6"],
    load: () => import("./stories/stepper.story"),
  },
] satisfies StoryDescriptor[];
