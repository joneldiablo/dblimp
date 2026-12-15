import SlideContainer from "@dblimp/bs5/containers/slide-container";

export default function SlideStory() {
  return (
    <div data-testid="story-slide" className="p-3">
      <div style={{ maxWidth: 640 }}>
        <SlideContainer
          name="bs5SlideDemo"
          options={{
            type: "slide",
            perPage: 2,
            gap: "1rem",
            arrows: true,
            pagination: true,
            breakpoints: { 480: { perPage: 1 } },
          }}
          _props={{ "data-testid": "slide-box" }}
        >
          <div
            className="p-4 border rounded bg-light text-center"
            data-testid="slide-1"
          >
            Slide 1
          </div>
          <div
            className="p-4 border rounded bg-light text-center"
            data-testid="slide-2"
          >
            Slide 2
          </div>
          <div
            className="p-4 border rounded bg-light text-center"
            data-testid="slide-3"
          >
            Slide 3
          </div>
          <div
            className="p-4 border rounded bg-light text-center"
            data-testid="slide-4"
          >
            Slide 4
          </div>
        </SlideContainer>
      </div>
    </div>
  );
}
