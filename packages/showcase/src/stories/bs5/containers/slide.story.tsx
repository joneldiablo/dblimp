import SlideContainer from "@dblimp/bs5/containers/slide-container";

import type { StoryAttribute } from "../../../types";

const DEFAULT_OPTIONS = {
  type: "slide",
  perPage: 2,
  gap: "1rem",
  arrows: true,
  pagination: true,
  breakpoints: { 480: { perPage: 1 } },
};

const DEFAULT_SLIDES = ["Slide 1", "Slide 2", "Slide 3", "Slide 4"];

export const attributes: StoryAttribute[] = [
  {
    name: "options",
    label: "Opciones Splide",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Datos",
    description: "Objeto de opciones pasado a Splide.",
  },
  {
    name: "slides",
    label: "Slides",
    type: "json",
    default: DEFAULT_SLIDES,
    group: "Datos",
    description: "Array de strings u objetos { label }.",
  },
  {
    name: "slideClasses",
    label: "Clases slide",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "maxWidth",
    label: "Ancho máximo",
    type: "number",
    default: 640,
    group: "Layout",
  },
];

export default function SlideStory(props: Record<string, any> = {}) {
  const {
    options = DEFAULT_OPTIONS,
    slides = DEFAULT_SLIDES,
    slideClasses = "",
    maxWidth = 640,
  } = props;
  const splideOptions =
    options && typeof options === "object"
      ? JSON.parse(JSON.stringify(options))
      : DEFAULT_OPTIONS;
  const list = Array.isArray(slides) && slides.length ? slides : DEFAULT_SLIDES;

  return (
    <div data-testid="story-slide" className="p-3">
      <div style={{ maxWidth }}>
        <SlideContainer
          key={`${JSON.stringify(splideOptions)}-${JSON.stringify(list)}`}
          name="bs5SlideDemo"
          options={splideOptions}
          slideClasses={slideClasses}
          _props={{ "data-testid": "slide-box" }}
        >
          {list.map((slide: any, index: number) => (
            <div
              className="p-4 border rounded bg-light text-center"
              data-testid={`slide-${index + 1}`}
              key={index}
            >
              {typeof slide === "object" && slide !== null
                ? String(slide.label ?? JSON.stringify(slide))
                : String(slide)}
            </div>
          ))}
        </SlideContainer>
      </div>
    </div>
  );
}
