import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const { StageKonva, LayerKonva, RectKonva, CircleKonva, StarKonva, TextKonva } =
  konvaComponents;

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 600,
    min: 360,
    max: 860,
    step: 20,
    group: "Stage",
  },
  {
    name: "height",
    label: "Stage height",
    type: "number",
    default: 360,
    min: 240,
    max: 560,
    step: 20,
    group: "Stage",
  },
  {
    name: "primaryColor",
    label: "Primary color",
    type: "color",
    default: "#0d6efd",
    group: "Colors",
  },
  {
    name: "secondaryColor",
    label: "Secondary color",
    type: "color",
    default: "#20c997",
    group: "Colors",
  },
  {
    name: "shadowBlur",
    label: "Shadow blur",
    type: "range",
    default: 24,
    min: 0,
    max: 60,
    step: 2,
    group: "Shadow",
  },
  {
    name: "shadowOpacity",
    label: "Shadow opacity",
    type: "range",
    default: 0.45,
    min: 0,
    max: 1,
    step: 0.05,
    group: "Shadow",
  },
  {
    name: "blendMode",
    label: "Blend mode (overlapping circles)",
    type: "select",
    default: "multiply",
    options: [
      { label: "source-over", value: "source-over" },
      { label: "multiply", value: "multiply" },
      { label: "screen", value: "screen" },
      { label: "lighter", value: "lighter" },
      { label: "overlay", value: "overlay" },
    ],
    group: "Blend",
  },
];

export default function GradientsShadowsStory(props: Record<string, any> = {}) {
  const {
    width = 600,
    height = 360,
    primaryColor = "#0d6efd",
    secondaryColor = "#20c997",
    shadowBlur = 24,
    shadowOpacity = 0.45,
    blendMode = "multiply",
  } = props;
  const blur = Math.max(0, Number(shadowBlur) || 0);
  const opacity = Math.min(1, Math.max(0, Number(shadowOpacity) || 0));
  const shadow = {
    shadowColor: "#000000",
    shadowBlur: blur,
    shadowOpacity: opacity,
    shadowOffsetX: 8,
    shadowOffsetY: 10,
  };

  return (
    <KonvaStoryFrame
      testId="story-konva-gradients-shadows"
      title="Gradients, Shadows & Blend Modes"
      description="Konva fillLinearGradientColorStops, fillRadialGradientColorStops, shadow properties and globalCompositeOperation blend modes."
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
          <RectKonva
            x={40}
            y={44}
            width={214}
            height={126}
            cornerRadius={16}
            fillLinearGradientStartPoint={{ x: 0, y: 0 }}
            fillLinearGradientEndPoint={{ x: 214, y: 126 }}
            fillLinearGradientColorStops={[
              0,
              primaryColor,
              0.55,
              secondaryColor,
              1,
              "#ffc107",
            ]}
            {...shadow}
          />
          <CircleKonva
            x={370}
            y={112}
            radius={66}
            fillRadialGradientStartPoint={{ x: 0, y: 0 }}
            fillRadialGradientEndPoint={{ x: 0, y: 0 }}
            fillRadialGradientStartRadius={0}
            fillRadialGradientEndRadius={66}
            fillRadialGradientColorStops={[
              0,
              "#ffffff",
              0.35,
              secondaryColor,
              1,
              primaryColor,
            ]}
            {...shadow}
          />
          <StarKonva
            x={500}
            y={226}
            numPoints={6}
            innerRadius={28}
            outerRadius={58}
            fill="#fd7e14"
            opacity={0.92}
            {...shadow}
          />
          <TextKonva
            x={40}
            y={228}
            text="Gradients & shadows"
            fontSize={28}
            fontStyle="bold"
            fill={primaryColor}
            {...shadow}
          />
          <CircleKonva
            x={260}
            y={276}
            radius={42}
            fill={primaryColor}
            opacity={0.85}
            globalCompositeOperation={blendMode}
          />
          <CircleKonva
            x={298}
            y={276}
            radius={42}
            fill={secondaryColor}
            opacity={0.85}
            globalCompositeOperation={blendMode}
          />
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
