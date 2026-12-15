import { MemoryRouter, NavLink, useLocation } from "react-router-dom";

import BrandNavigation from "@dblimp/bs5/navigation/brand-navigation";

import { ensureBs5Registered, LOGO_SVG } from "../registry";

ensureBs5Registered();

function BrandNavigationDemo() {
  const location = useLocation();
  return (
    <>
      <div className="d-flex align-items-center justify-content-between border rounded p-2">
        <BrandNavigation
          name="bs5BrandNavDemo"
          location={location}
          logoSrc={LOGO_SVG}
          logoWidth={36}
          logoHeight={36}
          path="/"
          brandName={<span data-testid="brand-name">DBLimp</span>}
          slogan="Showcase"
        >
          <div className="d-flex gap-3">
            <NavLink to="/" className="nav-link" data-testid="brand-link-home">
              Inicio
            </NavLink>
            <NavLink to="/docs" className="nav-link" data-testid="brand-link-docs">
              Docs
            </NavLink>
          </div>
        </BrandNavigation>
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="brand-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function BrandNavigationStory() {
  return (
    <div data-testid="story-brand-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <BrandNavigationDemo />
      </MemoryRouter>
    </div>
  );
}
