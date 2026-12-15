import { Image } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

const svgA = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient></defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="120" cy="100" r="54" fill="rgba(255,255,255,.35)"/>
    <text x="320" y="195" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="34">Imagen local (SVG)</text>
  </svg>`
);

const svgSmall = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
    <rect width="320" height="180" fill="#dbeafe"/>
    <text x="160" y="98" text-anchor="middle" fill="#1d4ed8" font-family="sans-serif" font-size="26">Small source</text>
  </svg>`
);

const dataUri = `data:image/svg+xml,${svgA}`;
const smallUri = `data:image/svg+xml,${svgSmall}`;

export const attributes: StoryAttribute[] = [
  {
    name: "alt",
    label: "Alt",
    type: "string",
    default: "Placeholder SVG con gradiente azul",
    group: "Imagen principal",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 360,
    min: 80,
    max: 640,
    step: 20,
    group: "Imagen principal",
  },
  {
    name: "height",
    label: "Alto",
    type: "number",
    default: 200,
    min: 60,
    max: 400,
    step: 20,
    group: "Imagen principal",
  },
  {
    name: "objectFit",
    label: "Object fit",
    type: "select",
    default: "cover",
    options: [
      { label: "cover", value: "cover" },
      { label: "contain", value: "contain" },
      { label: "fill", value: "fill" },
      { label: "none", value: "none" },
      { label: "scale-down", value: "scale-down" },
    ],
    group: "Imagen principal",
  },
  {
    name: "objectPosition",
    label: "Object position",
    type: "string",
    default: "center",
    group: "Imagen principal",
  },
  {
    name: "maxWidth",
    label: "Max width (style)",
    type: "number",
    default: 360,
    min: 80,
    max: 640,
    step: 20,
    group: "Estilos",
  },
  {
    name: "imageClasses",
    label: "Clases de imagen",
    type: "string",
    default: "rounded border",
    group: "Estilos",
  },
  {
    name: "caption",
    label: "Figcaption",
    type: "string",
    default: "Figcaption: imagen local sin red",
    group: "Contenido",
  },
];

export default function ImageStory(props: Record<string, any> = {}) {
  const {
    alt = "Placeholder SVG con gradiente azul",
    width = 360,
    height = 200,
    objectFit = "cover",
    objectPosition = "center",
    maxWidth = 360,
    imageClasses = "rounded border",
    caption = "Figcaption: imagen local sin red",
  } = props;
  return (
    <StoryFrame
      testId="story-media-image"
      title="Image"
      description="Imagen responsive con <picture>, src string u objeto de sources por min-width, objectFit/objectPosition y figcaption."
    >
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <Image
            name="image-demo"
            src={dataUri}
            alt={alt}
            width={Number(width) || 360}
            height={Number(height) || 200}
            objectFit={objectFit}
            objectPosition={objectPosition}
            imageClasses={imageClasses}
            style={{ maxWidth: Number(maxWidth) || 360, margin: 0 }}
            contentProps={{ "data-testid": "image-caption" }}
            classes="m-0"
            _props={{ "data-testid": "image-root" }}
          >
            {caption}
          </Image>
        </div>
        <div className="col-12 col-md-6">
          <Image
            name="image-sources-demo"
            src={{ default: smallUri, "640": dataUri }}
            alt="Imagen con object-fit contain"
            width={320}
            height={160}
            objectFit="contain"
            imageClasses="rounded border bg-light"
            contentProps={{ "data-testid": "image-sources-caption" }}
            _props={{ "data-testid": "image-sources-root" }}
          >
            sources: default + min-width 640px
          </Image>
        </div>
      </div>
    </StoryFrame>
  );
}
