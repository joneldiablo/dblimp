import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "swiper/components/hero-container",
    package: "swiper",
    folder: "Components",
    title: "HeroContainer / Hero",
    description: "Carrusel Swiper con slides Hero estáticas.",
    tags: ["slider", "hero"],
    load: () => import("./stories/hero-container.story"),
  },
] satisfies StoryDescriptor[];
