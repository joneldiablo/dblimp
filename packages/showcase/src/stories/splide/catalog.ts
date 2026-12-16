import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "splide/components/slide-container",
    package: "splide",
    folder: "Components",
    title: "SlideContainer",
    description: "Slider Splide con slides estáticas.",
    tags: ["slider", "carousel"],
    load: () => import("./stories/slide-container.story"),
  },
] satisfies StoryDescriptor[];
