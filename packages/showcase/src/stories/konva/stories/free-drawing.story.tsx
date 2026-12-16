import { useRef, useState } from "react";

import { konvaComponents } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";
import { KonvaStoryFrame } from "./_kit";

const { StageKonva, LayerKonva, RectKonva, LineKonva, TextKonva } =
  konvaComponents;

interface DrawnLine {
  points: number[];
  color: string;
  width: number;
}

export const attributes: StoryAttribute[] = [
  {
    name: "width",
    label: "Canvas width",
    type: "number",
    default: 600,
    min: 360,
    max: 900,
    step: 20,
    group: "Canvas",
  },
  {
    name: "height",
    label: "Canvas height",
    type: "number",
    default: 360,
    min: 240,
    max: 600,
    step: 20,
    group: "Canvas",
  },
  {
    name: "brushColor",
    label: "Brush color",
    type: "color",
    default: "#0d6efd",
    group: "Brush",
  },
  {
    name: "brushSize",
    label: "Brush size",
    type: "range",
    default: 6,
    min: 1,
    max: 30,
    step: 1,
    group: "Brush",
  },
  {
    name: "tension",
    label: "Line smoothing (tension)",
    type: "range",
    default: 0.4,
    min: 0,
    max: 1,
    step: 0.1,
    group: "Brush",
  },
  {
    name: "backgroundColor",
    label: "Canvas background",
    type: "color",
    default: "#ffffff",
    group: "Canvas",
  },
];

export default function FreeDrawingStory(props: Record<string, any> = {}) {
  const {
    width = 600,
    height = 360,
    brushColor = "#0d6efd",
    brushSize = 6,
    tension = 0.4,
    backgroundColor = "#ffffff",
  } = props;
  const strokeWidth = Math.max(1, Math.min(30, Number(brushSize) || 6));
  const lineTension = Math.min(1, Math.max(0, Number(tension) || 0));
  const [lines, setLines] = useState<DrawnLine[]>([]);
  const drawingRef = useRef(false);

  const getPointer = (event: any) => {
    const stage = event.target.getStage();
    const pointer = stage?.getPointerPosition();
    if (!pointer) return null;
    return [Math.round(pointer.x), Math.round(pointer.y)];
  };

  const handleDown = (event: any) => {
    const point = getPointer(event);
    if (!point) return;
    drawingRef.current = true;
    setLines((current) => [
      ...current,
      { points: point, color: brushColor, width: strokeWidth },
    ]);
  };

  const handleMove = (event: any) => {
    if (!drawingRef.current) return;
    const point = getPointer(event);
    if (!point) return;
    setLines((current) => {
      if (!current.length) return current;
      const last = current[current.length - 1];
      return [
        ...current.slice(0, -1),
        { ...last, points: [...last.points, ...point] },
      ];
    });
  };

  const handleUp = () => {
    drawingRef.current = false;
  };

  const clear = () => {
    drawingRef.current = false;
    setLines([]);
  };

  return (
    <KonvaStoryFrame
      testId="story-konva-free-drawing"
      title="Free Drawing"
      description="Official Konva free-drawing pattern: pointer events add points to a Line with tension smoothing, configurable brush color/size and clear action."
      footer={
        <div className="d-flex flex-wrap align-items-center gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="konva-free-clear"
            onClick={clear}
          >
            Clear drawing
          </button>
          <span className="badge text-bg-light" data-testid="konva-free-count">
            {lines.length} stroke{lines.length === 1 ? "" : "s"}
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
            fill={backgroundColor}
            onMouseDown={handleDown}
            onMouseMove={handleMove}
            onMouseUp={handleUp}
            onMouseLeave={handleUp}
            onTouchStart={handleDown}
            onTouchMove={handleMove}
            onTouchEnd={handleUp}
          />
          {lines.map((line, index) => (
            <LineKonva
              key={index}
              points={line.points}
              stroke={line.color}
              strokeWidth={line.width}
              tension={lineTension}
              lineCap="round"
              lineJoin="round"
              listening={false}
            />
          ))}
          {lines.length === 0 ? (
            <TextKonva
              x={20}
              y={20}
              text="Draw here with the mouse or touch…"
              fontSize={15}
              fill="#adb5bd"
              listening={false}
            />
          ) : null}
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
