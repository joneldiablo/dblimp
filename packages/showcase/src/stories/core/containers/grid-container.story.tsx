import { useCallback, useState } from "react";

import { GridContainer, type ResizeResponse } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function GridContainerStory() {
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
        fluid
        rowClasses="row g-2"
        colClasses={[
          "col-12 col-sm-6",
          "col-12 col-sm-6",
          "col-12 col-lg-4",
        ]}
        onResize={onResize}
        classes="p-2 border rounded"
        _props={{ "data-testid": "grid-container-root" }}
      >
        <div className="card h-100" data-testid="grid-item-1">
          <div className="card-body">
            <h3 className="h6">Columna 1</h3>
            <p className="small mb-0">col-12 col-sm-6</p>
          </div>
        </div>
        <div className="card h-100" data-testid="grid-item-2">
          <div className="card-body">
            <h3 className="h6">Columna 2</h3>
            <p className="small mb-0">col-12 col-sm-6</p>
          </div>
        </div>
        <div className="card h-100" data-testid="grid-item-3">
          <div className="card-body">
            <h3 className="h6">Columna 3</h3>
            <p className="small mb-0">col-12 col-lg-4</p>
          </div>
        </div>
      </GridContainer>
    </StoryFrame>
  );
}
