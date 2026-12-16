import YoutubeVideo from "@dblimp/youtube";

import type { StoryAttribute } from "../../../types";

export const events = ["youtubeVideo"];

export const attributes: StoryAttribute[] = [
  {
    name: "videoId",
    label: "Video ID",
    type: "string",
    default: "dQw4w9WgXcQ",
    group: "Video",
    description: "ID del video de YouTube.",
  },
  {
    name: "ratio",
    label: "Ratio",
    type: "number",
    default: 9 / 16,
    min: 0.1,
    max: 2,
    step: 0.01,
    group: "Dimensiones",
    description: "Relación de aspecto del contenedor proporcional.",
  },
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Video de ejemplo",
    group: "Video",
  },
  {
    name: "loading",
    label: "Carga",
    type: "select",
    default: "lazy",
    options: [
      { label: "lazy", value: "lazy" },
      { label: "eager", value: "eager" },
    ],
    group: "Video",
  },
  {
    name: "autoplay",
    label: "Autoplay",
    type: "boolean",
    default: false,
    group: "Player",
  },
  {
    name: "controls",
    label: "Controles",
    type: "boolean",
    default: true,
    group: "Player",
  },
  {
    name: "youtubeOpts",
    label: "playerVars",
    type: "json",
    default: { rel: 0, modestbranding: 1 },
    group: "Player",
    description: "Opciones JSON de playerVars de YouTube.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function YoutubeVideoStory(props: Record<string, any> = {}) {
  const {
    videoId = "dQw4w9WgXcQ",
    ratio = 9 / 16,
    title = "Video de ejemplo",
    loading = "lazy",
    autoplay = false,
    controls = true,
    youtubeOpts: youtubeOptsProp = { rel: 0, modestbranding: 1 },
    classes = "",
  } = props;
  const baseOpts =
    youtubeOptsProp &&
    typeof youtubeOptsProp === "object" &&
    !Array.isArray(youtubeOptsProp)
      ? youtubeOptsProp
      : { rel: 0, modestbranding: 1 };
  const playerVars = {
    ...baseOpts,
    ...(autoplay ? { autoplay: 1 } : {}),
    ...(controls === false ? { controls: 0 } : {}),
  };

  return (
    <div data-testid="story-youtube" className="p-3">
      <h5>YoutubeVideo</h5>
      <p className="text-body-secondary small">
        El contenedor y el reproductor se montan localmente; el iframe de
        YouTube requiere red solo para reproducir.
      </p>
      <div className="border rounded p-2" style={{ maxWidth: 520 }}>
        <YoutubeVideo
          key={JSON.stringify([videoId, ratio, playerVars, classes])}
          name="youtubeVideo"
          videoId={videoId}
          ratio={ratio}
          title={title}
          loading={loading as "lazy" | "eager"}
          youtubeOpts={playerVars}
          ytbClasses={classes}
        />
      </div>
    </div>
  );
}
