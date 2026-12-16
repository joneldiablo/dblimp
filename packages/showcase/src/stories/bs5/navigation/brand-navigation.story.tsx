import { MemoryRouter, NavLink, useLocation } from "react-router-dom";

import BrandNavigation from "@dblimp/bs5/navigation/brand-navigation";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered, LOGO_SVG } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "brandName",
    label: "Marca",
    type: "string",
    default: "DBLimp",
    group: "Marca",
  },
  {
    name: "slogan",
    label: "Slogan",
    type: "string",
    default: "Showcase",
    group: "Marca",
  },
  {
    name: "logoWidth",
    label: "Ancho logo",
    type: "number",
    default: 36,
    group: "Marca",
  },
  {
    name: "logoHeight",
    label: "Alto logo",
    type: "number",
    default: 36,
    group: "Marca",
  },
  {
    name: "path",
    label: "Ruta enlace marca",
    type: "string",
    default: "/",
    group: "Navegación",
  },
  {
    name: "exact",
    label: "Exact",
    type: "boolean",
    default: true,
    group: "Navegación",
  },
  {
    name: "homeLabel",
    label: "Enlace inicio",
    type: "string",
    default: "Inicio",
    group: "Contenido",
  },
  {
    name: "docsLabel",
    label: "Enlace docs",
    type: "string",
    default: "Docs",
    group: "Contenido",
  },
];

function BrandNavigationDemo(props: Record<string, any>) {
  const {
    brandName = "DBLimp",
    slogan = "Showcase",
    logoWidth = 36,
    logoHeight = 36,
    path = "/",
    exact = true,
    homeLabel = "Inicio",
    docsLabel = "Docs",
  } = props;
  const location = useLocation();
  return (
    <>
      <div className="d-flex align-items-center justify-content-between border rounded p-2">
        <BrandNavigation
          name="bs5BrandNavDemo"
          location={location}
          logoSrc={LOGO_SVG}
          logoWidth={logoWidth}
          logoHeight={logoHeight}
          path={path}
          exact={exact}
          brandName={<span data-testid="brand-name">{brandName}</span>}
          slogan={slogan}
        >
          <div className="d-flex gap-3">
            <NavLink to="/" className="nav-link" data-testid="brand-link-home">
              {homeLabel}
            </NavLink>
            <NavLink to="/docs" className="nav-link" data-testid="brand-link-docs">
              {docsLabel}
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

export default function BrandNavigationStory(props: Record<string, any> = {}) {
  return (
    <div data-testid="story-brand-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <BrandNavigationDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
