import { useEffect, useState } from "react";

import "@splidejs/react-splide/css";
import { addComponents } from "@dblimp/core";
// @ts-expect-error -- @splidejs/react-splide ships types outside its exports map
import { Splide as BaseSplide } from "@splidejs/react-splide";
import SlideContainer from "@dblimp/bs6/containers/slide-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

/**
 * JsonRender forwards label/placeholder/managerName metadata to every template
 * component; Splide spreads unknown props onto its root DOM node. Strip those
 * keys before rendering the real Splide instance to keep the preview console
 * clean (reported as a component/library integration issue).
 */
function SplideStoryAdapter(props: Record<string, any>) {
  const sanitized = { ...props };
  ["managerName", "label", "placeholder", "message", "errorMessage"].forEach(
    (key) => delete sanitized[key]
  );
  return <BaseSplide {...sanitized} />;
}

addComponents({ Splide: SplideStoryAdapter });

interface SlideData {
  title: string;
  text: string;
}

const BASE_SLIDES: SlideData[] = [
  { title: "Slide 1", text: "First Splide slide rendered inside SlideContainer." },
  { title: "Slide 2", text: "Second slide with arrows and pagination." },
  { title: "Slide 3", text: "Third slide rendered from React children." },
];

const EXTRA_SLIDE: SlideData = {
  title: "Slide 4",
  text: "Extra slide added interactively.",
};

const SLIDE_OPTIONS = {
  type: "slide",
  perPage: 1,
  gap: "0.75rem",
  arrows: true,
  pagination: true,
  rewind: false,
};

const normalizeSlides = (value: unknown): SlideData[] => {
  if (!Array.isArray(value)) return BASE_SLIDES.map((slide) => ({ ...slide }));
  return value.map((item, index) => {
    if (typeof item === "string") return { title: item, text: "" };
    if (item && typeof item === "object" && !Array.isArray(item)) {
      const entry = item as Record<string, any>;
      return {
        title: String(entry.title ?? entry.label ?? `Slide ${index + 1}`),
        text: String(entry.text ?? entry.content ?? ""),
      };
    }
    return { title: `Slide ${index + 1}`, text: String(item ?? "") };
  });
};

const optionsKey = (options: Record<string, any>): string => {
  try {
    return JSON.stringify(options);
  } catch {
    return "options";
  }
};

export const attributes: StoryAttribute[] = [
  {
    name: "slides",
    label: "Slides (JSON)",
    type: "json",
    default: BASE_SLIDES,
    group: "Contenido",
    description: "Array de slides { title, text }.",
  },
  {
    name: "options",
    label: "Opciones Splide (JSON)",
    type: "json",
    default: SLIDE_OPTIONS,
    group: "Opciones",
    description: "Opciones del carrusel Splide (type, perPage, gap, arrows, pagination…).",
  },
  {
    name: "slideClasses",
    label: "Slide classes",
    type: "string",
    default: "p-1",
    group: "Estilos",
    description: "Clases aplicadas a cada SplideSlide.",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Omite las clases de ancho de Bootstrap.",
  },
];

export default function SlideStory(props: Record<string, any> = {}) {
  const {
    slides: slidesProp = BASE_SLIDES,
    options: optionsProp = SLIDE_OPTIONS,
    slideClasses = "p-1",
    fullWidth = true,
  } = props;
  const [baseSlides, setBaseSlides] = useState<SlideData[]>(() =>
    normalizeSlides(slidesProp)
  );
  const [showExtra, setShowExtra] = useState(false);
  const slidesSignature = JSON.stringify(slidesProp);

  useEffect(() => {
    setBaseSlides(normalizeSlides(slidesProp));
    // Only reset slide data when the actual JSON content changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slidesSignature]);

  const slides = showExtra ? [...baseSlides, { ...EXTRA_SLIDE }] : baseSlides;
  const options =
    optionsProp &&
    typeof optionsProp === "object" &&
    !Array.isArray(optionsProp)
      ? (optionsProp as Record<string, any>)
      : SLIDE_OPTIONS;

  return (
    <StoryFrame
      testId="story-slide"
      title="SlideContainer"
      description="Splide carousel rendered through the bs6 schema wrapper with slide options."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-slide"
          onClick={() => setShowExtra((value) => !value)}
        >
          {showExtra ? "Remove extra slide" : "Add extra slide"}
        </button>
        <span className="badge bg-body-tertiary text-body" data-testid="slide-count">
          {slides.length} slides
        </span>
      </ControlBar>

      <div className="border rounded p-2" data-testid="slide-container">
        <SlideContainer
          key={`${slides.length}-${optionsKey(options)}`}
          name="slideDemo"
          fullWidth={!!fullWidth}
          options={options}
          slideClasses={slideClasses}
        >
          {slides.map((slide, index) => (
            <div
              key={`${slide.title}-${index}`}
              className="p-4 rounded border bg-light"
              data-testid={`slide-${index + 1}`}
            >
              <h3 className="h6">{slide.title}</h3>
              <p className="mb-0 small text-body-secondary">{slide.text}</p>
            </div>
          ))}
        </SlideContainer>
      </div>
    </StoryFrame>
  );
}
