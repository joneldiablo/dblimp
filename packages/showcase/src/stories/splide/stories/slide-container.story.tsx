import "@splidejs/splide/css";

import { SlideContainer } from "@dblimp/splide";

import type { StoryAttribute } from "../../../types";

const DEFAULT_SLIDES = [
  { id: 0, title: "Slide 1", color: "bg-primary" },
  { id: 1, title: "Slide 2", color: "bg-success" },
  { id: 2, title: "Slide 3", color: "bg-danger" },
];

const DEFAULT_OPTIONS = {
  type: "loop",
  perPage: 1,
  rewind: true,
  arrows: true,
  pagination: true,
  gap: "0.5rem",
};

export const attributes: StoryAttribute[] = [
  {
    name: "slides",
    label: "Slides",
    type: "json",
    default: DEFAULT_SLIDES,
    group: "Datos",
    description: "Lista JSON de slides { id, title, color }.",
  },
  {
    name: "options",
    label: "Opciones Splide",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Configuración",
    description: "Objeto options de Splide (type, gap, rewind, speed…).",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Presentación",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "perPage",
    label: "Slides por página",
    type: "number",
    default: 1,
    min: 1,
    group: "Configuración",
  },
  {
    name: "arrows",
    label: "Flechas",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "pagination",
    label: "Paginación",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "drag",
    label: "Drag",
    type: "boolean",
    default: true,
    group: "Controles",
  },
];

export default function SlideContainerStory(props: Record<string, any> = {}) {
  const {
    slides: slidesProp = DEFAULT_SLIDES,
    options: optionsProp = DEFAULT_OPTIONS,
    fullWidth = true,
    classes = "",
    perPage = 1,
    arrows = true,
    pagination = true,
    drag = true,
  } = props;
  const slides = Array.isArray(slidesProp) && slidesProp.length
    ? slidesProp
    : DEFAULT_SLIDES;
  const baseOptions =
    optionsProp &&
    typeof optionsProp === "object" &&
    !Array.isArray(optionsProp)
      ? optionsProp
      : DEFAULT_OPTIONS;
  const mergedOptions = {
    ...baseOptions,
    perPage,
    arrows,
    pagination,
    drag,
  };

  return (
    <div data-testid="story-splide" className="p-3">
      <h5>SlideContainer</h5>
      <div className="border rounded p-2">
        <SlideContainer
          key={JSON.stringify([slides, mergedOptions])}
          name="demoSplide"
          fullWidth={fullWidth}
          classes={classes}
          slider={{ options: mergedOptions }}
        >
          {slides.map((slide: any, index: number) => {
            const id = slide?.id ?? index;
            return (
              <div
                key={id}
                data-testid={`splide-slide-${id}`}
                className={`${slide?.color || "bg-primary"} text-white rounded p-4 d-flex align-items-center justify-content-center`}
                style={{ minHeight: 180 }}
              >
                <div className="text-center">
                  <h4 className="mb-1">{slide?.title ?? `Slide ${index + 1}`}</h4>
                  <p className="mb-0 small">Contenido estático de ejemplo</p>
                </div>
              </div>
            );
          })}
        </SlideContainer>
      </div>
    </div>
  );
}
