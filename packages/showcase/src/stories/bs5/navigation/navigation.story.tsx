import { MemoryRouter, useLocation } from "react-router-dom";

import { eventHandler } from "@dblimp/core";
import Navigation from "@dblimp/bs5/navigation/navigation";
import type { NavigationItem } from "@dblimp/bs5/navigation/navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "home",
    label: "Inicio",
    icon: "home",
    path: "/",
  },
  {
    name: "catalog",
    label: "Catálogo",
    icon: "images",
    menu: [
      {
        name: "products",
        label: "Productos",
        icon: "check",
        path: "/products",
      },
      {
        name: "orders",
        label: "Pedidos",
        icon: "send",
        path: "/orders",
      },
    ],
  },
  {
    name: "about",
    label: "Acerca",
    icon: "info",
    path: "/about",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description:
      "Array de { name, label, icon, path, to, href, disabled, menu }.",
  },
  {
    name: "toggle",
    label: "Evento toggle",
    type: "string",
    default: "bs5NavToggle",
    group: "Comportamiento",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "nav flex-column nav-pills border rounded p-2",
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
          <span data-testid={`nav-label-${name}`}>{rawLabel}</span>
        ) : (
          rawLabel
        ),
      menu: Array.isArray(item?.menu) ? mapMenu(item.menu) : item?.menu,
    };
  });
}

function NavigationDemo(props: Record<string, any>) {
  const {
    menu = DEFAULT_MENU,
    toggle = "bs5NavToggle",
    classes = "nav flex-column nav-pills border rounded p-2",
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
          data-testid="nav-toggle"
          onClick={() => eventHandler.dispatch(toggle)}
        >
          Alternar etiquetas
        </button>
        <code className="small" data-testid="nav-location">
          {location.pathname}
        </code>
      </div>
      <div style={{ maxWidth: 240 }}>
        <Navigation
          name="bs5NavDemo"
          location={location}
          toggle={toggle}
          menu={mappedMenu}
          classes={classes}
          activeClasses={activeClasses}
          inactiveClasses={inactiveClasses}
          itemClasses={itemClasses}
          {...({ linkClasses, open } as any)}
          _props={{ "data-testid": "nav-root" }}
        />
      </div>
    </>
  );
}

export default function NavigationStory(props: Record<string, any> = {}) {
  return (
    <div data-testid="story-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <NavigationDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
