import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { CardPanelNavigation } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU = [
  {
    name: "intro",
    label: "Introduction",
    path: "/docs/intro",
    to: "/docs/intro",
    icon: "info",
    description: "Getting started with the panel",
  },
  {
    name: "api",
    label: "API reference",
    path: "/docs/api",
    to: "/docs/api",
    icon: "gears",
    description: "Component props and events",
  },
  {
    name: "guides",
    label: "Guides",
    path: "/docs/guides",
    to: "/docs/guides",
    icon: "support",
    description: "How-to articles",
  },
];

function CardPanelNavigationDemo() {
  const location = useLocation();
  const navigate = useNavigate();
  const changes = useComponentValue<unknown>("change", "cardPanelDemo", "");
  return (
    <div data-testid="story-card-panel-navigation" className="p-2">
      <p className="small text-body-secondary" data-testid="card-panel-pathname">
        Ruta actual: <code>{location.pathname}</code>
      </p>
      <CardPanelNavigation
        name="cardPanelDemo"
        basePath="/docs"
        location={location}
        menu={MENU}
      >
        <div className="p-3 border rounded">
          <h5 data-testid="card-panel-content">
            Panel para {location.pathname}
          </h5>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            data-testid="card-panel-back"
            onClick={() => navigate("/docs")}
          >
            Volver a las tarjetas
          </button>
        </div>
      </CardPanelNavigation>
      <ValuePreview testId="card-panel-changed" value={changes} />
    </div>
  );
}

export default function CardPanelNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/docs"]}>
      <CardPanelNavigationDemo />
    </MemoryRouter>
  );
}
