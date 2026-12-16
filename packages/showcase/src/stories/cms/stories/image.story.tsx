import { Image } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_IMAGE } from "../fixtures";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "src",
    label: "Origen (src)",
    type: "string",
    default: DEMO_IMAGE,
    group: "Media",
    description: "URL o data URI de la imagen.",
  },
  {
    name: "alt",
    label: "Texto alternativo",
    type: "string",
    default: "Imagen de ejemplo CMS",
    group: "Media",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 320,
    group: "Dimensiones",
  },
  {
    name: "height",
    label: "Alto",
    type: "number",
    default: 180,
    group: "Dimensiones",
  },
  {
    name: "objectFit",
    label: "objectFit",
    type: "select",
    default: "cover",
    options: [
      { label: "cover", value: "cover" },
      { label: "contain", value: "contain" },
      { label: "fill", value: "fill" },
      { label: "none", value: "none" },
      { label: "scale-down", value: "scale-down" },
    ],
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
    label: "Caption",
    type: "textarea",
    default: "",
    group: "Contenido",
    description: "Texto del figcaption (children de Image).",
  },
];

export default function ImageStory(props: Record<string, any> = {}) {
  const {
    src = DEMO_IMAGE,
    alt = "Imagen de ejemplo CMS",
    width = 320,
    height = 180,
    objectFit = "cover",
    imageClasses = "rounded border",
    caption = "",
  } = props;

  return (
    <div data-testid="story-cms" className="p-3">
      <h5>Image</h5>
      <Image
        name="demoImage"
        src={src}
        alt={alt}
        width={width}
        height={height}
        objectFit={objectFit}
        imageClasses={imageClasses}
      >
        {caption}
      </Image>
    </div>
  );
}
