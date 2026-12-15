import { MemoryRouter, useLocation } from "react-router-dom";

import { eventHandler } from "@dblimp/core";
import Navigation from "@dblimp/bs5/navigation/navigation";
import type { NavigationItem } from "@dblimp/bs5/navigation/navigation";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu: NavigationItem[] = [
  {
    name: "home",
    label: <span data-testid="nav-label-home">Inicio</span>,
    icon: "home",
    path: "/",
  },
  {
    name: "catalog",
    label: <span data-testid="nav-label-catalog">Catálogo</span>,
    icon: "images",
    menu: [
      {
        name: "products",
        label: <span data-testid="nav-label-products">Productos</span>,
        icon: "check",
        path: "/products",
      },
      {
        name: "orders",
        label: <span data-testid="nav-label-orders">Pedidos</span>,
        icon: "send",
        path: "/orders",
      },
    ],
  },
  {
    name: "about",
    label: <span data-testid="nav-label-about">Acerca</span>,
    icon: "info",
    path: "/about",
  },
];

function NavigationDemo() {
  const location = useLocation();
  return (
    <>
      <div className="d-flex align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="nav-toggle"
          onClick={() => eventHandler.dispatch("bs5NavToggle")}
        >
          Alternar etiquetas
        </button>
        <code className="small" data-testid="nav-location">
          {location.pathname}
        </code>
      </div>
      <div style={{ maxWidth: 240 }}>
        <Navigation
          name="bs5NavDemo"
          location={location}
          toggle="bs5NavToggle"
          menu={menu}
          classes="nav flex-column nav-pills border rounded p-2"
          _props={{ "data-testid": "nav-root" }}
        />
      </div>
    </>
  );
}

export default function NavigationStory() {
  return (
    <div data-testid="story-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <NavigationDemo />
      </MemoryRouter>
    </div>
  );
}
