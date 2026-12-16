import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { BrandNavigation } from "@dblimp/bs6";
import type { NavigationItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  DEMO_LOGO,
  useComponentValue,
  ValuePreview,
} from "./_helpers";

const MENU: NavigationItem[] = [
  {
    name: "home",
    label: "Home",
    path: "/",
    icon: "home",
    end: true,
    itemProps: { "data-testid": "brand-nav-home" },
  },
  {
    name: "docs",
    label: "Docs",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      { name: "guide", label: "Guide", path: "/docs/guide", icon: "circle" },
      { name: "reference", label: "Reference", path: "/docs/reference" },
    ],
  },
  { name: "support", label: "Support", path: "/support", icon: "support" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "brandName",
    label: "Nombre de marca",
    type: "string",
    default: "DBLimp",
    group: "Marca",
  },
  {
    name: "slogan",
    type: "string",
    default: "Schema-first UI",
    group: "Marca",
  },
  {
    name: "logoWidth",
    label: "Ancho del logo",
    type: "number",
    default: 40,
    min: 16,
    max: 96,
    step: 2,
    group: "Marca",
  },
  {
    name: "path",
    label: "Ruta de marca",
    type: "string",
    default: "/",
    group: "Marca",
    description: "Destino del enlace de la marca.",
  },
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro) con name, label, path/href, icon, disabled, menu anidado e itemProps.",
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
    default: "toggleBrand",
    group: "Eventos",
    description: "Canal de evento usado por el botón de alternar.",
  },
  {
    name: "linkClasses",
    label: "Clases del enlace",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

function BrandNavigationDemo(props: Record<string, any>) {
  const {
    brandName = "DBLimp",
    slogan = "Schema-first UI",
    logoWidth = 40,
    path = "/",
    menu = MENU,
    open = true,
    toggle = "toggleBrand",
    linkClasses = "",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  const toggleProp = toggle || undefined;
  const location = useLocation();
  const openState = useComponentValue<Record<string, unknown>>(
    "change",
    "brandDemo",
    { open }
  );
  const selected = useComponentValue<unknown>("select", "brandDemo", "");
  return (
    <div data-testid="story-brand-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mb-2"
        data-testid="brand-nav-toggle"
        onClick={() => {
          if (toggleProp) emitEvent(`${toggleProp}.brandDemo`, {});
        }}
      >
        Toggle brand navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 360 }}>
        <BrandNavigation
          name="brandDemo"
          logoSrc={DEMO_LOGO}
          logoWidth={logoWidth}
          brandName={brandName}
          slogan={slogan}
          path={path}
          menu={normalizedMenu}
          location={location}
          toggle={toggleProp}
          open={open}
          linkClasses={linkClasses}
        />
      </div>
      <ValuePreview
        testId="brand-navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="brand-navigation-selected" value={selected} />
    </div>
  );
}

export default function BrandNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <BrandNavigationDemo {...props} />
    </MemoryRouter>
  );
}
