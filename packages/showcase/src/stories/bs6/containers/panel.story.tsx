import { useRef } from "react";
import { MemoryRouter } from "react-router-dom";

import Action from "@dblimp/bs6/actions/action";
import PanelContainer from "@dblimp/bs6/containers/panel-container/panel-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const svgDataUri = (label: string, background: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect width="120" height="60" rx="12" fill="${background}"/><text x="60" y="37" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#ffffff">${label}</text></svg>`
  )}`;

const PANEL_LOGO = svgDataUri("DBLimp", "#0d6efd");
const PANEL_ICON = svgDataUri("D", "#0d6efd");

const DEFAULT_MENU = [
  {
    name: "home",
    label: "Home",
    icon: "home",
    to: "/home",
    exact: true,
  },
  {
    name: "components",
    label: "Components",
    icon: "images",
    to: "/components",
    badge: "4",
  },
  {
    name: "settings",
    label: "Settings",
    icon: "gear",
    to: "/settings",
  },
];

const PANEL_CSS = `
.PanelContainer {
  width: var(--dbl-panel-width, 220px);
  min-height: 320px;
  height: 320px;
  overflow-y: auto;
  background: var(--dbl-panel-bg, #0d6efd);
  color: var(--dbl-panel-color, #fff);
  border-radius: 0.5rem;
  padding: 0.5rem;
  transition: width 0.15s ease;
}
.PanelContainer.close {
  width: 64px;
}
.PanelContainer .panel-logo-link {
  display: flex;
  justify-content: center;
  padding: 0.25rem 0;
  color: inherit;
  text-decoration: none;
}
.PanelContainer .logo {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}
.PanelContainer .panel-menu-item {
  color: inherit;
  text-decoration: none;
  border-radius: 0.375rem;
}
.PanelContainer .panel-menu-item:hover,
.PanelContainer .panel-menu-item.active {
  background: rgba(255, 255, 255, 0.18);
}
.PanelContainer .panel-menu-label {
  margin-left: 0.5rem;
}
.PanelContainer .im-toggle-fixed {
  width: 100%;
  color: inherit;
  background: transparent;
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.5rem 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.PanelContainer .panel-menu-badge {
  margin-left: auto;
}
.panel-slide2open {
  width: 48px;
  height: 320px;
  background: linear-gradient(180deg, #e7f1ff, #ffffff);
  border: 1px dashed #0d6efd;
  border-radius: 0.5rem;
  cursor: pointer;
}
`;

const normalizeMenu = (value: unknown): Record<string, any>[] => {
  if (!Array.isArray(value)) return DEFAULT_MENU.map((item) => ({ ...item }));
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return {
        name: `item-${index + 1}`,
        label: String(item ?? `Item ${index + 1}`),
      };
    }
    const entry = item as Record<string, any>;
    const label = entry.label ?? entry.name ?? `Item ${index + 1}`;
    const result: Record<string, any> = {
      name: String(entry.name ?? `item-${index + 1}`),
      label: String(label),
    };
    if (entry.icon !== undefined) result.icon = String(entry.icon);
    if (entry.to !== undefined) result.to = String(entry.to);
    if (entry.badge !== undefined) result.badge = String(entry.badge);
    if (entry.exact !== undefined) result.exact = !!entry.exact;
    if (entry.classes !== undefined) result.classes = entry.classes;
    if (Array.isArray(entry.menu)) result.menu = normalizeMenu(entry.menu);
    return result;
  });
};

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menu (JSON)",
    type: "json",
    default: DEFAULT_MENU,
    group: "Contenido",
    description: "Array de items { name, label, icon, to, badge, exact, menu }.",
  },
  {
    name: "width",
    label: "Width",
    type: "number",
    default: 220,
    min: 48,
    max: 480,
    step: 4,
    group: "Dimensiones",
    description: "Ancho del panel en píxeles.",
  },
  {
    name: "breakpoint",
    label: "Breakpoint",
    type: "number",
    default: 0,
    min: 0,
    max: 1600,
    step: 10,
    group: "Dimensiones",
    description: "Breakpoint CSS (px) para el modo overlay móvil.",
  },
  {
    name: "type",
    label: "Type",
    type: "select",
    default: "push",
    options: [
      { label: "push", value: "push" },
      { label: "reveal", value: "reveal" },
    ],
    group: "Estilos",
    description: "Tipo de layout del panel.",
  },
  {
    name: "iconSize",
    label: "Icon size",
    type: "number",
    default: 22,
    min: 12,
    max: 64,
    step: 1,
    group: "Dimensiones",
    description: "Tamaño de iconos e icono colapsado.",
  },
  {
    name: "link",
    label: "Link",
    type: "string",
    default: "/home",
    group: "General",
    description: "Ruta del logo.",
  },
  {
    name: "logo",
    label: "Logo URL",
    type: "string",
    default: PANEL_LOGO,
    group: "Contenido",
    description: "URL o data URI del logo expandido.",
  },
  {
    name: "contentTopLabel",
    label: "Content top label",
    type: "string",
    default: "Workspace",
    group: "Contenido",
    description: "Texto del bloque contentTop.",
  },
];

export default function PanelStory(props: Record<string, any> = {}) {
  const {
    menu: menuProp = DEFAULT_MENU,
    width: widthProp = 220,
    breakpoint: breakpointProp = 0,
    type: typeProp = "push",
    iconSize: iconSizeProp = 22,
    link = "/home",
    logo = PANEL_LOGO,
    contentTopLabel = "Workspace",
  } = props;
  const rootRef = useRef<HTMLDivElement>(null);

  const toggleFixed = () => {
    rootRef.current
      ?.querySelector<HTMLButtonElement>(".PanelContainer .im-toggle-fixed")
      ?.click();
  };

  const menu = normalizeMenu(menuProp);
  const toFiniteNumber = (value: unknown, fallback: number): number => {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
    return fallback;
  };
  const width = toFiniteNumber(widthProp, 220);
  const breakpoint = toFiniteNumber(breakpointProp, 0);
  const type = typeProp === "reveal" ? "reveal" : "push";
  const iconSize = toFiniteNumber(iconSizeProp, 22);

  return (
    <div ref={rootRef}>
      <style>{PANEL_CSS}</style>
      <StoryFrame
        testId="story-panel"
        title="PanelContainer"
        description="Sidebar panel with icon/label menu, hover expansion, pin action and update events."
      >
        <ControlBar>
          <Action
            name="closePanelAction"
            close="panelDemo"
            classes="btn-sm btn-outline-danger"
            _props={{ "data-testid": "close-panel" }}
          >
            Close panel
          </Action>
          <Action
            name="openPanelAction"
            open="panelDemo"
            classes="btn-sm btn-outline-primary"
            _props={{ "data-testid": "open-panel" }}
          >
            Open panel
          </Action>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="toggle-panel-fixed"
            onClick={toggleFixed}
          >
            Toggle pinned
          </button>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <MemoryRouter initialEntries={["/home"]}>
            <PanelContainer
              name="panelDemo"
              logo={String(logo ?? PANEL_LOGO)}
              icon={PANEL_ICON}
              iconSize={iconSize}
              width={width}
              link={String(link ?? "/home")}
              breakpoint={breakpoint}
              type={type}
              contentTop={{
                label: {
                  tag: "div",
                  classes: "small text-uppercase opacity-75 px-2 pt-2",
                  content: String(contentTopLabel ?? ""),
                },
              }}
              menu={menu}
              _props={{ "data-testid": "panel-root" }}
            />
          </MemoryRouter>

          <div
            className="flex-grow-1 border rounded p-3 bg-light small"
            data-testid="panel-content"
          >
            Hover the panel to expand labels, click the pin control to keep it
            open, or use Close panel / Open panel to toggle its visibility.
          </div>
        </div>
      </StoryFrame>
    </div>
  );
}
