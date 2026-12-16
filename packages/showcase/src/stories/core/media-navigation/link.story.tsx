import { MemoryRouter, useLocation } from "react-router-dom";

import { Link } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "to",
    label: "to",
    type: "string",
    default: "/detalle?tab=info#top",
    group: "Link principal",
  },
  {
    name: "linkText",
    label: "Texto principal",
    type: "string",
    default: "Ir a detalle",
    group: "Link principal",
  },
  {
    name: "classes",
    label: "Clases principales",
    type: "string",
    default: "btn btn-primary",
    group: "Link principal",
  },
  {
    name: "homeTo",
    label: "to (inicio)",
    type: "string",
    default: "/",
    group: "Link secundario",
  },
  {
    name: "homeText",
    label: "Texto inicio",
    type: "string",
    default: "Volver a inicio",
    group: "Link secundario",
  },
  {
    name: "homeClasses",
    label: "Clases inicio",
    type: "string",
    default: "btn btn-outline-secondary",
    group: "Link secundario",
  },
  {
    name: "initialPath",
    label: "Ruta inicial",
    type: "string",
    default: "/inicio",
    group: "Router",
  },
];

interface LinkProbeProps {
  to: string;
  linkText: string;
  classes: string;
  homeTo: string;
  homeText: string;
  homeClasses: string;
}

function LinkProbe({
  to,
  linkText,
  classes,
  homeTo,
  homeText,
  homeClasses,
}: LinkProbeProps) {
  const location = useLocation();
  return (
    <div className="small mt-2">
      <div className="mb-2">
        <span className="badge text-bg-light" data-testid="link-location">
          {location.pathname}
          {location.search}
          {location.hash}
        </span>
      </div>
      <div className="d-flex flex-wrap gap-2">
        <Link
          name="link-demo"
          to={to}
          classes={classes}
        >
          {linkText}
        </Link>
        <Link name="link-home" to={homeTo} replace classes={homeClasses}>
          {homeText}
        </Link>
      </div>
    </div>
  );
}

export default function LinkStory(props: Record<string, any> = {}) {
  const {
    to = "/detalle?tab=info#top",
    linkText = "Ir a detalle",
    classes = "btn btn-primary",
    homeTo = "/",
    homeText = "Volver a inicio",
    homeClasses = "btn btn-outline-secondary",
    initialPath = "/inicio",
  } = props;
  return (
    <StoryFrame
      testId="story-media-link"
      title="Link"
      description="Link envuelve react-router-dom Link; requiere un Router. Usa MemoryRouter para mantener la navegación dentro del preview."
    >
      <MemoryRouter key={initialPath} initialEntries={[initialPath]}>
        <LinkProbe
          to={to}
          linkText={linkText}
          classes={classes}
          homeTo={homeTo}
          homeText={homeText}
          homeClasses={homeClasses}
        />
      </MemoryRouter>
    </StoryFrame>
  );
}
