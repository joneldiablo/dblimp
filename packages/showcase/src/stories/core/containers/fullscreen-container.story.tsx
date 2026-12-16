import { useEffect, useState } from "react";

import { FullscreenContainer } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "overflow",
    label: "Overflow",
    type: "select",
    default: "auto",
    options: [
      { label: "auto", value: "auto" },
      { label: "hidden", value: "hidden" },
    ],
    group: "Layout",
  },
  {
    name: "gutter",
    label: "Gutter",
    type: "number",
    default: 0,
    min: 0,
    max: 200,
    step: 4,
    group: "Layout",
  },
  {
    name: "height",
    label: "Altura demo (px)",
    type: "number",
    default: 240,
    min: 120,
    max: 600,
    step: 20,
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-2",
    group: "Estilos",
  },
  {
    name: "contentText",
    label: "Texto intro",
    type: "string",
    default: "Contenido fullscreen con scroll interno.",
    group: "Contenido",
  },
  {
    name: "blockCount",
    label: "Bloques altos",
    type: "number",
    default: 3,
    min: 1,
    max: 6,
    step: 1,
    group: "Contenido",
  },
];

export default function FullscreenContainerStory(props: Record<string, any> = {}) {
  const {
    overflow: overflowProp = "auto",
    gutter = 0,
    height = 240,
    classes = "p-2",
    contentText = "Contenido fullscreen con scroll interno.",
    blockCount = 3,
  } = props;
  const [overflow, setOverflow] = useState<"auto" | "hidden">(overflowProp);
  useEffect(() => {
    setOverflow(overflowProp);
  }, [overflowProp]);
  const blockTotal = Math.max(1, Math.min(6, Number(blockCount) || 1));
  const blockColors = ["#eff6ff", "#dbeafe", "#bfdbfe"];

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
        gutter={Number(gutter) || 0}
        style={{
          height: Number(height) || 240,
          border: "1px solid #ced4da",
          borderRadius: 8,
        }}
        classes={classes}
        _props={{ "data-testid": "fullscreen-container-root" }}
      >
        <div className="small" data-testid="fullscreen-content">
          <p>{contentText}</p>
          {Array.from({ length: blockTotal }, (_, index) => (
            <div
              key={index}
              style={{
                height: 220,
                background: blockColors[index % blockColors.length],
              }}
            >
              Bloque alto {index + 1} (220px)
            </div>
          ))}
        </div>
      </FullscreenContainer>
    </StoryFrame>
  );
}
