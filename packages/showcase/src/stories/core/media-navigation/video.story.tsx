import { Video } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";
import { DEMO_VIDEO_DATA_URI } from "./video-asset";

registerCore();

const posterSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
    <rect width="320" height="180" fill="#0f172a"/>
    <circle cx="160" cy="90" r="34" fill="rgba(255,255,255,.18)"/>
    <path d="M150 72l36 18-36 18z" fill="#fff"/>
  </svg>`
);

const poster = `data:image/svg+xml,${posterSvg}`;

export default function VideoStory() {
  return (
    <StoryFrame
      testId="story-media-video"
      title="Video"
      description="Video con src, controls, loop, muted, playsInline y poster; el video es un WebM mínimo embebido como data URI (sin red)."
    >
      <Video
        name="video-demo"
        src={DEMO_VIDEO_DATA_URI}
        poster={poster}
        controls
        loop
        muted
        playsInline
        preload="metadata"
        width="100%"
        style={{ maxWidth: 360, borderRadius: 8, display: "block" }}
        classes="border"
        _props={{ "data-testid": "video-root" }}
      />
      <div className="small text-muted mt-2" data-testid="video-meta">
        data:video/webm;base64 · 160×90 · test pattern local
      </div>
    </StoryFrame>
  );
}
