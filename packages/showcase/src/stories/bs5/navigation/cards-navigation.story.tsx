import { MemoryRouter, useLocation } from "react-router-dom";

import CardsNavigation from "@dblimp/bs5/navigation/cards-navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "dashboard",
    label: "Dashboard",
    description: "Métricas y resumen general",
    path: "/dashboard",
    icon: "home",
  },
  {
    name: "catalog",
    label: "Catálogo",
    description: "Gestión de productos",
    path: "/catalog",
    icon: "images",
  },
  {
    name: "settings",
    label: "Ajustes",
    description: "Configuración del sistema",
    path: "/settings",
    icon: "gear",
  },
  {
    name: "reports",
    label: "Reportes",
    description: "Exportaciones y métricas",
    path: "/reports",
    icon: "send",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { name, label, description, path, icon }.",
  },
  {
    name: "name",
    label: "Nombre",
    type: "string",
    default: "bs5CardsNavDemo",
    group: "General",
  },
  {
    name: "wrapperClasses",
    label: "Clases wrapper",
    type: "string",
    default: "border rounded overflow-hidden",
    group: "Estilos",
  },
];

function CardsDemo(props: Record<string, any>) {
  const {
    menu = DEFAULT_MENU,
    name = "bs5CardsNavDemo",
    wrapperClasses = "border rounded overflow-hidden",
  } = props;
  const location = useLocation();
  const rawMenu = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const mappedMenu = rawMenu.map((item: any, index: number) => {
    const itemName = item?.name ? String(item.name) : `item-${index}`;
    const labelText = String(item?.label ?? "");
    const testId = item?.name ? `cards-item-${itemName}` : undefined;
    return {
      ...item,
      label: testId ? <span data-testid={testId}>{labelText}</span> : labelText,
    };
  });

  return (
    <>
      <div className={wrapperClasses} data-testid="cards-navigation-shell">
        <CardsNavigation
          name={name}
          location={location}
          menu={mappedMenu}
        />
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="cards-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function CardsNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <div data-testid="story-cards-navigation" className="p-3">
      <MemoryRouter initialEntries={["/dashboard"]}>
        <CardsDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
