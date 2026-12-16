import { MemoryRouter, useLocation } from "react-router-dom";

import CardListNavigation from "@dblimp/bs5/navigation/card-list-navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "dashboard",
    label: "Dashboard",
    description: "Métricas generales del sistema",
    path: "/dashboard",
    icon: "home",
  },
  {
    name: "catalog",
    label: "Catálogo",
    description: "Productos y categorías",
    path: "/catalog",
    icon: "images",
  },
  {
    name: "settings",
    label: "Ajustes",
    description: "Preferencias y configuración",
    path: "/settings",
    icon: "gear",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { name, label, description, path, icon }.",
  },
  {
    name: "listViewType",
    label: "Vista lista",
    type: "select",
    default: "list",
    options: [
      { label: "List", value: "list" },
      { label: "Cards", value: "cards" },
    ],
    group: "Vistas",
  },
  {
    name: "cardsViewType",
    label: "Vista cards",
    type: "select",
    default: "cards",
    options: [
      { label: "List", value: "list" },
      { label: "Cards", value: "cards" },
    ],
    group: "Vistas",
  },
  {
    name: "listName",
    label: "Nombre lista",
    type: "string",
    default: "bs5CardListDemo",
    group: "General",
  },
  {
    name: "cardsName",
    label: "Nombre cards",
    type: "string",
    default: "bs5CardsListDemo",
    group: "General",
  },
];

function CardListDemo(props: Record<string, any>) {
  const {
    menu = DEFAULT_MENU,
    listViewType = "list",
    cardsViewType = "cards",
    listName = "bs5CardListDemo",
    cardsName = "bs5CardsListDemo",
  } = props;
  const location = useLocation();
  const rawItems = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const items = rawItems.map((item: any) => ({ ...item }));
  return (
    <>
      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div className="border rounded" data-testid="card-list-list">
            <CardListNavigation
              key={`list-${listViewType}`}
              name={listName}
              location={location}
              menu={items}
              viewType={listViewType}
            />
          </div>
        </div>
        <div className="col-12 col-lg-7">
          <div className="border rounded" data-testid="card-list-cards">
            <CardListNavigation
              key={`cards-${cardsViewType}`}
              name={cardsName}
              location={location}
              menu={items}
              viewType={cardsViewType}
            />
          </div>
        </div>
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="card-list-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function CardListNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <div data-testid="story-card-list-navigation" className="p-3">
      <MemoryRouter initialEntries={["/dashboard"]}>
        <CardListDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
