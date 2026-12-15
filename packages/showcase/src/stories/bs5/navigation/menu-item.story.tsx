import { MemoryRouter } from "react-router-dom";

import MenuItem from "@dblimp/bs5/navigation/menu-item/menu-item";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Inicio",
    group: "Item principal",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "home",
    group: "Item principal",
  },
  {
    name: "iconSize",
    label: "Icon size",
    type: "number",
    default: 24,
    group: "Item principal",
  },
  {
    name: "to",
    label: "Ruta (to)",
    type: "string",
    default: "/",
    group: "Navegación",
  },
  {
    name: "href",
    label: "Enlace (href)",
    type: "string",
    default: "",
    group: "Navegación",
    description: "Enlace externo opcional; se abre en nueva pestaña.",
  },
  {
    name: "badge",
    label: "Badge",
    type: "string",
    default: "3",
    group: "Item principal",
  },
  {
    name: "exact",
    label: "Exact",
    type: "boolean",
    default: true,
    group: "Navegación",
  },
  {
    name: "activeLabel",
    label: "Mostrar etiqueta",
    type: "boolean",
    default: true,
    group: "Estado",
  },
];

export default function MenuItemStory(props: Record<string, any> = {}) {
  const {
    label = "Inicio",
    icon = "home",
    iconSize = 24,
    to = "/",
    href = "",
    badge = "3",
    exact = true,
    activeLabel = true,
  } = props;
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
              key={`home-${JSON.stringify({
                label,
                icon,
                iconSize,
                to,
                href,
                badge,
                exact,
                activeLabel,
              })}`}
              name="bs5MenuItemHome"
              label={label}
              icon={icon || undefined}
              iconSize={iconSize}
              to={to || undefined}
              href={href || undefined}
              exact={exact}
              activeLabel={activeLabel}
              badge={badge || undefined}
            />
          </li>
          <li data-testid="menu-item-settings">
            <MenuItem
              key={`settings-${iconSize}`}
              name="bs5MenuItemSettings"
              label="Ajustes"
              icon="gear"
              iconSize={iconSize}
              to="/settings"
            />
          </li>
          <li data-testid="menu-item-info">
            <MenuItem
              key={`info-${iconSize}`}
              name="bs5MenuItemInfo"
              label="Información"
              icon="info"
              iconSize={iconSize}
              to="/info"
            />
          </li>
        </ul>
      </MemoryRouter>
    </div>
  );
}
