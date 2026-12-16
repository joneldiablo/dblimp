import { useCallback, useState } from "react";

import { ProportionalContainer, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

const DEFAULT_RATIO = {
  xs: "75%",
  sm: "50%",
  md: "33.3333%",
};

export const attributes: StoryAttribute[] = [
  {
    name: "ratio",
    label: "Ratio",
    type: "json",
    default: DEFAULT_RATIO,
    group: "Layout",
    description: "Ratio único o mapa por breakpoint (xs/sm/md...).",
  },
  {
    name: "overflow",
    label: "Overflow",
    type: "select",
    default: "hidden",
    options: [
      { label: "hidden", value: "hidden" },
      { label: "auto", value: "auto" },
      { label: "scroll", value: "scroll" },
    ],
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "border rounded",
    group: "Estilos",
  },
  {
    name: "innerText",
    label: "Texto interno",
    type: "string",
    default: "Contenido 100% del área proporcional",
    group: "Contenido",
  },
  {
    name: "gradientFrom",
    label: "Color inicial",
    type: "color",
    default: "#2563eb",
    group: "Estilos",
  },
  {
    name: "gradientTo",
    label: "Color final",
    type: "color",
    default: "#0ea5e9",
    group: "Estilos",
  },
];

export default function ProportionalContainerStory(props: Record<string, any> = {}) {
  const {
    ratio = DEFAULT_RATIO,
    overflow = "hidden",
    classes = "border rounded",
    innerText = "Contenido 100% del área proporcional",
    gradientFrom = "#2563eb",
    gradientTo = "#0ea5e9",
  } = props;
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);
  const ratioMap =
    ratio && typeof ratio === "object"
      ? (ratio as Record<string, string | number>)
      : { xs: String(ratio ?? DEFAULT_RATIO.xs) };
  const activeRatio =
    ratioMap[info?.breakpoint ?? "xs"] ?? ratioMap.xs ?? DEFAULT_RATIO.xs;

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
        overflow={overflow}
        onResize={onResize}
        classes={classes}
        _props={{ "data-testid": "proportional-container-root" }}
      >
        <div
          className="d-flex align-items-center justify-content-center h-100 text-white"
          data-testid="proportional-inner"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
          }}
        >
          {innerText}
        </div>
      </ProportionalContainer>
    </StoryFrame>
  );
}
