import { useCallback, useState } from "react";

import { Container, type ResizeResponse } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function ContainerStory() {
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const [fluid, setFluid] = useState(true);
  const [fullWidth, setFullWidth] = useState(false);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-container"
      title="Container"
      description="Container clásico con ResizeSensor: emite resize, calcula breakpoint/orientation y aplica container/container-fluid."
    >
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <span className="badge text-bg-light" data-testid="container-breakpoint">
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="container-size">
          {info?.width ?? "…"} × {info?.height ?? "…"} ·{" "}
          {info?.orientation ?? "…"}
        </span>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="container-toggle-fluid"
          onClick={() => setFluid((value) => !value)}
        >
          fluid: {String(fluid)}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="container-toggle-fullwidth"
          onClick={() => setFullWidth((value) => !value)}
        >
          fullWidth: {String(fullWidth)}
        </button>
      </div>
      <Container
        name="container-demo"
        fluid={fluid}
        fullWidth={fullWidth}
        onResize={onResize}
        classes="p-3 border rounded bg-body-tertiary"
        _props={{ "data-testid": "container-root" }}
      >
        <div className="row g-2">
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h6">Contenido responsive</h3>
                <p className="small mb-0">
                  El contenido se monta cuando el sensor resuelve el primer
                  breakpoint.
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h6">Cambia el ancho</h3>
                <p className="small mb-0">
                  Usa los botones de ancho del shell (360/480/768/1024/full).
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </StoryFrame>
  );
}
