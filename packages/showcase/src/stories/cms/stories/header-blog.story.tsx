import { HeaderBlog } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_IMAGE, DEMO_IMAGE_SOFT } from "../fixtures";
import "../register";

const TAG_OPTIONS = [
  { label: "h1", value: "h1" },
  { label: "h2", value: "h2" },
  { label: "h3", value: "h3" },
  { label: "h4", value: "h4" },
  { label: "p", value: "p" },
  { label: "div", value: "div" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Cabecera del blog",
    group: "Contenido",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: "Título, descripción e imagen local sin recursos externos.",
    group: "Contenido",
  },
  {
    name: "imageSrc",
    label: "Imagen",
    type: "string",
    default: DEMO_IMAGE,
    group: "Media",
  },
  {
    name: "backgroundImageSrc",
    label: "Imagen de fondo",
    type: "string",
    default: DEMO_IMAGE_SOFT,
    group: "Media",
  },
  {
    name: "titleTag",
    label: "Tag del título",
    type: "select",
    default: "h1",
    options: TAG_OPTIONS,
    group: "Tipografía",
  },
  {
    name: "titleClasses",
    label: "Clases del título",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "descriptionTag",
    label: "Tag de descripción",
    type: "select",
    default: "p",
    options: TAG_OPTIONS,
    group: "Tipografía",
  },
  {
    name: "imageClasses",
    label: "Clases de imagen",
    type: "string",
    default: "m-0",
    group: "Estilos",
  },
];

export default function HeaderBlogStory(props: Record<string, any> = {}) {
  const {
    title = "Cabecera del blog",
    description = "Título, descripción e imagen local sin recursos externos.",
    imageSrc = DEMO_IMAGE,
    backgroundImageSrc = DEMO_IMAGE_SOFT,
    titleTag = "h1",
    titleClasses = "text-primary",
    descriptionTag = "p",
    imageClasses = "m-0",
  } = props;

  return (
    <div data-testid="story-cms" className="p-3">
      <HeaderBlog
        key={JSON.stringify([
          title,
          description,
          imageSrc,
          backgroundImageSrc,
          titleTag,
          titleClasses,
          descriptionTag,
          imageClasses,
        ])}
        name="headerBlog"
        title={title}
        description={description}
        imageSrc={imageSrc}
        backgroundImageSrc={backgroundImageSrc}
        titleTag={titleTag}
        titleClasses={titleClasses}
        descriptionTag={descriptionTag}
        imageClasses={imageClasses}
      />
    </div>
  );
}
