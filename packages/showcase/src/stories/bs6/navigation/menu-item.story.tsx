import { MemoryRouter } from "react-router-dom";
import { MenuItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Profile",
    group: "Item principal",
    description: "Label del primer MenuItem (ruta /profile).",
  },
  {
    name: "icon",
    type: "string",
    default: "user",
    group: "Item principal",
    description: "Icono IcoMoon del primer MenuItem.",
  },
  {
    name: "badge",
    type: "string",
    default: "3",
    group: "Item principal",
    description: "Badge del primer MenuItem; vacío para ocultarlo.",
  },
  {
    name: "to",
    label: "Ruta (to)",
    type: "string",
    default: "/profile",
    group: "Item principal",
    description: "Destino react-router del primer MenuItem.",
  },
  {
    name: "href",
    type: "string",
    default: "/help",
    group: "Item externo",
    description: "Enlace externo del segundo MenuItem.",
  },
  {
    name: "activeLabel",
    label: "Mostrar label",
    type: "boolean",
    default: true,
    group: "General",
    description: "Aplica al primer y segundo item; el tercero permanece icon-only.",
  },
];

function MenuItemDemo(props: Record<string, any>) {
  const {
    label = "Profile",
    icon = "user",
    badge = "3",
    to = "/profile",
    href = "/help",
    activeLabel = true,
  } = props;
  const selected = useComponentValue<unknown>("select", "profileItem", "");
  const helpSelected = useComponentValue<unknown>("select", "helpItem", "");
  return (
    <div data-testid="story-menu-item" className="p-2">
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-profile"
      >
        <MenuItem
          name="profileItem"
          label={label}
          icon={icon}
          activeLabel={activeLabel}
          to={to}
          badge={badge === "" ? undefined : badge}
        />
      </div>
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-external"
      >
        <MenuItem
          name="helpItem"
          label="Help"
          icon="info"
          activeLabel={activeLabel}
          href={href}
          badge="new"
        />
      </div>
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-icon-only"
      >
        <MenuItem
          name="iconOnlyItem"
          label="Settings"
          icon="gear"
          iconSize={36}
          activeLabel={false}
          badge={1}
          to="/settings"
        />
      </div>
      <ValuePreview testId="menu-item-selected" value={selected} />
      <ValuePreview
        testId="menu-item-help-selected"
        label="Último select (href)"
        value={helpSelected}
      />
    </div>
  );
}

export default function MenuItemStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/profile"]}>
      <MenuItemDemo {...props} />
    </MemoryRouter>
  );
}
