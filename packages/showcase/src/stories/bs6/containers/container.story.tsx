import { useState } from "react";

import Container from "@dblimp/bs6/containers/container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

interface ResizeInfo {
  width: number;
  breakpoint?: string;
}

export default function ContainerStory() {
  const [fluid, setFluid] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [resize, setResize] = useState<ResizeInfo | null>(null);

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
          className="btn btn-sm btn-outline-secondary"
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
          className="btn btn-sm btn-outline-secondary"
          data-testid="toggle-fullwidth"
          onClick={() => setFullWidth((value) => !value)}
        >
          Toggle fullWidth
        </button>
        <span className="badge text-bg-light" data-testid="container-mode">
          mode: {mode}
        </span>
      </ControlBar>

      <Container
        name="containerDemo"
        childrenIn="containerDemo-slot"
        fluid={fluid}
        fullWidth={fullWidth}
        xsClasses="border rounded p-2"
        responsive={{
          xs: { padding: "0.5rem", backgroundColor: "#e7f1ff" },
          md: { padding: "1rem", backgroundColor: "#d1e7dd" },
          lg: { padding: "1.5rem", backgroundColor: "#fff3cd" },
        }}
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
            <span className="badge text-bg-primary">Container query</span>
            <span className="badge text-bg-secondary">inline-size</span>
            <span className="badge text-bg-success">responsive prop</span>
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
