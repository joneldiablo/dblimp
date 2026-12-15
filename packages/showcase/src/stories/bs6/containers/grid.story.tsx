import { useState } from "react";

import GridContainer from "@dblimp/bs6/containers/grid-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

const BASE_ITEMS = ["Alpha", "Beta", "Gamma", "Delta"];

export default function GridStory() {
  const [columns, setColumns] = useState<2 | 3>(2);
  const [extra, setExtra] = useState(false);
  const items = extra ? [...BASE_ITEMS, "Epsilon"] : BASE_ITEMS;
  const colClasses =
    columns === 3 ? "col-12 md:col-4" : "col-12 md:col-6";

  return (
    <StoryFrame
      testId="story-grid"
      title="GridContainer"
      description="CSS-first Bootstrap 6 grid: wraps children in columns with responsive BS6 class prefixes."
    >
      <ControlBar>
        <button
          type="button"
          className={`btn btn-sm ${
            columns === 2 ? "btn-primary" : "btn-outline-secondary"
          }`}
          data-testid="grid-cols-2"
          onClick={() => setColumns(2)}
        >
          2 columns
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            columns === 3 ? "btn-primary" : "btn-outline-secondary"
          }`}
          data-testid="grid-cols-3"
          onClick={() => setColumns(3)}
        >
          3 columns
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="toggle-extra-column"
          onClick={() => setExtra((value) => !value)}
        >
          {extra ? "Remove column" : "Add column"}
        </button>
      </ControlBar>

      <GridContainer
        name="gridDemo"
        childrenIn="gridDemo-slot"
        rowClasses="row g-3"
        colClasses={colClasses}
        classes="p-2 border rounded"
      >
        {items.map((item, index) => (
          <div
            className="border rounded bg-light p-3 h-100"
            key={item}
            data-testid={`grid-item-${index + 1}`}
          >
            <strong>{item}</strong>
            <div className="small text-muted">column cell</div>
          </div>
        ))}
      </GridContainer>
    </StoryFrame>
  );
}
