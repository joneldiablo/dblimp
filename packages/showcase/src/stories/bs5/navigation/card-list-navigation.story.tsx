import { MemoryRouter, useLocation } from "react-router-dom";

import CardListNavigation from "@dblimp/bs5/navigation/card-list-navigation";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = [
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

function CardListDemo() {
  const location = useLocation();
  return (
    <>
      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div
            className="border rounded"
            data-testid="card-list-list"
          >
            <CardListNavigation
              name="bs5CardListDemo"
              location={location}
              menu={menu}
              viewType="list"
            />
          </div>
        </div>
        <div className="col-12 col-lg-7">
          <div
            className="border rounded"
            data-testid="card-list-cards"
          >
            <CardListNavigation
              name="bs5CardsListDemo"
              location={location}
              menu={menu}
              viewType="cards"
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

export default function CardListNavigationStory() {
  return (
    <div data-testid="story-card-list-navigation" className="p-3">
      <MemoryRouter initialEntries={["/dashboard"]}>
        <CardListDemo />
      </MemoryRouter>
    </div>
  );
}
