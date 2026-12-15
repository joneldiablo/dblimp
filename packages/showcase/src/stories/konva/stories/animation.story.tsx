import { useEffect, useRef } from "react";
import Konva from "konva";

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
    default: 340,
    min: 240,
    max: 540,
    step: 20,
    group: "Stage",
  },
  {
    name: "speed",
    label: "Animation speed",
    type: "range",
    default: 1,
    min: 0.2,
    max: 3,
    step: 0.1,
    group: "Animation",
  },
  {
    name: "orbitRadius",
    label: "Orbit radius",
    type: "range",
    default: 110,
    min: 50,
    max: 150,
    step: 5,
    group: "Animation",
  },
  {
    name: "orbitFill",
    label: "Planet fill",
    type: "color",
    default: "#0d6efd",
    group: "Colors",
  },
  {
    name: "satelliteFill",
    label: "Satellite fill",
    type: "color",
    default: "#fd7e14",
    group: "Colors",
  },
  {
    name: "playing",
    label: "Playing",
    type: "boolean",
    default: true,
    group: "Animation",
  },
];

export default function AnimationStory(props: Record<string, any> = {}) {
  const {
    width = 600,
    height = 340,
    speed = 1,
    orbitRadius = 110,
    orbitFill = "#0d6efd",
    satelliteFill = "#fd7e14",
    playing = true,
  } = props;
  const layerRef = useRef<any>(null);
  const planetRef = useRef<any>(null);
  const satelliteRef = useRef<any>(null);
  const starRef = useRef<any>(null);
  const radius = Math.max(50, Math.min(150, Number(orbitRadius) || 110));
  const rate = Math.max(0.2, Math.min(3, Number(speed) || 1));

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !playing) return;
    const animation = new Konva.Animation((frame) => {
      const time = (frame?.time ?? 0) / 1000;
      const angle = time * rate;
      const cx = width / 2;
      const cy = height / 2;
      planetRef.current?.position({
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      });
      satelliteRef.current?.position({
        x: cx + Math.cos(-angle * 2.1) * (radius * 0.55),
        y: cy + Math.sin(-angle * 2.1) * (radius * 0.55),
      });
      const pulse = 1 + Math.sin(time * 4) * 0.1;
      starRef.current?.scale({ x: pulse, y: pulse });
    }, layer);
    animation.start();
    return () => {
      animation.stop();
    };
  }, [playing, rate, radius, width, height]);

  const cx = width / 2;
  const cy = height / 2;

  return (
    <KonvaStoryFrame
      testId="story-konva-animation"
      title="Animation (Konva.Animation)"
      description="Official Konva animation pattern using Konva.Animation on a Layer: orbiting planet, satellite and pulsing star."
    >
      <StageKonva width={width} height={height}>
        <LayerKonva ref={layerRef}>
          <RectKonva
            x={0}
            y={0}
            width={width}
            height={height}
            fill="#0b1220"
            listening={false}
          />
          <CircleKonva
            x={cx}
            y={cy}
            radius={38}
            fill="#ffc107"
            shadowColor="#ffc107"
            shadowBlur={24}
          />
          <CircleKonva
            x={cx}
            y={cy}
            radius={radius}
            stroke="#334155"
            strokeWidth={1}
            dash={[4, 6]}
            listening={false}
          />
          <CircleKonva
            x={cx}
            y={cy}
            radius={radius * 0.55}
            stroke="#334155"
            strokeWidth={1}
            dash={[3, 5]}
            listening={false}
          />
          <StarKonva
            ref={starRef}
            x={cx + radius * 0.55}
            y={cy - radius * 0.55}
            numPoints={5}
            innerRadius={9}
            outerRadius={20}
            fill="#e83e8c"
          />
          <CircleKonva
            ref={planetRef}
            x={cx + radius}
            y={cy}
            radius={24}
            fill={orbitFill}
            stroke="#ffffff"
            strokeWidth={1}
          />
          <CircleKonva
            ref={satelliteRef}
            x={cx + radius * 0.55}
            y={cy}
            radius={13}
            fill={satelliteFill}
          />
          <TextKonva
            x={16}
            y={14}
            text={`Konva.Animation · speed ${rate}x · radius ${radius}px`}
            fontSize={13}
            fill="#cbd5e1"
          />
        </LayerKonva>
      </StageKonva>
    </KonvaStoryFrame>
  );
}
