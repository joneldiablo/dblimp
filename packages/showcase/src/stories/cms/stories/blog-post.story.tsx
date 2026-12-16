import { BlogPost } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_IMAGE, DEMO_IMAGE_ALT } from "../fixtures";
import "../register";

const DEFAULT_RESUME =
  "Resumen generado con props estáticas y una galería local en data URI.";
const DEFAULT_CONTENT =
  "Contenido inyectado como children dentro del artículo.";

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "BlogPost título",
    group: "Contenido",
    description: "Título principal del artículo.",
  },
  {
    name: "resume",
    label: "Resumen",
    type: "textarea",
    default: DEFAULT_RESUME,
    group: "Contenido",
    description: "Texto de resumen (slot intro).",
  },
  {
    name: "content",
    label: "Contenido",
    type: "textarea",
    default: DEFAULT_CONTENT,
    group: "Contenido",
    description: "Texto inyectado como children del artículo.",
  },
  {
    name: "image",
    label: "Imagen",
    type: "string",
    default: DEMO_IMAGE,
    group: "Media",
    description: "URL/data URI de la imagen principal.",
  },
  {
    name: "backgroundImageSrc",
    label: "Imagen de fondo",
    type: "string",
    default: DEMO_IMAGE_ALT,
    group: "Media",
    description: "Prop backgroundImageSrc pasada al componente.",
  },
  {
    name: "color",
    label: "Color",
    type: "select",
    default: "primary",
    options: [
      { label: "Primary", value: "primary" },
      { label: "Secondary", value: "secondary" },
      { label: "Success", value: "success" },
      { label: "Danger", value: "danger" },
      { label: "Warning", value: "warning" },
      { label: "Info", value: "info" },
      { label: "Dark", value: "dark" },
    ],
    group: "Estilos",
    description: "Color Bootstrap del título y borde inferior.",
  },
  {
    name: "gallery",
    label: "Galería",
    type: "json",
    default: [DEMO_IMAGE, DEMO_IMAGE_ALT],
    group: "Media",
    description: "Lista JSON de URLs para la galería (SlideContainer).",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Nombre de icono IcoMoon; vacío para ocultarlo.",
  },
];

export default function BlogPostStory(props: Record<string, any> = {}) {
  const {
    title = "BlogPost título",
    resume = DEFAULT_RESUME,
    content = DEFAULT_CONTENT,
    image = DEMO_IMAGE,
    backgroundImageSrc = DEMO_IMAGE_ALT,
    color = "primary",
    gallery: galleryProp = [DEMO_IMAGE, DEMO_IMAGE_ALT],
    icon = "",
  } = props;
  const gallery = Array.isArray(galleryProp)
    ? galleryProp
    : [DEMO_IMAGE, DEMO_IMAGE_ALT];

  return (
    <div data-testid="story-cms" className="p-3">
      <BlogPost
        key={JSON.stringify(gallery)}
        name="blogPost"
        title={title}
        resume={resume}
        image={image}
        imageSrc={image}
        backgroundImageSrc={backgroundImageSrc}
        color={color}
        icon={icon || undefined}
        gallery={gallery}
      >
        <p className="mb-0">{content}</p>
      </BlogPost>
    </div>
  );
}
