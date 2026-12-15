import { useEffect, useRef } from "react";
import { MemoryRouter } from "react-router-dom";

import { eventHandler } from "@dblimp/core";
import PanelContainer from "@dblimp/bs5/containers/panel-container/panel-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered, LOGO_SVG } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  { name: "home", label: "Inicio", icon: "home", to: "/" },
  {
    name: "catalog",
    label: "Catálogo",
    icon: "images",
    to: "/catalog",
    badge: "3",
  },
  { name: "settings", label: "Ajustes", icon: "gear", to: "/settings" },
  {
    name: "reports",
    label: "Reportes",
    icon: "send",
    menu: [
      { name: "daily", label: "Diario", icon: "check", to: "/reports/daily" },
      {
        name: "monthly",
        label: "Mensual",
        icon: "info",
        to: "/reports/monthly",
      },
    ],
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
      "Array de items { name, label, icon, to, badge, menu } recursivo.",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 220,
    group: "Layout",
  },
  {
    name: "iconSize",
    label: "Icon size",
    type: "number",
    default: 24,
    group: "Layout",
  },
  {
    name: "breakpoint",
    label: "Breakpoint",
    type: "number",
    default: 200,
    group: "Layout",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "push",
    options: [
      { label: "Push", value: "push" },
      { label: "Reveal", value: "reveal" },
    ],
    group: "Layout",
  },
  {
    name: "link",
    label: "Enlace logo",
    type: "string",
    default: "/",
    group: "Navegación",
  },
  {
    name: "open",
    label: "Abierto",
    type: "boolean",
    default: true,
    group: "Estado",
  },
];

export default function PanelStory(props: Record<string, any> = {}) {
  const {
    menu = DEFAULT_MENU,
    width = 220,
    iconSize = 24,
    breakpoint = 200,
    type = "push",
    link = "/",
    open = true,
  } = props;
  const mounted = useRef(false);
  const rawPanelMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : DEFAULT_MENU;
  const menuKey = JSON.stringify(rawPanelMenu);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      if (open === true) return;
    }
    eventHandler.dispatch("update.bs5PanelDemo", { open });
  }, [open, type, link, menuKey]);

  const panelMenu = JSON.parse(JSON.stringify(rawPanelMenu));

  return (
    <div
      data-testid="story-panel"
      className="p-3 border rounded"
      style={{ minHeight: 320, background: "#f8f9fa" }}
    >
      <p className="small text-muted mb-2">
        Pasa el cursor sobre el panel para expandir sus etiquetas y usar el
        botón inferior para fijarlo.
      </p>
      <MemoryRouter initialEntries={["/"]}>
        <PanelContainer
          key={`${type}-${link}-${menuKey}`}
          name="bs5PanelDemo"
          icon={LOGO_SVG}
          logo={LOGO_SVG}
          link={link}
          width={width}
          iconSize={iconSize}
          breakpoint={breakpoint}
          type={type}
          menu={panelMenu}
          _props={{ "data-testid": "panel-root" }}
        />
      </MemoryRouter>
    </div>
  );
}
