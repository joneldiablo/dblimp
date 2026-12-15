import { useCallback, useState } from "react";

import { ProportionalContainer, type ResizeResponse } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

const ratio = {
  xs: "75%",
  sm: "50%",
  md: "33.3333%",
};

export default function ProportionalContainerStory() {
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);
  const activeRatio =
    ratio[(info?.breakpoint as keyof typeof ratio) ?? "xs"] ?? ratio.xs;

  return (
    <StoryFrame
      testId="story-containers-proportional-container"
      title="ProportionalContainer"
      description="Mantiene proporción con padding-bottom según ratio, con variantes por breakpoint."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span
          className="badge text-bg-light"
          data-testid="proportional-breakpoint"
        >
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span
          className="badge text-bg-primary"
          data-testid="proportional-ratio"
        >
          ratio activo: {activeRatio}
        </span>
        <span className="badge text-bg-light" data-testid="proportional-width">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <ProportionalContainer
        name="proportional-demo"
        ratio={ratio}
        overflow="hidden"
        onResize={onResize}
        classes="border rounded"
        _props={{ "data-testid": "proportional-container-root" }}
      >
        <div
          className="d-flex align-items-center justify-content-center h-100 text-white"
          data-testid="proportional-inner"
          style={{
            background: "linear-gradient(135deg, #2563eb, #0ea5e9)",
          }}
        >
          Contenido 100% del área proporcional
        </div>
      </ProportionalContainer>
    </StoryFrame>
  );
}
