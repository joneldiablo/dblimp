import { useState } from "react";

import "@splidejs/react-splide/css";
import { addComponents } from "@dblimp/core";
// @ts-expect-error -- @splidejs/react-splide ships types outside its exports map
import { Splide as BaseSplide } from "@splidejs/react-splide";
import SlideContainer from "@dblimp/bs6/containers/slide-container";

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

const BASE_SLIDES = [
  { title: "Slide 1", text: "First Splide slide rendered inside SlideContainer." },
  { title: "Slide 2", text: "Second slide with arrows and pagination." },
  { title: "Slide 3", text: "Third slide rendered from React children." },
];

const SLIDE_OPTIONS = {
  type: "slide",
  perPage: 1,
  gap: "0.75rem",
  arrows: true,
  pagination: true,
  rewind: false,
};

export default function SlideStory() {
  const [showExtra, setShowExtra] = useState(false);
  const slides = showExtra
    ? [
        ...BASE_SLIDES,
        { title: "Slide 4", text: "Extra slide added interactively." },
      ]
    : BASE_SLIDES;

  return (
    <StoryFrame
      testId="story-slide"
      title="SlideContainer"
      description="Splide carousel rendered through the bs6 schema wrapper with slide options."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="toggle-slide"
          onClick={() => setShowExtra((value) => !value)}
        >
          {showExtra ? "Remove extra slide" : "Add extra slide"}
        </button>
        <span className="badge text-bg-light" data-testid="slide-count">
          {slides.length} slides
        </span>
      </ControlBar>

      <div className="border rounded p-2" data-testid="slide-container">
        <SlideContainer
          key={slides.length}
          name="slideDemo"
          fullWidth
          options={SLIDE_OPTIONS}
          slideClasses="p-1"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className="p-4 rounded border bg-light"
              data-testid={`slide-${index + 1}`}
            >
              <h3 className="h6">{slide.title}</h3>
              <p className="mb-0 small text-muted">{slide.text}</p>
            </div>
          ))}
        </SlideContainer>
      </div>
    </StoryFrame>
  );
}
