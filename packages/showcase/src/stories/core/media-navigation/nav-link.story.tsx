import { MemoryRouter, useLocation } from "react-router-dom";

import { NavLink } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

function NavProbe() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isSettings = location.pathname === "/settings";
  return (
    <div>
      <nav className="nav nav-pills mb-2 gap-1">
        <NavLink name="nav-home" to="/" end classes="nav-link">
          Inicio
        </NavLink>
        <NavLink name="nav-settings" to="/settings" classes="nav-link">
          Ajustes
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

export default function NavLinkStory() {
  return (
    <StoryFrame
      testId="story-media-nav-link"
      title="NavLink"
      description="NavLink envuelve react-router-dom NavLink dentro de un MemoryRouter y conserva la navegación activa."
    >
      <MemoryRouter initialEntries={["/"]}>
        <NavProbe />
      </MemoryRouter>
    </StoryFrame>
  );
}
