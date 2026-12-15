import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const { StageKonva, LayerKonva, RectKonva, ShapeKonva, TextKonva } =
  konvaComponents;

type CustomVariant = "diamond" | "bowtie" | "badge";

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 520,
    min: 320,
    max: 760,
    step: 20,
    group: "Stage",
  },
  {
    name: "height",
    label: "Stage height",
    type: "number",
    default: 340,
    min: 240,
    max: 520,
    step: 20,
    group: "Stage",
  },
  {
    name: "size",
    label: "Shape size",
    type: "range",
    default: 130,
    min: 60,
    max: 190,
    step: 5,
    group: "Shape",
  },
  {
    name: "variant",
    label: "Scene function shape",
    type: "select",
    default: "diamond",
    options: [
      { label: "Diamond", value: "diamond" },
      { label: "Bowtie", value: "bowtie" },
      { label: "Badge", value: "badge" },
    ],
    group: "Shape",
  },
  {
    name: "fill",
    label: "Fill",
    type: "color",
    default: "#0d6efd",
    group: "Styles",
  },
  {
    name: "stroke",
    label: "Stroke",
    type: "color",
    default: "#212529",
    group: "Styles",
  },
  {
    name: "strokeWidth",
    label: "Stroke width",
    type: "range",
    default: 4,
    min: 0,
    max: 14,
    step: 1,
    group: "Styles",
  },
];

function traceShape(context: any, variant: CustomVariant, half: number) {
  context.beginPath();
  if (variant === "bowtie") {
    context.moveTo(-half, -half * 0.65);
    context.lineTo(0, 0);
    context.lineTo(half, -half * 0.65);
    context.lineTo(half, half * 0.65);
    context.lineTo(0, 0);
    context.lineTo(-half, half * 0.65);
  } else if (variant === "badge") {
    const sides = 8;
    for (let index = 0; index < sides; index += 1) {
      const angle = (Math.PI * 2 * index) / sides;
      const radius = index % 2 === 0 ? half : half * 0.72;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
  } else {
    context.moveTo(0, -half);
    context.lineTo(half, 0);
    context.lineTo(0, half);
    context.lineTo(-half, 0);
  }
  context.closePath();
}

export default function CustomShapeStory(props: Record<string, any> = {}) {
  const {
    width = 520,
    height = 340,
    size = 130,
    variant = "diamond",
    fill = "#0d6efd",
    stroke = "#212529",
    strokeWidth = 4,
  } = props;
  const half = Math.max(30, Math.min(95, (Number(size) || 130) / 2));
  const selectedVariant: CustomVariant =
    variant === "bowtie" || variant === "badge" ? variant : "diamond";

  return (
    <KonvaStoryFrame
      testId="story-konva-custom-shape"
      title="Custom Shape (sceneFunc)"
      description="Official Konva custom shape pattern: a ShapeKonva with sceneFunc/hitFunc drawing a custom path with fill and stroke."
    >
      <StageKonva width={width} height={height}>
        <LayerKonva>
          <RectKonva
            x={0}
            y={0}
            width={width}
            height={height}
            fill="#f8f9fa"
            listening={false}
          />
          <ShapeKonva
            x={width / 2}
            y={height / 2 + 16}
            fill={fill}
            stroke={stroke}
            strokeWidth={Math.max(0, Number(strokeWidth) || 0)}
            sceneFunc={(context: any, shape: any) => {
              traceShape(context, selectedVariant, half);
              context.fillStrokeShape(shape);
            }}
            hitFunc={(context: any, shape: any) => {
              traceShape(context, selectedVariant, half);
              context.fillStrokeShape(shape);
            }}
          />
          <TextKonva
            x={18}
            y={14}
            text={`sceneFunc custom shape: ${selectedVariant}`}
            fontSize={14}
            fill="#6c757d"
          />
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
