import { useState } from "react";

import { FullscreenContainer } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function FullscreenContainerStory() {
  const [overflow, setOverflow] = useState<"auto" | "hidden">("auto");

  return (
    <StoryFrame
      testId="story-containers-fullscreen-container"
      title="FullscreenContainer"
      description="FullscreenContainer aplica height 100vh (o calc(100vh - gutter)) y overflow; aquí se limita la altura con style para mostrarlo dentro del preview."
    >
      <div className="d-flex flex-wrap gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fullscreen-overflow-auto"
          onClick={() => setOverflow("auto")}
        >
          overflow: auto
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fullscreen-overflow-hidden"
          onClick={() => setOverflow("hidden")}
        >
          overflow: hidden
        </button>
        <span className="badge text-bg-light" data-testid="fullscreen-overflow">
          {overflow}
        </span>
      </div>
      <FullscreenContainer
        name="fullscreen-demo"
        overflow={overflow}
        gutter={0}
        style={{
          height: 240,
          border: "1px solid #ced4da",
          borderRadius: 8,
        }}
        classes="p-2"
        _props={{ "data-testid": "fullscreen-container-root" }}
      >
        <div className="small" data-testid="fullscreen-content">
          <p>Contenido fullscreen con scroll interno.</p>
          <div style={{ height: 220, background: "#eff6ff" }}>
            Bloque alto 1 (220px)
          </div>
          <div style={{ height: 220, background: "#dbeafe" }}>
            Bloque alto 2 (220px)
          </div>
          <div style={{ height: 220, background: "#bfdbfe" }}>
            Bloque alto 3 (220px)
          </div>
        </div>
      </FullscreenContainer>
    </StoryFrame>
  );
}
