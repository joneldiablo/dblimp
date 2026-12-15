import { useEffect, useState } from "react";

import Container from "@dblimp/bs6/containers/container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

interface ResizeInfo {
  width: number;
  breakpoint?: string;
}

const DEFAULT_RESPONSIVE = {
  xs: { padding: "0.5rem", backgroundColor: "#e7f1ff" },
  md: { padding: "1rem", backgroundColor: "#d1e7dd" },
  lg: { padding: "1.5rem", backgroundColor: "#fff3cd" },
};

export const attributes: StoryAttribute[] = [
  {
    name: "fluid",
    label: "Fluid",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Usa container-fluid en lugar de container.",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Omite las clases de ancho de Bootstrap.",
  },
  {
    name: "xsClasses",
    label: "Clases",
    type: "string",
    default: "border rounded p-2",
    group: "Estilos",
    description: "Clases extra aplicadas al contenedor.",
  },
  {
    name: "responsive",
    label: "Responsive (JSON)",
    type: "json",
    default: DEFAULT_RESPONSIVE,
    group: "Estilos",
    description: "Mapa breakpoint → estilos CSS compilado a reglas @container.",
  },
];

export default function ContainerStory(props: Record<string, any> = {}) {
  const {
    fluid: fluidProp = false,
    fullWidth: fullWidthProp = false,
    xsClasses = "border rounded p-2",
    responsive = DEFAULT_RESPONSIVE,
  } = props;
  const [fluid, setFluid] = useState(!!fluidProp);
  const [fullWidth, setFullWidth] = useState(!!fullWidthProp);
  const [resize, setResize] = useState<ResizeInfo | null>(null);

  useEffect(() => {
    setFluid(!!fluidProp);
  }, [fluidProp]);

  useEffect(() => {
    setFullWidth(!!fullWidthProp);
  }, [fullWidthProp]);

  const responsiveStyles =
    responsive && typeof responsive === "object" && !Array.isArray(responsive)
      ? responsive
      : DEFAULT_RESPONSIVE;
  const mode = fullWidth ? "fullWidth" : fluid ? "fluid" : "fixed";

  return (
    <StoryFrame
      testId="story-container-demo"
      title="Container"
      description="CSS-first Bootstrap 6 container: inline-size query container, responsive prop and resize notification adapter."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-fluid"
          onClick={() => {
            setFullWidth(false);
            setFluid((value) => !value);
          }}
        >
          Toggle fluid
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-fullwidth"
          onClick={() => setFullWidth((value) => !value)}
        >
          Toggle fullWidth
        </button>
        <span className="badge bg-body-tertiary text-body" data-testid="container-mode">
          mode: {mode}
        </span>
      </ControlBar>

      <Container
        name="containerDemo"
        childrenIn="containerDemo-slot"
        fluid={fluid}
        fullWidth={fullWidth}
        xsClasses={xsClasses}
        responsive={responsiveStyles}
        onResize={(resp) =>
          setResize({
            width: Math.round(resp.width),
            breakpoint: resp.breakpoint,
          })
        }
      >
        <div className="d-flex flex-column gap-2" data-testid="container-content">
          <p className="mb-0 small">
            Resize the preview with the width toolbar to see container query
            styles change.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge bg-primary-subtle text-primary-emphasis">Container query</span>
            <span className="badge bg-secondary-subtle text-secondary-emphasis">inline-size</span>
            <span className="badge bg-success-subtle text-success-emphasis">responsive prop</span>
          </div>
        </div>
      </Container>

      <p className="mb-0 small" data-testid="container-width">
        {resize
          ? `width: ${resize.width}px · breakpoint: ${
              resize.breakpoint ?? "none"
            }`
          : "Measuring container width…"}
      </p>
    </StoryFrame>
  );
}
