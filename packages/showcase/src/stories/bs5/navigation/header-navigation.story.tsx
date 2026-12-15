import { MemoryRouter, useLocation } from "react-router-dom";

import { eventHandler } from "@dblimp/core";
import HeaderNavigation from "@dblimp/bs5/navigation/header-navigation";
import type { NavigationItem } from "@dblimp/bs5/navigation/navigation";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu: NavigationItem[] = [
  {
    name: "overview",
    label: <span data-testid="header-nav-overview">Resumen</span>,
    icon: "home",
    path: "/",
  },
  {
    name: "reports",
    label: <span data-testid="header-nav-reports">Reportes</span>,
    icon: "images",
    path: "/reports",
  },
  {
    name: "config",
    label: <span data-testid="header-nav-config">Configuración</span>,
    icon: "gear",
    path: "/config",
  },
];

function HeaderNavigationDemo() {
  const location = useLocation();
  return (
    <>
      <div className="d-flex align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="header-nav-toggle"
          onClick={() => eventHandler.dispatch("bs5HeaderNavToggle")}
        >
          Alternar etiquetas
        </button>
        <code className="small" data-testid="header-nav-location">
          {location.pathname}
        </code>
      </div>
      <HeaderNavigation
        name="bs5HeaderNavDemo"
        location={location}
        toggle="bs5HeaderNavToggle"
        menu={menu}
        classes="nav flex-column nav-underline border rounded p-2"
        style={{ maxWidth: 240 }}
        _props={{ "data-testid": "header-nav-root" }}
      />
    </>
  );
}

export default function HeaderNavigationStory() {
  return (
    <div data-testid="story-header-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <HeaderNavigationDemo />
      </MemoryRouter>
    </div>
  );
}
