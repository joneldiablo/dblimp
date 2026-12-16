import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";

const { StageKonva, LayerKonva, RectKonva, CircleKonva, TextKonva } =
  konvaComponents;

const DEFAULT_TEXT = "Konva shapes in Stage/Layer";

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 360,
    min: 100,
    group: "Stage",
  },
  {
    name: "height",
    label: "Stage height",
    type: "number",
    default: 200,
    min: 80,
    group: "Stage",
  },
  {
    name: "rectFill",
    label: "Rectangle fill",
    type: "color",
    default: "#0d6efd",
    group: "RectKonva",
  },
  {
    name: "rectCornerRadius",
    label: "Corner radius",
    type: "number",
    default: 12,
    min: 0,
    group: "RectKonva",
  },
  {
    name: "circleFill",
    label: "Circle fill",
    type: "color",
    default: "#198754",
    group: "CircleKonva",
  },
  {
    name: "circleRadius",
    label: "Circle radius",
    type: "number",
    default: 52,
    min: 0,
    group: "CircleKonva",
  },
  {
    name: "text",
    label: "Text",
    type: "string",
    default: DEFAULT_TEXT,
    group: "TextKonva",
  },
  {
    name: "textFill",
    label: "Text fill",
    type: "color",
    default: "#0d6efd",
    group: "TextKonva",
  },
];

export default function RectKonvaStory(props: Record<string, any> = {}) {
  const {
    width = 360,
    height = 200,
    rectFill = "#0d6efd",
    rectCornerRadius = 12,
    circleFill = "#198754",
    circleRadius = 52,
    text = DEFAULT_TEXT,
    textFill = "#0d6efd",
  } = props;

  return (
    <div data-testid="story-konva" className="p-3">
      <h5>RectKonva / CircleKonva</h5>
      <div className="border rounded p-2" style={{ display: "inline-block" }}>
        <StageKonva width={width} height={height}>
          <LayerKonva>
            <RectKonva
              x={24}
              y={30}
              width={170}
              height={110}
              fill={rectFill}
              cornerRadius={rectCornerRadius}
            />
            <CircleKonva
              x={270}
              y={90}
              radius={circleRadius}
              fill={circleFill}
            />
            <TextKonva
              x={24}
              y={160}
              text={text}
              fontSize={16}
              fill={textFill}
            />
          </LayerKonva>
        </StageKonva>
      </div>
    </div>
  );
}
