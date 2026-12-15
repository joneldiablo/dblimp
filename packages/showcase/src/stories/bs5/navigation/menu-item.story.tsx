import { MemoryRouter } from "react-router-dom";

import MenuItem from "@dblimp/bs5/navigation/menu-item/menu-item";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function MenuItemStory() {
  return (
    <div data-testid="story-menu-item" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <ul
          className="list-unstyled border rounded p-2 mb-0"
          style={{ maxWidth: 260 }}
          data-testid="menu-item-list"
        >
          <li data-testid="menu-item-home">
            <MenuItem
              name="bs5MenuItemHome"
              label="Inicio"
              icon="home"
              iconSize={24}
              to="/"
              exact
              badge="3"
            />
          </li>
          <li data-testid="menu-item-settings">
            <MenuItem
              name="bs5MenuItemSettings"
              label="Ajustes"
              icon="gear"
              iconSize={24}
              to="/settings"
            />
          </li>
          <li data-testid="menu-item-info">
            <MenuItem
              name="bs5MenuItemInfo"
              label="Información"
              icon="info"
              iconSize={24}
              to="/info"
            />
          </li>
        </ul>
      </MemoryRouter>
    </div>
  );
}
