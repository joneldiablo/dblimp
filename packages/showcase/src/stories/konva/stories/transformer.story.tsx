import { useEffect, useRef, useState } from "react";

import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const {
  StageKonva,
  LayerKonva,
  RectKonva,
  CircleKonva,
  StarKonva,
  TransformerKonva,
  TextKonva,
} = konvaComponents;

type ShapeKey = "rect" | "circle" | "star";

interface ShapeTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
}

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Stage width",
    type: "number",
    default: 560,
    min: 360,
    max: 800,
    step: 20,
    group: "Stage",
  },
  {
    name: "height",
    label: "Stage height",
    type: "number",
    default: 340,
    min: 240,
    max: 560,
    step: 20,
    group: "Stage",
  },
  {
    name: "selected",
    label: "Selected shape",
    type: "select",
    default: "rect",
    options: [
      { label: "Rect", value: "rect" },
      { label: "Circle", value: "circle" },
      { label: "Star", value: "star" },
    ],
    group: "Transformer",
  },
  {
    name: "shapeColor",
    label: "Shape fill",
    type: "color",
    default: "#0d6efd",
    group: "Styles",
  },
  {
    name: "strokeColor",
    label: "Stroke / anchors",
    type: "color",
    default: "#212529",
    group: "Styles",
  },
  {
    name: "rotationSnap",
    label: "Rotation snap (deg, 0 = off)",
    type: "number",
    default: 15,
    min: 0,
    max: 90,
    step: 5,
    group: "Transformer",
  },
  {
    name: "keepRatio",
    label: "Keep aspect ratio",
    type: "boolean",
    default: true,
    group: "Transformer",
  },
];

export default function TransformerStory(props: Record<string, any> = {}) {
  const {
    width = 560,
    height = 340,
    selected: selectedProp = "rect",
    shapeColor = "#0d6efd",
    strokeColor = "#212529",
    rotationSnap = 15,
    keepRatio = true,
  } = props;
  const initialSelected: ShapeKey =
    selectedProp === "circle" || selectedProp === "star"
      ? selectedProp
      : "rect";
  const [selected, setSelected] = useState<ShapeKey>(initialSelected);
  const [transforms, setTransforms] = useState<Record<ShapeKey, ShapeTransform>>({
    rect: { x: 70, y: 80, scaleX: 1, scaleY: 1, rotation: 0 },
    circle: { x: 320, y: 120, scaleX: 1, scaleY: 1, rotation: 0 },
    star: { x: 440, y: 250, scaleX: 1, scaleY: 1, rotation: 0 },
  });
  const [status, setStatus] = useState("Selected: rect. Use the Transformer handles to resize or rotate.");
  const stageRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const trRef = useRef<any>(null);
  const rectRef = useRef<any>(null);
  const circleRef = useRef<any>(null);
  const starRef = useRef<any>(null);

  useEffect(() => {
    setSelected(initialSelected);
  }, [initialSelected]);

  useEffect(() => {
    const node =
      selected === "rect"
        ? rectRef.current
        : selected === "circle"
          ? circleRef.current
          : starRef.current;
    const tr = trRef.current;
    if (!tr || !node) return;
    tr.nodes([node]);
    tr.getLayer()?.batchDraw();
    setStatus(`Selected: ${selected}. Use the Transformer handles to resize or rotate.`);
  }, [selected, shapeColor, strokeColor, keepRatio, width, height]);

  const select = (key: ShapeKey) => () => {
    setSelected(key);
  };

  const reportTransform = (label: ShapeKey, event: any) => {
    const node = event.target;
    const next: ShapeTransform = {
      x: node.x(),
      y: node.y(),
      scaleX: node.scaleX(),
      scaleY: node.scaleY(),
      rotation: node.rotation(),
    };
    setTransforms((prev) => ({ ...prev, [label]: next }));
    setStatus(
      `${label}: x=${Math.round(next.x)}, y=${Math.round(next.y)}, scale=${next.scaleX.toFixed(
        2
      )}, rotation=${Math.round(next.rotation)}°`
    );
  };

  const snapDegrees = Math.max(0, Number(rotationSnap) || 0);
  const rotationSnaps =
    snapDegrees > 0
      ? Array.from(
          { length: Math.max(1, Math.floor(360 / snapDegrees)) },
          (_, index) => index * snapDegrees
        )
      : [];

  return (
    <KonvaStoryFrame
      testId="story-konva-transformer"
      title="Transformer (select, resize, rotate)"
      description="Official Konva Transformer example: click a shape to attach the transformer, then drag anchors to resize or rotate it."
      footer={
        <span
          className="badge text-bg-light"
          data-testid="konva-transformer-status"
        >
          {status}
        </span>
      }
    >
      <StageKonva ref={stageRef} width={width} height={height}>
        <LayerKonva ref={layerRef}>
          <RectKonva
            x={0}
            y={0}
            width={width}
            height={height}
            fill="#f8f9fa"
            listening={false}
          />
          <RectKonva
            ref={rectRef}
            name="rect"
            x={transforms.rect.x}
            y={transforms.rect.y}
            scaleX={transforms.rect.scaleX}
            scaleY={transforms.rect.scaleY}
            rotation={transforms.rect.rotation}
            width={140}
            height={92}
            fill={shapeColor}
            stroke={strokeColor}
            strokeWidth={2}
            cornerRadius={8}
            draggable
            onClick={select("rect")}
            onTap={select("rect")}
            onDragEnd={(event: any) => reportTransform("rect", event)}
            onTransformEnd={(event: any) => reportTransform("rect", event)}
          />
          <CircleKonva
            ref={circleRef}
            name="circle"
            x={transforms.circle.x}
            y={transforms.circle.y}
            scaleX={transforms.circle.scaleX}
            scaleY={transforms.circle.scaleY}
            rotation={transforms.circle.rotation}
            radius={58}
            fill="#20c997"
            stroke={strokeColor}
            strokeWidth={2}
            draggable
            onClick={select("circle")}
            onTap={select("circle")}
            onDragEnd={(event: any) => reportTransform("circle", event)}
            onTransformEnd={(event: any) => reportTransform("circle", event)}
          />
          <StarKonva
            ref={starRef}
            name="star"
            x={transforms.star.x}
            y={transforms.star.y}
            scaleX={transforms.star.scaleX}
            scaleY={transforms.star.scaleY}
            rotation={transforms.star.rotation}
            numPoints={5}
            innerRadius={26}
            outerRadius={58}
            fill="#fd7e14"
            stroke={strokeColor}
            strokeWidth={2}
            draggable
            onClick={select("star")}
            onTap={select("star")}
            onDragEnd={(event: any) => reportTransform("star", event)}
            onTransformEnd={(event: any) => reportTransform("star", event)}
          />
          <TransformerKonva
            ref={trRef}
            rotateEnabled
            keepRatio={!!keepRatio}
            rotationSnaps={rotationSnaps}
            borderStroke={strokeColor}
            anchorStroke={strokeColor}
            anchorFill={shapeColor}
          />
          <TextKonva
            x={18}
            y={14}
            text="Click a shape, then resize / rotate with the Transformer"
            fontSize={13}
            fill="#6c757d"
          />
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
