import { MemoryRouter } from "react-router-dom";
import { Navbar } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  DEMO_LOGO,
  useComponentValue,
  ValuePreview,
} from "./_helpers";

const MENU = {
  home: { path: "/", label: "Home", icon: "home", exact: true },
  about: { path: "/about", label: "About", icon: "info" },
  docs: { path: "/docs", label: "Docs", icon: "info" },
};

export const attributes: StoryAttribute[] = [
  {
    name: "site",
    type: "string",
    default: "DBLimp",
    group: "Marca",
    description: "Texto de marca mostrado junto al logo.",
  },
  {
    name: "background",
    type: "select",
    default: "dark",
    options: [
      { label: "Dark", value: "dark" },
      { label: "Primary", value: "primary" },
      { label: "Secondary", value: "secondary" },
      { label: "Success", value: "success" },
      { label: "Danger", value: "danger" },
      { label: "Light", value: "light" },
      { label: "White", value: "white" },
      { label: "Sin fondo", value: "" },
    ],
    group: "Estilos",
    description: "Sufijo de clase bg-<valor>; vacío para sin fondo.",
  },
  {
    name: "textOverColor",
    label: "Color de texto",
    type: "select",
    default: "light",
    options: [
      { label: "Light", value: "light" },
      { label: "Dark", value: "dark" },
      { label: "Sin clase", value: "" },
    ],
    group: "Estilos",
  },
  {
    name: "expand",
    type: "select",
    default: "md",
    options: [
      { label: "Sin expandir", value: "" },
      { label: "sm", value: "sm" },
      { label: "md", value: "md" },
      { label: "lg", value: "lg" },
      { label: "xl", value: "xl" },
      { label: "xxl", value: "xxl" },
    ],
    group: "Responsive",
    description: "Breakpoint de expansión del navbar.",
  },
  {
    name: "shadow",
    type: "select",
    default: "sm",
    options: [
      { label: "Sin sombra", value: "" },
      { label: "sm", value: "sm" },
      { label: "md", value: "md" },
      { label: "lg", value: "lg" },
    ],
    group: "Estilos",
  },
  {
    name: "centeredLogo",
    label: "Logo centrado",
    type: "boolean",
    default: false,
    group: "Layout",
  },
  {
    name: "menuPosition",
    label: "Posición del menú",
    type: "select",
    default: "right",
    options: [
      { label: "Derecha", value: "right" },
      { label: "Izquierda", value: "left" },
    ],
    group: "Layout",
  },
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (registro o array) con path, label, icon y exact.",
  },
];

function NavbarDemo(props: Record<string, any>) {
  const {
    site = "DBLimp",
    background = "dark",
    textOverColor = "light",
    expand = "md",
    shadow = "sm",
    centeredLogo = false,
    menuPosition = "right",
    menu = MENU,
  } = props;
  const normalizedMenu =
    menu && typeof menu === "object" ? menu : MENU;
  const state = useComponentValue<Record<string, unknown>>(
    "change",
    "navbarDemo",
    { open: false }
  );
  const selected = useComponentValue<unknown>("select", "navbarDemo", "");
  return (
    <div data-testid="story-navbar" className="p-2">
      <Navbar
        name="navbarDemo"
        logo={DEMO_LOGO}
        site={<span>{site}</span>}
        background={background || false}
        textOverColor={textOverColor}
        expand={expand}
        shadow={shadow}
        centeredLogo={centeredLogo}
        menuPosition={menuPosition}
        menu={normalizedMenu}
      />
      <ValuePreview
        testId="navbar-state"
        label="Estado collapse"
        value={state}
      />
      <ValuePreview testId="navbar-selected" value={selected} />
    </div>
  );
}

export default function NavbarStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <NavbarDemo {...props} />
    </MemoryRouter>
  );
}
