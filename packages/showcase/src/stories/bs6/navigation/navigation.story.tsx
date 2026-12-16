import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { Navigation } from "@dblimp/bs6";
import type { NavigationItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: NavigationItem[] = [
  {
    name: "home",
    label: "Home",
    path: "/",
    icon: "home",
    end: true,
    itemProps: { "data-testid": "nav-item-home" },
  },
  {
    name: "parent",
    label: "Components",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      {
        name: "buttons",
        label: "Buttons",
        path: "/buttons",
        icon: "circle",
        itemProps: { "data-testid": "nav-item-buttons" },
      },
      {
        name: "nested",
        label: "Nested group",
        icon: "gears",
        itemProps: { "data-testid": "open-nested-submenu" },
        menu: [
          {
            name: "forms",
            label: "Forms",
            path: "/forms",
            icon: "circle",
          },
        ],
      },
    ],
  },
  {
    name: "disabled",
    label: "Disabled item",
    path: "/disabled",
    icon: "blocked",
    disabled: true,
  },
  {
    name: "docs",
    label: "Docs link",
    href: "#docs",
    icon: "info",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro). Cada item acepta name, label, path/href, icon, disabled, menu anidado e itemProps.",
  },
  {
    name: "open",
    label: "Abierto",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Modo expandido (submenús en collapse) o colapsado (floating).",
  },
  {
    name: "toggle",
    type: "string",
    default: "toggleNav",
    group: "Eventos",
    description: "Canal de evento usado por el botón de alternar.",
  },
  {
    name: "activeClasses",
    label: "Clases activas",
    type: "string",
    default: "active",
    group: "Estilos",
  },
  {
    name: "inactiveClasses",
    label: "Clases inactivas",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "linkClasses",
    label: "Clases del enlace",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "itemClasses",
    label: "Clases del item",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "iconClasses",
    label: "Clases del icono",
    type: "string",
    default: "me-2",
    group: "Estilos",
  },
];

function NavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    open = true,
    toggle = "toggleNav",
    activeClasses = "active",
    inactiveClasses = "",
    linkClasses = "",
    itemClasses = "",
    iconClasses = "me-2",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  const toggleProp = toggle || undefined;
  const location = useLocation();
  const openState = useComponentValue<Record<string, unknown>>(
    "change",
    "navDemo",
    { open }
  );
  const selected = useComponentValue<unknown>("select", "navDemo", "");
  return (
    <div data-testid="story-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mb-2"
        data-testid="nav-toggle"
        onClick={() => {
          if (toggleProp) emitEvent(`${toggleProp}.navDemo`, {});
        }}
      >
        Toggle navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 320 }}>
        <Navigation
          name="navDemo"
          menu={normalizedMenu}
          location={location}
          toggle={toggleProp}
          open={open}
          activeClasses={activeClasses}
          inactiveClasses={inactiveClasses}
          linkClasses={linkClasses}
          itemClasses={itemClasses}
          iconClasses={iconClasses}
        />
      </div>
      <ValuePreview
        testId="navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="navigation-selected" value={selected} />
    </div>
  );
}

export default function NavigationStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <NavigationDemo {...props} />
    </MemoryRouter>
  );
}
