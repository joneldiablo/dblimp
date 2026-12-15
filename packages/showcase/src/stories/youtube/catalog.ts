import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "youtube/components/youtube-video",
    package: "youtube",
    folder: "Components",
    title: "YoutubeVideo",
    description: "Reproductor YouTube embebido con videoId estático.",
    tags: ["video", "youtube", "iframe"],
    load: () => import("./stories/youtube-video.story"),
  },
] satisfies StoryDescriptor[];
