import { MemoryRouter, useLocation } from "react-router-dom";

import { Link } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

function LinkProbe() {
  const location = useLocation();
  return (
    <div className="small mt-2">
      <div className="mb-2">
        <span className="badge text-bg-light" data-testid="link-location">
          {location.pathname}
          {location.search}
          {location.hash}
        </span>
      </div>
      <div className="d-flex flex-wrap gap-2">
        <Link
          name="link-demo"
          to="/detalle?tab=info#top"
          classes="btn btn-primary"
        >
          Ir a detalle
        </Link>
        <Link name="link-home" to="/" replace classes="btn btn-outline-secondary">
          Volver a inicio
        </Link>
      </div>
    </div>
  );
}

export default function LinkStory() {
  return (
    <StoryFrame
      testId="story-media-link"
      title="Link"
      description="Link envuelve react-router-dom Link; requiere un Router. Usa MemoryRouter para mantener la navegación dentro del preview."
    >
      <MemoryRouter initialEntries={["/inicio"]}>
        <LinkProbe />
      </MemoryRouter>
    </StoryFrame>
  );
}
