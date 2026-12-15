import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import { CardPanelNavigation } from "@dblimp/cms";

import { DEMO_MENU } from "../fixtures";
import "../register";

function CardPanelDemo() {
  const location = useLocation();
  const navigate = useNavigate();
  const [path, setPath] = useState(location.pathname);

  useEffect(() => {
    setPath(location.pathname);
  }, [location.pathname]);

  return (
    <div data-testid="story-cms" className="p-3">
      <div className="d-flex gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="card-panel-go-list"
          onClick={() => navigate("/")}
        >
          Ver listado
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="card-panel-go-detail"
          onClick={() => navigate("/servicios")}
        >
          Ver panel de ruta
        </button>
        <span className="ms-auto small text-body-secondary">
          Ruta actual: <code data-testid="card-panel-path">{path}</code>
        </span>
      </div>
      <CardPanelNavigation
        key={path}
        name="cardPanelNav"
        basePath="/"
        location={location}
        menu={DEMO_MENU}
      >
        <div className="alert alert-info mb-0">
          Contenido de la ruta <strong>{path}</strong>.
        </div>
      </CardPanelNavigation>
    </div>
  );
}

export default function CardPanelNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardPanelDemo />
    </MemoryRouter>
  );
}
