import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { HeaderNavigation } from "@dblimp/bs6";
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
    itemProps: { "data-testid": "header-nav-home" },
  },
  {
    name: "guides",
    label: "Guides",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      { name: "start", label: "Getting started", path: "/start", icon: "circle" },
      { name: "advanced", label: "Advanced", path: "/advanced", icon: "circle" },
    ],
  },
  { name: "api", label: "API", path: "/api", icon: "info" },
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
  },
  {
    name: "toggle",
    type: "string",
    default: "toggleHeader",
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

function HeaderNavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    open = true,
    toggle = "toggleHeader",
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
    "headerDemo",
    { open }
  );
  const selected = useComponentValue<unknown>("select", "headerDemo", "");
  return (
    <div data-testid="story-header-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mb-2"
        data-testid="header-nav-toggle"
        onClick={() => {
          if (toggleProp) emitEvent(`${toggleProp}.headerDemo`, {});
        }}
      >
        Toggle header navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 320 }}>
        <HeaderNavigation
          name="headerDemo"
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
        testId="header-navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="header-navigation-selected" value={selected} />
    </div>
  );
}

export default function HeaderNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <HeaderNavigationDemo {...props} />
    </MemoryRouter>
  );
}
