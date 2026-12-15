import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const {
  StageKonva,
  LayerKonva,
  RectKonva,
  CircleKonva,
  StarKonva,
  TextKonva,
} = konvaComponents;

export const events = ["konvaDrag"];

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
    default: 320,
    min: 240,
    max: 520,
    step: 20,
    group: "Stage",
  },
  {
    name: "shapeSize",
    label: "Shape size",
    type: "range",
    default: 84,
    min: 48,
    max: 140,
    step: 4,
    group: "Shapes",
  },
  {
    name: "rectFill",
    label: "Rect fill",
    type: "color",
    default: "#0d6efd",
    group: "Colors",
  },
  {
    name: "circleFill",
    label: "Circle fill",
    type: "color",
    default: "#198754",
    group: "Colors",
  },
  {
    name: "starFill",
    label: "Star fill",
    type: "color",
    default: "#ffc107",
    group: "Colors",
  },
  {
    name: "boundToStage",
    label: "Keep inside stage",
    type: "boolean",
    default: true,
    group: "Drag",
  },
  {
    name: "snap",
    label: "Snap grid (px, 0 = off)",
    type: "number",
    default: 10,
    min: 0,
    max: 40,
    step: 5,
    group: "Drag",
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

export default function DraggableStory(props: Record<string, any> = {}) {
  const {
    width = 560,
    height = 320,
    shapeSize = 84,
    rectFill = "#0d6efd",
    circleFill = "#198754",
    starFill = "#ffc107",
    boundToStage = true,
    snap = 10,
  } = props;
  const size = Math.max(48, Number(shapeSize) || 84);
  const snapStep = Math.max(0, Number(snap) || 0);
  const initialPositions = {
    rect: { x: 48, y: 54 },
    circle: { x: 240, y: 120 },
    star: { x: 430, y: 120 },
  };
  const [positions, setPositions] = useState(initialPositions);
  const [lastEvent, setLastEvent] = useState("Drag a shape to see its position.");

  const makeBound = (radius: number) => (pos: { x: number; y: number }) => {
    let next = { ...pos };
    if (boundToStage) {
      next = {
        x: clamp(next.x, radius, Math.max(radius, width - radius)),
        y: clamp(next.y, radius, Math.max(radius, height - radius)),
      };
    }
    if (snapStep > 0) {
      next = {
        x: Math.round(next.x / snapStep) * snapStep,
        y: Math.round(next.y / snapStep) * snapStep,
      };
    }
    return next;
  };

  const report = (label: string, event: any) => {
    const position = event.target.position();
    const x = Math.round(position.x);
    const y = Math.round(position.y);
    setLastEvent(`${label}: x=${x}, y=${y}`);
    eventHandler.dispatch("konvaDrag", { [label]: { x, y } });
  };

  const commitPosition = (label: keyof typeof initialPositions, event: any) => {
    const position = event.target.position();
    setPositions((prev) => ({
      ...prev,
      [label]: { x: position.x, y: position.y },
    }));
    report(label, event);
  };

  return (
    <KonvaStoryFrame
      testId="story-konva-draggable"
      title="Draggable Shapes (Drag & Drop)"
      description="Official Konva drag-and-drop pattern with draggable shapes, dragBoundFunc constraints, optional snapping grid and drag events."
      footer={
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span
            className="badge text-bg-light"
            data-testid="konva-drag-status"
          >
            {lastEvent}
          </span>
        </div>
      }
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
          {Array.from({ length: 11 }, (_, index) => (
            <TextKonva
              key={`guide-${index}`}
              x={24}
              y={16 + index * 27}
              text="·"
              fontSize={12}
              fill="#dee2e6"
              listening={false}
            />
          ))}
          <RectKonva
            x={positions.rect.x}
            y={positions.rect.y}
            width={size}
            height={size * 0.72}
            fill={rectFill}
            cornerRadius={10}
            stroke="#212529"
            strokeWidth={2}
            draggable
            dragBoundFunc={makeBound(0)}
            onDragStart={(event: any) => report("rect", event)}
            onDragEnd={(event: any) => commitPosition("rect", event)}
          />
          <CircleKonva
            x={positions.circle.x}
            y={positions.circle.y}
            radius={size / 2}
            fill={circleFill}
            stroke="#212529"
            strokeWidth={2}
            draggable
            dragBoundFunc={makeBound(size / 2)}
            onDragStart={(event: any) => report("circle", event)}
            onDragEnd={(event: any) => commitPosition("circle", event)}
          />
          <StarKonva
            x={positions.star.x}
            y={positions.star.y}
            numPoints={5}
            innerRadius={size * 0.22}
            outerRadius={size / 2}
            fill={starFill}
            stroke="#212529"
            strokeWidth={2}
            draggable
            dragBoundFunc={makeBound(size / 2)}
            onDragStart={(event: any) => report("star", event)}
            onDragEnd={(event: any) => commitPosition("star", event)}
          />
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
