import "swiper/css";

import { Hero, HeroContainer } from "@dblimp/swiper";

const slides = [
  { id: 0, title: "Hero 1", bg: "#0d6efd" },
  { id: 1, title: "Hero 2", bg: "#198754" },
  { id: 2, title: "Hero 3", bg: "#6f42c1" },
];

export default function HeroContainerStory() {
  return (
    <div data-testid="story-swiper" className="p-3">
      <h5>HeroContainer / Hero</h5>
      <div className="border rounded pb-0 overflow-hidden">
        <HeroContainer
          name="demoHero"
          slidesPerView={1}
          spaceBetween={0}
          autoplayDelay={60000}
        >
          {slides.map((slide) => (
            <Hero
              key={slide.id}
              style={{ height: 220, background: slide.bg }}
              className="text-white d-flex align-items-center justify-content-center"
            >
              <div
                data-testid={`swiper-slide-${slide.id}`}
                className="text-center"
              >
                <h3 className="mb-1">{slide.title}</h3>
                <p className="mb-0 small">Slide sin imágenes externas</p>
              </div>
            </Hero>
          ))}
        </HeroContainer>
      </div>
    </div>
  );
}
