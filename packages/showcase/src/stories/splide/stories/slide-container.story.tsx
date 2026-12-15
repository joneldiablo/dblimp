import "@splidejs/splide/css";

import { SlideContainer } from "@dblimp/splide";

const slides = [
  { id: 0, title: "Slide 1", color: "bg-primary" },
  { id: 1, title: "Slide 2", color: "bg-success" },
  { id: 2, title: "Slide 3", color: "bg-danger" },
];

export default function SlideContainerStory() {
  return (
    <div data-testid="story-splide" className="p-3">
      <h5>SlideContainer</h5>
      <div className="border rounded p-2">
        <SlideContainer
          name="demoSplide"
          fullWidth
          slider={{
            options: {
              type: "loop",
              perPage: 1,
              rewind: true,
              arrows: true,
              pagination: true,
              gap: "0.5rem",
            },
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              data-testid={`splide-slide-${slide.id}`}
              className={`${slide.color} text-white rounded p-4 d-flex align-items-center justify-content-center`}
              style={{ minHeight: 180 }}
            >
              <div className="text-center">
                <h4 className="mb-1">{slide.title}</h4>
                <p className="mb-0 small">Contenido estático de ejemplo</p>
              </div>
            </div>
          ))}
        </SlideContainer>
      </div>
    </div>
  );
}
