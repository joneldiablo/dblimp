import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { CardPanelNavigation } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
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

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro) con name, label, path/to, icon y description.",
  },
  {
    name: "basePath",
    type: "string",
    default: "/docs",
    group: "Ruta",
    description: "Ruta base que muestra el selector de tarjetas.",
  },
  {
    name: "initialPath",
    label: "Ruta inicial",
    type: "string",
    default: "/docs",
    group: "Ruta",
    description:
      "Entrada inicial del MemoryRouter; cambiarla remonta el router para reflejarse.",
  },
  {
    name: "panelTitle",
    label: "Título del panel",
    type: "string",
    default: "Panel para",
    group: "Contenido",
    description: "Prefijo del título del panel; la ruta actual se añade al final.",
  },
  {
    name: "backLabel",
    label: "Texto botón volver",
    type: "string",
    default: "Volver a las tarjetas",
    group: "Contenido",
  },
];

function CardPanelNavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    basePath = "/docs",
    panelTitle = "Panel para",
    backLabel = "Volver a las tarjetas",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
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
        basePath={basePath}
        location={location}
        menu={normalizedMenu}
      >
        <div className="p-3 border rounded">
          <h5 data-testid="card-panel-content">
            {panelTitle} {location.pathname}
          </h5>
          <button
            type="button"
            className="btn btn-outline theme-secondary btn-sm"
            data-testid="card-panel-back"
            onClick={() => navigate(basePath || "/docs")}
          >
            {backLabel}
          </button>
        </div>
      </CardPanelNavigation>
      <ValuePreview testId="card-panel-changed" value={changes} />
    </div>
  );
}

export default function CardPanelNavigationStory(
  props: Record<string, any> = {}
) {
  const {
    menu = MENU,
    basePath = "/docs",
    initialPath = "/docs",
    panelTitle = "Panel para",
    backLabel = "Volver a las tarjetas",
  } = props;
  const entry = initialPath || "/docs";
  return (
    <MemoryRouter key={entry} initialEntries={[entry]}>
      <CardPanelNavigationDemo
        menu={menu}
        basePath={basePath}
        panelTitle={panelTitle}
        backLabel={backLabel}
      />
    </MemoryRouter>
  );
}
