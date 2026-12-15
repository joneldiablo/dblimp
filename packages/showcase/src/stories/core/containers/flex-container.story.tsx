import { useState } from "react";

import { FlexContainer } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function FlexContainerStory() {
  const [filled, setFilled] = useState(true);
  const colClassNames = filled
    ? ["flex-fill", "flex-fill", "flex-fill"]
    : ["w-100", "w-100", "w-100"];

  return (
    <StoryFrame
      testId="story-containers-flex-container"
      title="FlexContainer"
      description="FlexContainer renderiza un div d-flex y envuelve cada hijo con colClassNames (string o array por índice)."
    >
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="flex-toggle"
          onClick={() => setFilled((value) => !value)}
        >
          colClassNames: {filled ? "flex-fill" : "w-100"}
        </button>
        <code className="small" data-testid="flex-col-classes">
          {JSON.stringify(colClassNames)}
        </code>
      </div>
      <div className="p-2 border rounded" data-testid="flex-container-root">
        <FlexContainer
          className="flex-wrap gap-2"
          colClassNames={colClassNames}
        >
          <div className="card p-2" data-testid="flex-item-1">
            Item 1
          </div>
          <div className="card p-2" data-testid="flex-item-2">
            Item 2
          </div>
          <div className="card p-2" data-testid="flex-item-3">
            Item 3
          </div>
        </FlexContainer>
      </div>
    </StoryFrame>
  );
}
