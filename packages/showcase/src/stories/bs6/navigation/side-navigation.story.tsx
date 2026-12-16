import { useRef } from "react";
import { MemoryRouter } from "react-router-dom";
import { SideNavigation } from "@dblimp/bs6";
import type { SideNavigationItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: SideNavigationItem[] = [
  { path: "/", label: "Dashboard", icon: "home", exact: true },
  { path: "/users", label: "Users", icon: "info" },
  { path: "/settings", label: "Settings", icon: "gear" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro) con path, label, icon y exact.",
  },
  {
    name: "name",
    type: "string",
    default: "sideDemo",
    group: "Eventos",
    description: "Nombre de instancia usado en los canales change/select.",
  },
  {
    name: "iconSize",
    label: "Tamaño de iconos",
    type: "range",
    default: 36,
    min: 16,
    max: 64,
    step: 2,
    group: "Layout",
    description: "Ancho/alto de iconos y botón de stick en píxeles.",
  },
  {
    name: "className",
    label: "Clases extra",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

function SideNavigationDemo({ name, ...props }: Record<string, any>) {
  const sideRef = useRef<SideNavigation>(null);
  const stick = useComponentValue<Record<string, unknown>>(
    "change",
    name,
    { stick: false }
  );
  const selected = useComponentValue<unknown>("select", name, "");
  const {
    menu = MENU,
    iconSize = 36,
    className = "",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  return (
    <div data-testid="story-side-navigation" className="p-2">
      <div
        className="border rounded p-2 mb-2"
        style={{ maxWidth: 280 }}
      >
        <SideNavigation
          key={`${name}|${className}`}
          ref={sideRef}
          name={name}
          className={className}
          menu={normalizedMenu}
          iconSize={iconSize}
        />
      </div>
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm"
        data-testid="side-nav-toggle"
        onClick={() => sideRef.current?.stick()}
      >
        Toggle stick
      </button>
      <ValuePreview
        testId="side-navigation-stick"
        label="Estado stick"
        value={stick}
      />
      <ValuePreview testId="side-navigation-selected" value={selected} />
    </div>
  );
}

export default function SideNavigationStory(
  props: Record<string, any> = {}
) {
  const { name = "sideDemo", ...rest } = props;
  return (
    <MemoryRouter initialEntries={["/"]}>
      <SideNavigationDemo name={name} {...rest} />
    </MemoryRouter>
  );
}
