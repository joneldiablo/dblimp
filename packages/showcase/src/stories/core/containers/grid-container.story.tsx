import { useCallback, useState } from "react";

import { GridContainer, type ResizeResponse } from "@dblimp/core";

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
    name: "rowClasses",
    label: "Clases de fila",
    type: "string",
    default: "row g-2",
    group: "Layout",
  },
  {
    name: "colClasses",
    label: "Clases de columnas",
    type: "json",
    default: ["col-12 col-sm-6", "col-12 col-sm-6", "col-12 col-lg-4"],
    group: "Layout",
    description: "Array (por índice) o string de clases para cada columna.",
  },
  {
    name: "classes",
    label: "Clases del contenedor",
    type: "string",
    default: "p-2 border rounded",
    group: "Estilos",
  },
  {
    name: "itemLabels",
    label: "Títulos de columnas",
    type: "json",
    default: ["Columna 1", "Columna 2", "Columna 3"],
    group: "Contenido",
  },
];

export default function GridContainerStory(props: Record<string, any> = {}) {
  const {
    fluid = true,
    fullWidth = false,
    rowClasses = "row g-2",
    colClasses = ["col-12 col-sm-6", "col-12 col-sm-6", "col-12 col-lg-4"],
    classes = "p-2 border rounded",
    itemLabels = ["Columna 1", "Columna 2", "Columna 3"],
  } = props;
  const labels = Array.isArray(itemLabels) ? itemLabels : [];
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-grid-container"
      title="GridContainer"
      description="GridContainer envuelve cada hijo en una columna (row/col classes) y hereda el sensor de Container."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span
          className="badge text-bg-light"
          data-testid="grid-container-breakpoint"
        >
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="grid-container-size">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <GridContainer
        name="grid-demo"
        fluid={fluid}
        fullWidth={fullWidth}
        rowClasses={rowClasses}
        colClasses={colClasses}
        onResize={onResize}
        classes={classes}
        _props={{ "data-testid": "grid-container-root" }}
      >
        <div className="card h-100" data-testid="grid-item-1">
          <div className="card-body">
            <h3 className="h6">{labels[0] ?? "Columna 1"}</h3>
            <p className="small mb-0">col-12 col-sm-6</p>
          </div>
        </div>
        <div className="card h-100" data-testid="grid-item-2">
          <div className="card-body">
            <h3 className="h6">{labels[1] ?? "Columna 2"}</h3>
            <p className="small mb-0">col-12 col-sm-6</p>
          </div>
        </div>
        <div className="card h-100" data-testid="grid-item-3">
          <div className="card-body">
            <h3 className="h6">{labels[2] ?? "Columna 3"}</h3>
            <p className="small mb-0">col-12 col-lg-4</p>
          </div>
        </div>
      </GridContainer>
    </StoryFrame>
  );
}
