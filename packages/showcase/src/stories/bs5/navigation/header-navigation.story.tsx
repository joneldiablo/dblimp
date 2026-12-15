import { MemoryRouter, useLocation } from "react-router-dom";

import { eventHandler } from "@dblimp/core";
import HeaderNavigation from "@dblimp/bs5/navigation/header-navigation";
import type { NavigationItem } from "@dblimp/bs5/navigation/navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "overview",
    label: "Resumen",
    icon: "home",
    path: "/",
  },
  {
    name: "reports",
    label: "Reportes",
    icon: "images",
    path: "/reports",
  },
  {
    name: "config",
    label: "Configuración",
    icon: "gear",
    path: "/config",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { name, label, icon, path, disabled, menu }.",
  },
  {
    name: "toggle",
    label: "Evento toggle",
    type: "string",
    default: "bs5HeaderNavToggle",
    group: "Comportamiento",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "nav flex-column nav-underline border rounded p-2",
    group: "Estilos",
  },
  {
    name: "linkClasses",
    label: "Clases link",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "activeClasses",
    label: "Clases activo",
    type: "string",
    default: "active",
    group: "Estilos",
  },
  {
    name: "inactiveClasses",
    label: "Clases inactivo",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "itemClasses",
    label: "Clases item",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "open",
    label: "Abierto",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Muestra u oculta las etiquetas del menú.",
  },
];

function mapMenu(items: any[]): NavigationItem[] {
  return items.map((item: any, index: number) => {
    const name = item?.name ? String(item.name) : `item-${index}`;
    const rawLabel = item?.label ?? name;
    return {
      ...item,
      name,
      label:
        typeof rawLabel === "string" && item?.name ? (
          <span data-testid={`header-nav-${name}`}>{rawLabel}</span>
        ) : (
          rawLabel
        ),
      menu: Array.isArray(item?.menu) ? mapMenu(item.menu) : item?.menu,
    };
  });
}

function HeaderNavigationDemo(props: Record<string, any>) {
  const {
    menu = DEFAULT_MENU,
    toggle = "bs5HeaderNavToggle",
    classes = "nav flex-column nav-underline border rounded p-2",
    linkClasses = "",
    activeClasses = "active",
    inactiveClasses = "",
    itemClasses = "",
    open = true,
  } = props;
  const location = useLocation();
  const rawMenu = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const mappedMenu = mapMenu(rawMenu);

  return (
    <>
      <div className="d-flex align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="header-nav-toggle"
          onClick={() => eventHandler.dispatch(toggle)}
        >
          Alternar etiquetas
        </button>
        <code className="small" data-testid="header-nav-location">
          {location.pathname}
        </code>
      </div>
      <HeaderNavigation
        name="bs5HeaderNavDemo"
        location={location}
        toggle={toggle}
        menu={mappedMenu}
        classes={classes}
        activeClasses={activeClasses}
        inactiveClasses={inactiveClasses}
        itemClasses={itemClasses}
        {...({ linkClasses, open } as any)}
        style={{ maxWidth: 240 }}
        _props={{ "data-testid": "header-nav-root" }}
      />
    </>
  );
}

export default function HeaderNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <div data-testid="story-header-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <HeaderNavigationDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
