import type { CSSProperties } from "react";

import { SvgImports, addSvgs } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

addSvgs({
  DemoMark: (props: any) => (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      {...props}
      data-testid="svg-imports-rendered"
    >
      <rect x="4" y="4" width="56" height="56" rx="12" fill="var(--demo-mark-fill, #2563eb)" />
      <path
        d="M18 34l10 10 18-22"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
});

export const attributes: StoryAttribute[] = [
  {
    name: "svg",
    label: "SVG registrado",
    type: "string",
    default: "DemoMark",
    group: "SVG",
    description: "Nombre registrado con addSvgs; un nombre desconocido no renderiza.",
  },
  {
    name: "title",
    label: "Title",
    type: "string",
    default: "Demo mark",
    group: "SVG",
  },
  {
    name: "size",
    label: "Tamaño (px)",
    type: "number",
    default: 64,
    min: 24,
    max: 160,
    step: 8,
    group: "SVG",
  },
  {
    name: "fill",
    label: "Color de fondo",
    type: "color",
    default: "#2563eb",
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "unknownSvg",
    label: "SVG desconocido",
    type: "string",
    default: "NoExiste",
    group: "SVG",
  },
];

export default function SvgImportsStory(props: Record<string, any> = {}) {
  const {
    svg = "DemoMark",
    title = "Demo mark",
    size = 64,
    fill = "#2563eb",
    classes = "text-primary",
    unknownSvg = "NoExiste",
  } = props;
  const svgSize = Number(size) || 64;
  return (
    <StoryFrame
      testId="story-media-svg-imports"
      title="SvgImports"
      description="addSvgs registra componentes SVG por nombre; SvgImports resuelve svg='DemoMark' y aplica name/classes/style/title."
    >
      <div className="d-flex flex-wrap align-items-center gap-3">
        <div className="p-2 border rounded" data-testid="svg-imports-root">
          <SvgImports
            svg={svg}
            name="demo-mark"
            id="demo-mark-svg"
            classes={classes}
            title={title}
            style={
              {
                width: svgSize,
                height: svgSize,
                "--demo-mark-fill": fill,
              } as CSSProperties
            }
          />
        </div>
        <div
          className="p-2 border rounded text-muted small"
          data-testid="svg-imports-missing"
        >
          svg desconocido:{" "}
          <SvgImports svg={unknownSvg} />
          (no renderiza)
        </div>
      </div>
    </StoryFrame>
  );
}
