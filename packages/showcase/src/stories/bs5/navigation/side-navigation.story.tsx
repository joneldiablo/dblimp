import { MemoryRouter } from "react-router-dom";

import SideNavigation from "@dblimp/bs5/navigation/side-navigation";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = [
  {
    path: "/",
    icon: "home",
    exact: true,
    label: <span data-testid="side-link-home">Inicio</span>,
  },
  {
    path: "/catalog",
    icon: "images",
    label: <span data-testid="side-link-catalog">Catálogo</span>,
  },
  {
    path: "/settings",
    icon: "gear",
    label: <span data-testid="side-link-settings">Ajustes</span>,
  },
];

export default function SideNavigationStory() {
  return (
    <div data-testid="story-side-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <div className="border rounded" style={{ width: 240 }}>
          <SideNavigation
            className="py-2"
            iconSize={24}
            menu={menu}
          />
        </div>
      </MemoryRouter>
      <p className="small text-muted mt-2 mb-0">
        El botón de flecha (.wrap-collapse-arrow) alterna el modo stick.
      </p>
    </div>
  );
}
