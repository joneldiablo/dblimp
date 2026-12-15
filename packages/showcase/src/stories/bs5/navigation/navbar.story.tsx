import { MemoryRouter } from "react-router-dom";

import Navbar from "@dblimp/bs5/navigation/navbar";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = {
  home: { path: "/", label: "Inicio", icon: "home", exact: true },
  docs: { path: "/docs", label: "Documentación", icon: "info" },
  settings: { path: "/settings", label: "Ajustes", icon: "gear" },
};

export default function NavbarStory() {
  return (
    <div data-testid="story-navbar" className="p-3">
      <div data-testid="navbar-shell" className="border rounded overflow-hidden">
        <MemoryRouter initialEntries={["/"]}>
          <Navbar
            logo="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' rx='6' fill='%230d6efd'/%3E%3Ctext x='16' y='22' font-size='16' text-anchor='middle' fill='white'%3ED%3C/text%3E%3C/svg%3E"
            logoHeight={32}
            site="DBLimp"
            background="dark"
            textOverColor="light"
            expand="lg"
            menuPosition="right"
            shadow
            menu={menu}
          />
        </MemoryRouter>
      </div>
      <p className="small text-muted mb-0 mt-2">
        Navbar renderiza logo, toggler y menú con NavLink.
      </p>
    </div>
  );
}
