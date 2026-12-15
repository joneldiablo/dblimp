import { useEffect, useRef } from "react";
import { MemoryRouter } from "react-router-dom";

import SideNavigation from "@dblimp/bs5/navigation/side-navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    path: "/",
    icon: "home",
    exact: true,
    label: "Inicio",
  },
  {
    path: "/catalog",
    icon: "images",
    label: "Catálogo",
  },
  {
    path: "/settings",
    icon: "gear",
    label: "Ajustes",
  },
];

const PATH_TESTIDS: Record<string, string> = {
  "/": "side-link-home",
  "/catalog": "side-link-catalog",
  "/settings": "side-link-settings",
};

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { path, icon, label, exact }.",
  },
  {
    name: "className",
    label: "Clases",
    type: "string",
    default: "py-2",
    group: "Estilos",
  },
  {
    name: "iconSize",
    label: "Icon size",
    type: "number",
    default: 24,
    group: "Layout",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 240,
    group: "Layout",
  },
  {
    name: "stick",
    label: "Stick",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Fija el menú (mismo estado que el botón de flecha).",
  },
];

export default function SideNavigationStory(props: Record<string, any> = {}) {
  const {
    menu = DEFAULT_MENU,
    className = "py-2",
    iconSize = 24,
    width = 240,
    stick = false,
  } = props;
  const rawMenu = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const mappedMenu = rawMenu.map((item: any, index: number) => {
    const rawLabel = item?.label ?? item?.name ?? `Item ${index + 1}`;
    const labelText = String(rawLabel);
    const testId =
      item?.testId ||
      PATH_TESTIDS[String(item?.path ?? "")] ||
      (item?.name ? `side-link-${item.name}` : undefined);
    return {
      ...item,
      path: String(item?.path ?? "/"),
      label: testId ? <span data-testid={testId}>{labelText}</span> : labelText,
    };
  });

  const navRef = useRef<any>(null);
  useEffect(() => {
    const instance = navRef.current;
    if (!instance?.state || typeof instance.stick !== "function") return;
    if (!!instance.state.stick !== !!stick) instance.stick();
  }, [stick]);

  return (
    <div data-testid="story-side-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <div className="border rounded" style={{ width }}>
          <SideNavigation
            ref={navRef}
            className={className}
            iconSize={iconSize}
            menu={mappedMenu}
          />
        </div>
      </MemoryRouter>
      <p className="small text-muted mt-2 mb-0">
        El botón de flecha (.wrap-collapse-arrow) alterna el modo stick.
      </p>
    </div>
  );
}
