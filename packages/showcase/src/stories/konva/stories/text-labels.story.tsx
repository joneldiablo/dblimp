import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const {
  StageKonva,
  LayerKonva,
  RectKonva,
  TextKonva,
  TextPathKonva,
  LabelKonva,
  TagKonva,
} = konvaComponents;

const DEFAULT_TEXT =
  "Konva.Text wraps long lines inside a fixed width. Change the attributes to edit size, style, alignment, fill and letter spacing.";

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 640,
    min: 360,
    max: 900,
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
    name: "text",
    label: "Text",
    type: "textarea",
    default: DEFAULT_TEXT,
    group: "TextKonva",
  },
  {
    name: "fontSize",
    label: "Font size",
    type: "range",
    default: 19,
    min: 12,
    max: 34,
    step: 1,
    group: "TextKonva",
  },
  {
    name: "fontStyle",
    label: "Font style",
    type: "select",
    default: "normal",
    options: [
      { label: "normal", value: "normal" },
      { label: "bold", value: "bold" },
      { label: "italic", value: "italic" },
      { label: "bold italic", value: "bold italic" },
    ],
    group: "TextKonva",
  },
  {
    name: "fill",
    label: "Text color",
    type: "color",
    default: "#212529",
    group: "TextKonva",
  },
  {
    name: "align",
    label: "Alignment",
    type: "select",
    default: "left",
    options: [
      { label: "left", value: "left" },
      { label: "center", value: "center" },
      { label: "right", value: "right" },
    ],
    group: "TextKonva",
  },
  {
    name: "letterSpacing",
    label: "Letter spacing",
    type: "range",
    default: 0,
    min: 0,
    max: 6,
    step: 1,
    group: "TextPathKonva",
  },
  {
    name: "showLabel",
    label: "Show Label / Tag",
    type: "boolean",
    default: true,
    group: "LabelKonva",
  },
];

export default function TextLabelsStory(props: Record<string, any> = {}) {
  const {
    width = 640,
    height = 360,
    text = DEFAULT_TEXT,
    fontSize = 19,
    fontStyle = "normal",
    fill = "#212529",
    align = "left",
    letterSpacing = 0,
    showLabel = true,
  } = props;

  return (
    <KonvaStoryFrame
      testId="story-konva-text-labels"
      title="Text, TextPath & Label"
      description="Konva text layout primitives: Text wrapping/alignment/fontStyle, TextPath along an SVG path and Label + Tag callouts."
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
          <TextKonva
            x={26}
            y={24}
            width={Math.max(180, width * 0.42)}
            text={text}
            fontSize={Number(fontSize) || 19}
            fontStyle={fontStyle}
            fontFamily="system-ui, sans-serif"
            fill={fill}
            align={align}
            lineHeight={1.35}
          />
          <RectKonva
            x={24}
            y={178}
            width={width - 48}
            height={1}
            fill="#dee2e6"
            listening={false}
          />
          <TextKonva
            x={26}
            y={194}
            text="TextPathKonva"
            fontSize={13}
            fill="#6c757d"
          />
          <TextPathKonva
            x={0}
            y={0}
            data={`M 36 ${height - 40} C ${width * 0.28} 190 ${
              width * 0.52
            } ${height - 10} ${width - 40} 220`}
            text={`${text.slice(0, 46).trim()} — along a path`}
            fontFamily="system-ui, sans-serif"
            fontSize={18}
            fontStyle="bold"
            fill="#0d6efd"
            letterSpacing={Number(letterSpacing) || 0}
          />
          {showLabel ? (
            <LabelKonva x={Math.max(40, width - 210)} y={34}>
              <TagKonva
                fill="#0d6efd"
                pointerDirection="down"
                pointerWidth={12}
                pointerHeight={14}
                cornerRadius={6}
              />
              <TextKonva
                text="LabelKonva + TagKonva"
                fontFamily="system-ui, sans-serif"
                fontSize={14}
                padding={10}
                fill="#ffffff"
              />
            </LabelKonva>
          ) : null}
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
