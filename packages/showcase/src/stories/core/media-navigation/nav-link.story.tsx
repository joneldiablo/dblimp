import { MemoryRouter, useLocation } from "react-router-dom";

import { NavLink } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "homeTo",
    label: "to (inicio)",
    type: "string",
    default: "/",
    group: "Rutas",
  },
  {
    name: "settingsTo",
    label: "to (ajustes)",
    type: "string",
    default: "/settings",
    group: "Rutas",
  },
  {
    name: "homeLabel",
    label: "Label inicio",
    type: "string",
    default: "Inicio",
    group: "Contenido",
  },
  {
    name: "settingsLabel",
    label: "Label ajustes",
    type: "string",
    default: "Ajustes",
    group: "Contenido",
  },
  {
    name: "classes",
    label: "Clases nav-link",
    type: "string",
    default: "nav-link",
    group: "Estilos",
  },
  {
    name: "end",
    label: "end (inicio)",
    type: "boolean",
    default: true,
    group: "Rutas",
  },
  {
    name: "initialPath",
    label: "Ruta inicial",
    type: "string",
    default: "/",
    group: "Router",
  },
];

interface NavProbeProps {
  homeTo: string;
  settingsTo: string;
  homeLabel: string;
  settingsLabel: string;
  classes: string;
  end: boolean;
}

function NavProbe({
  homeTo,
  settingsTo,
  homeLabel,
  settingsLabel,
  classes,
  end,
}: NavProbeProps) {
  const location = useLocation();
  const isHome = location.pathname === homeTo;
  const isSettings = location.pathname === settingsTo;
  return (
    <div>
      <nav className="nav nav-pills mb-2 gap-1">
        <NavLink name="nav-home" to={homeTo} end={end} classes={classes}>
          {homeLabel}
        </NavLink>
        <NavLink name="nav-settings" to={settingsTo} classes={classes}>
          {settingsLabel}
        </NavLink>
      </nav>
      <div className="small d-flex flex-wrap gap-2">
        <span className="badge text-bg-light" data-testid="nav-link-location">
          {location.pathname}
        </span>
        <span
          className={`badge ${isHome ? "text-bg-success" : "text-bg-secondary"}`}
          data-testid="nav-link-active-home"
        >
          home: {String(isHome)}
        </span>
        <span
          className={`badge ${isSettings ? "text-bg-success" : "text-bg-secondary"}`}
          data-testid="nav-link-active-settings"
        >
          settings: {String(isSettings)}
        </span>
      </div>
      <div className="mt-2 p-2 border rounded small" data-testid="nav-link-route">
        {isHome
          ? "Vista: Home"
          : isSettings
            ? "Vista: Ajustes"
            : `Vista: ${location.pathname}`}
      </div>
    </div>
  );
}

export default function NavLinkStory(props: Record<string, any> = {}) {
  const {
    homeTo = "/",
    settingsTo = "/settings",
    homeLabel = "Inicio",
    settingsLabel = "Ajustes",
    classes = "nav-link",
    end = true,
    initialPath = "/",
  } = props;
  return (
    <StoryFrame
      testId="story-media-nav-link"
      title="NavLink"
      description="NavLink envuelve react-router-dom NavLink dentro de un MemoryRouter y conserva la navegación activa."
    >
      <MemoryRouter key={initialPath} initialEntries={[initialPath]}>
        <NavProbe
          homeTo={homeTo}
          settingsTo={settingsTo}
          homeLabel={homeLabel}
          settingsLabel={settingsLabel}
          classes={classes}
          end={end}
        />
      </MemoryRouter>
    </StoryFrame>
  );
}
