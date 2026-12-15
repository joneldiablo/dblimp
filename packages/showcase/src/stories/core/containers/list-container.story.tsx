import { useCallback, useState } from "react";

import { ListContainer, type ResizeResponse } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function ListContainerStory() {
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-list-container"
      title="ListContainer"
      description="ListContainer extiende Container y envuelve cada hijo en un <li> con clases even/odd y liClasses."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span className="badge text-bg-light" data-testid="list-breakpoint">
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="list-size">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <ListContainer
        name="list-demo"
        tag="ul"
        fullWidth
        liClasses="list-group-item"
        onResize={onResize}
        classes="list-group p-0 border rounded"
        _props={{ "data-testid": "list-container-root" }}
      >
        <span data-testid="list-item-1">Elemento 1 (odd)</span>
        <span data-testid="list-item-2">Elemento 2 (even)</span>
        <span data-testid="list-item-3">Elemento 3 (odd)</span>
      </ListContainer>
    </StoryFrame>
  );
}
