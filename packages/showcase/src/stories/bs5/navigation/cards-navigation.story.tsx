import { MemoryRouter, useLocation } from "react-router-dom";

import CardsNavigation from "@dblimp/bs5/navigation/cards-navigation";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = [
  {
    name: "dashboard",
    label: <span data-testid="cards-item-dashboard">Dashboard</span>,
    description: "Métricas y resumen general",
    path: "/dashboard",
    icon: "home",
  },
  {
    name: "catalog",
    label: <span data-testid="cards-item-catalog">Catálogo</span>,
    description: "Gestión de productos",
    path: "/catalog",
    icon: "images",
  },
  {
    name: "settings",
    label: <span data-testid="cards-item-settings">Ajustes</span>,
    description: "Configuración del sistema",
    path: "/settings",
    icon: "gear",
  },
  {
    name: "reports",
    label: <span data-testid="cards-item-reports">Reportes</span>,
    description: "Exportaciones y métricas",
    path: "/reports",
    icon: "send",
  },
];

function CardsDemo() {
  const location = useLocation();
  return (
    <>
      <div
        className="border rounded overflow-hidden"
        data-testid="cards-navigation-shell"
      >
        <CardsNavigation
          name="bs5CardsNavDemo"
          location={location}
          menu={menu}
        />
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="cards-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function CardsNavigationStory() {
  return (
    <div data-testid="story-cards-navigation" className="p-3">
      <MemoryRouter initialEntries={["/dashboard"]}>
        <CardsDemo />
      </MemoryRouter>
    </div>
  );
}
