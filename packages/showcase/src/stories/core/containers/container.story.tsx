import { useCallback, useEffect, useState } from "react";

import { Container, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  { name: "fluid", label: "Fluid", type: "boolean", default: true, group: "Layout" },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: false,
    group: "Layout",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-3 border rounded bg-body-tertiary",
    group: "Estilos",
  },
  {
    name: "contentTitle",
    label: "Título tarjeta 1",
    type: "string",
    default: "Contenido responsive",
    group: "Contenido",
  },
  {
    name: "contentTitle2",
    label: "Título tarjeta 2",
    type: "string",
    default: "Cambia el ancho",
    group: "Contenido",
  },
  {
    name: "contentText",
    label: "Texto tarjeta 1",
    type: "textarea",
    default: "El contenido se monta cuando el sensor resuelve el primer breakpoint.",
    group: "Contenido",
  },
];

export default function ContainerStory(props: Record<string, any> = {}) {
  const {
    fluid: fluidProp = true,
    fullWidth: fullWidthProp = false,
    classes = "p-3 border rounded bg-body-tertiary",
    contentTitle = "Contenido responsive",
    contentTitle2 = "Cambia el ancho",
    contentText = "El contenido se monta cuando el sensor resuelve el primer breakpoint.",
  } = props;
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const [fluid, setFluid] = useState<boolean>(fluidProp);
  const [fullWidth, setFullWidth] = useState<boolean>(fullWidthProp);
  useEffect(() => {
    setFluid(fluidProp);
  }, [fluidProp]);
  useEffect(() => {
    setFullWidth(fullWidthProp);
  }, [fullWidthProp]);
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
        classes={classes}
        _props={{ "data-testid": "container-root" }}
      >
        <div className="row g-2">
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h6">{contentTitle}</h3>
                <p className="small mb-0">{contentText}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h6">{contentTitle2}</h3>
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
