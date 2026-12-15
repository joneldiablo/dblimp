import "swiper/css";

import { Hero, HeroContainer } from "@dblimp/swiper";

import type { StoryAttribute } from "../../../types";

const DEFAULT_SLIDES = [
  { id: 0, title: "Hero 1", bg: "#0d6efd" },
  { id: 1, title: "Hero 2", bg: "#198754" },
  { id: 2, title: "Hero 3", bg: "#6f42c1" },
];

const DEFAULT_HERO_CLASSES =
  "text-white d-flex align-items-center justify-content-center";

export const attributes: StoryAttribute[] = [
  {
    name: "slides",
    label: "Slides",
    type: "json",
    default: DEFAULT_SLIDES,
    group: "Datos",
    description: "Lista JSON de slides { id, title, bg }.",
  },
  {
    name: "slidesPerView",
    label: "Slides por vista",
    type: "number",
    default: 1,
    min: 1,
    group: "Swiper",
  },
  {
    name: "spaceBetween",
    label: "Separación",
    type: "number",
    default: 0,
    min: 0,
    group: "Swiper",
  },
  {
    name: "autoplayDelay",
    label: "Autoplay (ms)",
    type: "number",
    default: 60000,
    min: 0,
    step: 1000,
    group: "Swiper",
  },
  {
    name: "loop",
    label: "Loop",
    type: "boolean",
    default: false,
    group: "Swiper",
  },
  {
    name: "height",
    label: "Alto del Hero",
    type: "number",
    default: 220,
    min: 80,
    group: "Presentación",
  },
  {
    name: "classes",
    label: "Clases del Hero",
    type: "string",
    default: DEFAULT_HERO_CLASSES,
    group: "Estilos",
  },
];

export default function HeroContainerStory(props: Record<string, any> = {}) {
  const {
    slides: slidesProp = DEFAULT_SLIDES,
    slidesPerView = 1,
    spaceBetween = 0,
    autoplayDelay = 60000,
    loop = false,
    height = 220,
    classes = DEFAULT_HERO_CLASSES,
  } = props;
  const slides = Array.isArray(slidesProp) && slidesProp.length
    ? slidesProp
    : DEFAULT_SLIDES;

  return (
    <div data-testid="story-swiper" className="p-3">
      <h5>HeroContainer / Hero</h5>
      <div className="border rounded pb-0 overflow-hidden">
        <HeroContainer
          key={JSON.stringify([
            slides,
            slidesPerView,
            spaceBetween,
            autoplayDelay,
            loop,
          ])}
          name="demoHero"
          slidesPerView={slidesPerView}
          spaceBetween={spaceBetween}
          autoplayDelay={autoplayDelay}
          swiperprops={{ loop }}
        >
          {slides.map((slide: any, index: number) => {
            const id = slide?.id ?? index;
            return (
              <Hero
                key={id}
                style={{ height, background: slide?.bg || "#0d6efd" }}
                className={classes}
              >
                <div
                  data-testid={`swiper-slide-${id}`}
                  className="text-center"
                >
                  <h3 className="mb-1">{slide?.title ?? `Hero ${index + 1}`}</h3>
                  <p className="mb-0 small">Slide sin imágenes externas</p>
                </div>
              </Hero>
            );
          })}
        </HeroContainer>
      </div>
    </div>
  );
}
