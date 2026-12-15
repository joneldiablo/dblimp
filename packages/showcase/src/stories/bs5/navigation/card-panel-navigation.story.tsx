import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import CardPanelNavigation from "@dblimp/bs5/navigation/card-panel-navigation/card-panel-navigation";

import { BACKGROUND_SVG, ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = [
  {
    name: "users",
    to: "/panel/users",
    path: "/panel/users",
    label: "Usuarios",
    description: "Gestión de usuarios",
    icon: "home",
    background: BACKGROUND_SVG,
  },
  {
    name: "catalog",
    to: "/panel/catalog",
    path: "/panel/catalog",
    label: "Catálogo",
    description: "Productos y categorías",
    icon: "images",
    background: BACKGROUND_SVG,
  },
  {
    name: "settings",
    to: "/panel/settings",
    path: "/panel/settings",
    label: "Ajustes",
    description: "Configuración general",
    icon: "gear",
    background: BACKGROUND_SVG,
  },
];

function CardPanelDemo() {
  const location = useLocation();
  const navigate = useNavigate();
  const [tick, setTick] = useState(0);

  // Nested CardNavigation resolves its template after mount; re-render once
  // per route so the cards/panel content become visible.
  useEffect(() => {
    const timer = setTimeout(() => setTick((value) => value + 1), 150);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="panel-go-base"
          onClick={() => navigate("/panel")}
        >
          Vista cards
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="panel-go-detail"
          onClick={() => navigate("/panel/users")}
        >
          Vista ruta
        </button>
        <code className="small" data-testid="panel-location">
          {location.pathname}
        </code>
        <span className="small text-muted" data-tick={tick} />
      </div>
      <div className="border rounded p-2">
        <CardPanelNavigation
          {...({
            name: "bs5CardPanelDemo",
            basePath: "/panel",
            location,
            menu,
            childrenIn: "bs5CardPanelDemo-children",
          } as any)}
          _props={{ "data-testid": "card-panel-root" }}
        >
          <div data-testid="card-panel-children" className="p-3">
            <h5>Detalle de ruta</h5>
            <p className="mb-0">
              Contenido hijo inyectado cuando la ruta no coincide con basePath.
            </p>
          </div>
        </CardPanelNavigation>
      </div>
    </>
  );
}

export default function CardPanelNavigationStory() {
  return (
    <div data-testid="story-card-panel-navigation" className="p-3">
      <MemoryRouter initialEntries={["/panel"]}>
        <CardPanelDemo />
      </MemoryRouter>
    </div>
  );
}
