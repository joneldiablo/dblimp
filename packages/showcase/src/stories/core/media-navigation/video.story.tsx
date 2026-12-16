import { Video } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";
import { DEMO_VIDEO_DATA_URI } from "./video-asset";

registerCore();

export const attributes: StoryAttribute[] = [
  { name: "controls", label: "Controls", type: "boolean", default: true, group: "Controles" },
  { name: "loop", label: "Loop", type: "boolean", default: true, group: "Controles" },
  { name: "muted", label: "Muted", type: "boolean", default: true, group: "Controles" },
  {
    name: "playsInline",
    label: "Plays inline",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "preload",
    label: "Preload",
    type: "select",
    default: "metadata",
    options: [
      { label: "metadata", value: "metadata" },
      { label: "auto", value: "auto" },
      { label: "none", value: "none" },
    ],
    group: "Controles",
  },
  {
    name: "maxWidth",
    label: "Max width (px)",
    type: "number",
    default: 360,
    min: 160,
    max: 720,
    step: 20,
    group: "Estilos",
  },
  {
    name: "posterBackground",
    label: "Fondo del poster",
    type: "color",
    default: "#0f172a",
    group: "Poster",
  },
];

export default function VideoStory(props: Record<string, any> = {}) {
  const {
    controls = true,
    loop = true,
    muted = true,
    playsInline = true,
    preload = "metadata",
    maxWidth = 360,
    posterBackground = "#0f172a",
  } = props;
  const posterSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
    <rect width="320" height="180" fill="${posterBackground}"/>
    <circle cx="160" cy="90" r="34" fill="rgba(255,255,255,.18)"/>
    <path d="M150 72l36 18-36 18z" fill="#fff"/>
  </svg>`
  );
  const poster = `data:image/svg+xml,${posterSvg}`;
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
        controls={controls}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        preload={preload}
        width="100%"
        style={{
          maxWidth: Number(maxWidth) || 360,
          borderRadius: 8,
          display: "block",
        }}
        classes="border"
        _props={{ "data-testid": "video-root" }}
      />
      <div className="small text-muted mt-2" data-testid="video-meta">
        data:video/webm;base64 · 160×90 · test pattern local
      </div>
    </StoryFrame>
  );
}
