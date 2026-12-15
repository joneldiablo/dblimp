import { MemoryRouter } from "react-router-dom";

import { CardNavigation } from "@dblimp/cms";

import { DEMO_MENU } from "../fixtures";
import "../register";

export default function CardNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <div data-testid="story-cms" className="p-3">
        <CardNavigation
          name="cardNav"
          title="Navegación"
          description="Tarjetas de ejemplo"
          imageSrc=""
          backgroundImageSrc=""
          menu={DEMO_MENU}
          cardClasses="shadow-sm"
          iconClasses="text-primary"
          labelClasses="fw-semibold"
        />
      </div>
    </MemoryRouter>
  );
}
