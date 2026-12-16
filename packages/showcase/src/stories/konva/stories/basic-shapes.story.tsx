import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const {
  StageKonva,
  LayerKonva,
  GroupKonva,
  RectKonva,
  CircleKonva,
  EllipseKonva,
  WedgeKonva,
  StarKonva,
  RingKonva,
  ArcKonva,
  RegularPolygonKonva,
  LineKonva,
  ArrowKonva,
  PathKonva,
  TextKonva,
  TextPathKonva,
  LabelKonva,
  TagKonva,
} = konvaComponents;

const HEART_PATH =
  "M 0 12 C 0 4 12 0 18 8 C 24 0 36 4 36 12 C 36 22 18 32 18 32 C 18 32 0 22 0 12 Z";

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 760,
    min: 520,
    max: 960,
    step: 20,
    group: "Stage",
  },
  {
    name: "height",
    label: "Stage height",
    type: "number",
    default: 460,
    min: 340,
    max: 680,
    step: 20,
    group: "Stage",
  },
  {
    name: "primaryColor",
    label: "Primary fill",
    type: "color",
    default: "#0d6efd",
    group: "Palette",
  },
  {
    name: "accentColor",
    label: "Accent fill",
    type: "color",
    default: "#fd7e14",
    group: "Palette",
  },
  {
    name: "strokeColor",
    label: "Stroke color",
    type: "color",
    default: "#343a40",
    group: "Palette",
  },
  {
    name: "cornerRadius",
    label: "Rect corner radius",
    type: "range",
    default: 10,
    min: 0,
    max: 30,
    step: 1,
    group: "RectKonva",
  },
  {
    name: "showLabels",
    label: "Show shape labels",
    type: "boolean",
    default: true,
    group: "Stage",
  },
];

export default function BasicShapesStory(props: Record<string, any> = {}) {
  const {
    width = 760,
    height = 460,
    primaryColor = "#0d6efd",
    accentColor = "#fd7e14",
    strokeColor = "#343a40",
    cornerRadius = 10,
    showLabels = true,
  } = props;

  const labelY1 = 116;
  const labelY2 = 236;
  const captionStyle = { fontSize: 11, fill: "#6c757d" };

  return (
    <KonvaStoryFrame
      testId="story-konva-basic-shapes"
      title="Basic Shapes"
      description="Gallery of the original Konva shapes: Rect, Circle, Ellipse, Wedge, Star, Ring, Arc, RegularPolygon, Line, Arrow, Path, Text, TextPath, Label/Tag and Group."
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
            x={30}
            y={30}
            width={112}
            height={74}
            fill={primaryColor}
            stroke={strokeColor}
            strokeWidth={2}
            cornerRadius={Number(cornerRadius) || 0}
          />
          <CircleKonva
            x={212}
            y={67}
            radius={36}
            fill={accentColor}
            stroke={strokeColor}
            strokeWidth={2}
          />
          <EllipseKonva
            x={326}
            y={67}
            radiusX={48}
            radiusY={30}
            fill="#20c997"
            stroke={strokeColor}
            strokeWidth={2}
          />
          <WedgeKonva
            x={444}
            y={67}
            radius={40}
            angle={120}
            rotation={-60}
            fill="#ffc107"
            stroke={strokeColor}
            strokeWidth={2}
          />
          <StarKonva
            x={556}
            y={67}
            numPoints={5}
            innerRadius={18}
            outerRadius={38}
            fill="#dc3545"
            stroke={strokeColor}
            strokeWidth={2}
          />
          <RingKonva
            x={666}
            y={67}
            innerRadius={18}
            outerRadius={36}
            fill="#6f42c1"
            stroke={strokeColor}
            strokeWidth={2}
          />

          <ArcKonva
            x={58}
            y={180}
            innerRadius={24}
            outerRadius={42}
            angle={220}
            fill="#0dcaf0"
            stroke={strokeColor}
            strokeWidth={2}
          />
          <RegularPolygonKonva
            x={166}
            y={180}
            sides={6}
            radius={40}
            fill="#198754"
            stroke={strokeColor}
            strokeWidth={2}
          />
          <LineKonva
            points={[236, 146, 300, 146, 292, 214, 244, 220]}
            closed
            fill={accentColor}
            stroke={strokeColor}
            strokeWidth={2}
          />
          <ArrowKonva
            points={[330, 180, 430, 180]}
            stroke={primaryColor}
            fill={primaryColor}
            strokeWidth={4}
            pointerLength={10}
            pointerWidth={10}
          />
          <PathKonva
            x={458}
            y={150}
            data={HEART_PATH}
            fill="#e83e8c"
            stroke={strokeColor}
            strokeWidth={2}
            scaleX={1.4}
            scaleY={1.4}
          />
          <TextKonva
            x={590}
            y={164}
            text="TextKonva"
            fontSize={17}
            fontStyle="bold"
            fill={primaryColor}
          />

          <LabelKonva x={30} y={292}>
            <TagKonva
              fill={primaryColor}
              pointerDirection="down"
              pointerWidth={10}
              pointerHeight={12}
              cornerRadius={4}
            />
            <TextKonva
              text="LabelKonva + TagKonva"
              fontFamily="system-ui, sans-serif"
              fontSize={14}
              padding={8}
              fill="#ffffff"
            />
          </LabelKonva>
          <TextPathKonva
            x={0}
            y={0}
            data="M 260 356 C 340 264 430 430 590 328"
            text="TextPathKonva follows an SVG path"
            fontFamily="system-ui, sans-serif"
            fontSize={18}
            fill={accentColor}
            letterSpacing={2}
          />
          <GroupKonva x={630} y={266} rotation={12}>
            <RectKonva
              x={0}
              y={0}
              width={86}
              height={58}
              fill={primaryColor}
              opacity={0.85}
              cornerRadius={6}
            />
            <TextKonva
              x={12}
              y={19}
              text="GroupKonva"
              fontSize={12}
              fill="#ffffff"
            />
          </GroupKonva>

          {showLabels ? (
            <>
              <TextKonva x={42} y={labelY1} text="Rect" {...captionStyle} />
              <TextKonva x={196} y={labelY1} text="Circle" {...captionStyle} />
              <TextKonva x={304} y={labelY1} text="Ellipse" {...captionStyle} />
              <TextKonva x={420} y={labelY1} text="Wedge" {...captionStyle} />
              <TextKonva x={538} y={labelY1} text="Star" {...captionStyle} />
              <TextKonva x={648} y={labelY1} text="Ring" {...captionStyle} />
              <TextKonva x={46} y={labelY2} text="Arc" {...captionStyle} />
              <TextKonva
                x={134}
                y={labelY2}
                text="RegularPolygon"
                {...captionStyle}
              />
              <TextKonva x={248} y={labelY2} text="Line" {...captionStyle} />
              <TextKonva x={360} y={labelY2} text="Arrow" {...captionStyle} />
              <TextKonva x={496} y={labelY2} text="Path" {...captionStyle} />
              <TextKonva x={612} y={labelY2} text="Text" {...captionStyle} />
            </>
          ) : null}
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
