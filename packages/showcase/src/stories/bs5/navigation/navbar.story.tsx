import { MemoryRouter } from "react-router-dom";

import Navbar from "@dblimp/bs5/navigation/navbar";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = {
  home: { path: "/", label: "Inicio", icon: "home", exact: true },
  docs: { path: "/docs", label: "Documentación", icon: "info" },
  settings: { path: "/settings", label: "Ajustes", icon: "gear" },
};

export const attributes: StoryAttribute[] = [
  {
    name: "site",
    label: "Sitio",
    type: "string",
    default: "DBLimp",
    group: "Marca",
  },
  {
    name: "background",
    label: "Fondo",
    type: "select",
    default: "dark",
    options: [
      { label: "Dark", value: "dark" },
      { label: "Light", value: "light" },
      { label: "Primary", value: "primary" },
      { label: "Secondary", value: "secondary" },
      { label: "None", value: "" },
    ],
    group: "Apariencia",
  },
  {
    name: "textOverColor",
    label: "Color de texto",
    type: "select",
    default: "light",
    options: [
      { label: "Light", value: "light" },
      { label: "Dark", value: "dark" },
    ],
    group: "Apariencia",
  },
  {
    name: "expand",
    label: "Expand breakpoint",
    type: "select",
    default: "lg",
    options: [
      { label: "SM", value: "sm" },
      { label: "MD", value: "md" },
      { label: "LG", value: "lg" },
      { label: "XL", value: "xl" },
      { label: "XXL", value: "xxl" },
    ],
    group: "Layout",
  },
  {
    name: "menuPosition",
    label: "Posición menú",
    type: "select",
    default: "right",
    options: [
      { label: "Left", value: "left" },
      { label: "Right", value: "right" },
    ],
    group: "Layout",
  },
  {
    name: "shadow",
    label: "Sombra",
    type: "boolean",
    default: true,
    group: "Apariencia",
  },
  {
    name: "centeredLogo",
    label: "Logo centrado",
    type: "boolean",
    default: false,
    group: "Layout",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Objeto { clave: { path, label, icon, exact } }.",
  },
];

export default function NavbarStory(props: Record<string, any> = {}) {
  const {
    site = "DBLimp",
    background = "dark",
    textOverColor = "light",
    expand = "lg",
    menuPosition = "right",
    shadow = true,
    centeredLogo = false,
    menu = DEFAULT_MENU,
  } = props;
  const menuObj =
    menu && typeof menu === "object" && !Array.isArray(menu)
      ? menu
      : DEFAULT_MENU;

  return (
    <div data-testid="story-navbar" className="p-3">
      <div data-testid="navbar-shell" className="border rounded overflow-hidden">
        <MemoryRouter initialEntries={["/"]}>
          <Navbar
            logo="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' rx='6' fill='%230d6efd'/%3E%3Ctext x='16' y='22' font-size='16' text-anchor='middle' fill='white'%3ED%3C/text%3E%3C/svg%3E"
            logoHeight={32}
            site={site}
            background={background || false}
            textOverColor={textOverColor}
            expand={expand}
            menuPosition={menuPosition}
            shadow={shadow}
            centeredLogo={centeredLogo}
            menu={menuObj}
          />
        </MemoryRouter>
      </div>
      <p className="small text-muted mb-0 mt-2">
        Navbar renderiza logo, toggler y menú con NavLink.
      </p>
    </div>
  );
}
