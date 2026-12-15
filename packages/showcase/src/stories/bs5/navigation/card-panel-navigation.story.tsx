import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import CardPanelNavigation from "@dblimp/bs5/navigation/card-panel-navigation/card-panel-navigation";

import type { StoryAttribute } from "../../../types";
import { BACKGROUND_SVG, ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "users",
    to: "/panel/users",
    path: "/panel/users",
    label: "Usuarios",
    description: "Gestión de usuarios",
    icon: "home",
  },
  {
    name: "catalog",
    to: "/panel/catalog",
    path: "/panel/catalog",
    label: "Catálogo",
    description: "Productos y categorías",
    icon: "images",
  },
  {
    name: "settings",
    to: "/panel/settings",
    path: "/panel/settings",
    label: "Ajustes",
    description: "Configuración general",
    icon: "gear",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "basePath",
    label: "Ruta base",
    type: "string",
    default: "/panel",
    group: "Navegación",
    description: "Ruta donde se muestra la vista de cards.",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { name, to, path, label, description, icon }.",
  },
  {
    name: "childrenTitle",
    label: "Título detalle",
    type: "string",
    default: "Detalle de ruta",
    group: "Contenido",
  },
  {
    name: "childrenText",
    label: "Texto detalle",
    type: "textarea",
    default:
      "Contenido hijo inyectado cuando la ruta no coincide con basePath.",
    group: "Contenido",
  },
  {
    name: "childrenIn",
    label: "childrenIn",
    type: "string",
    default: "bs5CardPanelDemo-children",
    group: "General",
  },
  {
    name: "cardsButtonLabel",
    label: "Botón vista cards",
    type: "string",
    default: "Vista cards",
    group: "Contenido",
  },
  {
    name: "detailButtonLabel",
    label: "Botón vista ruta",
    type: "string",
    default: "Vista ruta",
    group: "Contenido",
  },
];

function CardPanelDemo(props: Record<string, any>) {
  const {
    basePath = "/panel",
    menu = DEFAULT_MENU,
    childrenTitle = "Detalle de ruta",
    childrenText = "Contenido hijo inyectado cuando la ruta no coincide con basePath.",
    childrenIn = "bs5CardPanelDemo-children",
    cardsButtonLabel = "Vista cards",
    detailButtonLabel = "Vista ruta",
  } = props;
  const location = useLocation();
  const navigate = useNavigate();
  const [tick, setTick] = useState(0);

  const rawMenu = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const mappedMenu = rawMenu.map((item: any) => ({
    ...item,
    background: item?.background || BACKGROUND_SVG,
  }));
  const menuKey = JSON.stringify(mappedMenu);

  // Nested CardNavigation resolves its template after mount; re-render once
  // per route so the cards/panel content become visible.
  useEffect(() => {
    const timer = setTimeout(() => setTick((value) => value + 1), 150);
    return () => clearTimeout(timer);
  }, [location.pathname, menuKey, basePath, childrenIn]);

  const detailPath = mappedMenu[0]?.to || mappedMenu[0]?.path || "/panel/users";

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="panel-go-base"
          onClick={() => navigate(basePath)}
        >
          {cardsButtonLabel}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="panel-go-detail"
          onClick={() => navigate(detailPath)}
        >
          {detailButtonLabel}
        </button>
        <code className="small" data-testid="panel-location">
          {location.pathname}
        </code>
        <span className="small text-muted" data-tick={tick} />
      </div>
      <div className="border rounded p-2">
        <CardPanelNavigation
          key={`${basePath}-${childrenIn}-${menuKey}`}
          {...({
            name: "bs5CardPanelDemo",
            basePath,
            location,
            menu: mappedMenu,
            childrenIn,
          } as any)}
          _props={{ "data-testid": "card-panel-root" }}
        >
          <div data-testid="card-panel-children" className="p-3">
            <h5>{childrenTitle}</h5>
            <p className="mb-0">{childrenText}</p>
          </div>
        </CardPanelNavigation>
      </div>
    </>
  );
}

export default function CardPanelNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <div data-testid="story-card-panel-navigation" className="p-3">
      <MemoryRouter initialEntries={["/panel"]}>
        <CardPanelDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
