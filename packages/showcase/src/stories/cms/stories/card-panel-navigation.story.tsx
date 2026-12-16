import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import { CardPanelNavigation } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_MENU } from "../fixtures";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "basePath",
    label: "Ruta base",
    type: "string",
    default: "/",
    group: "Navegación",
    description: "Ruta donde se muestra el listado; el resto muestra el panel.",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEMO_MENU,
    group: "Datos",
    description: "Elementos JSON del menú de navegación.",
  },
  {
    name: "content",
    label: "Contenido",
    type: "textarea",
    default: "Contenido de la ruta",
    group: "Contenido",
    description: "Texto mostrado en el panel de ruta antes de la ruta actual.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Clases Bootstrap aplicadas a CardPanelNavigation.",
  },
  {
    name: "listLabel",
    label: "Botón listado",
    type: "string",
    default: "Ver listado",
    group: "Controles",
  },
  {
    name: "detailLabel",
    label: "Botón detalle",
    type: "string",
    default: "Ver panel de ruta",
    group: "Controles",
  },
];

function CardPanelDemo(props: Record<string, any>) {
  const {
    basePath = "/",
    menu: menuProp = DEMO_MENU,
    content = "Contenido de la ruta",
    classes = "",
    listLabel = "Ver listado",
    detailLabel = "Ver panel de ruta",
  } = props;
  const menu = Array.isArray(menuProp) ? menuProp : DEMO_MENU;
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
          {listLabel}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="card-panel-go-detail"
          onClick={() => navigate("/servicios")}
        >
          {detailLabel}
        </button>
        <span className="ms-auto small text-body-secondary">
          Ruta actual: <code data-testid="card-panel-path">{path}</code>
        </span>
      </div>
      <CardPanelNavigation
        key={JSON.stringify([menu, content, classes])}
        name="cardPanelNav"
        basePath={basePath}
        location={location}
        menu={menu}
        classes={classes}
      >
        <div className="alert alert-info mb-0">
          {content} <strong>{path}</strong>.
        </div>
      </CardPanelNavigation>
    </div>
  );
}

export default function CardPanelNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardPanelDemo {...props} />
    </MemoryRouter>
  );
}
