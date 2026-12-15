import { useEffect, useRef } from "react";

import { eventHandler } from "@dblimp/core";
import { Trapezoid } from "@dblimp/konva";

import type { StoryAttribute } from "../../../types";

export const events = ["trapezoid"];

export const attributes: StoryAttribute[] = [
  {
    name: "sideA",
    label: "Lower base (sideA)",
    type: "number",
    default: 180,
    min: 1,
    group: "Dimensions",
  },
  {
    name: "sideB",
    label: "Upper base (sideB)",
    type: "number",
    default: 90,
    min: 1,
    group: "Dimensions",
  },
  {
    name: "high",
    label: "Height (high)",
    type: "number",
    default: 80,
    min: 1,
    group: "Dimensions",
  },
  {
    name: "classes",
    label: "Classes",
    type: "string",
    default: "",
    group: "Styles",
    description: "CSS classes applied to the Trapezoid component.",
  },
];

export default function TrapezoidStory(props: Record<string, any> = {}) {
  const {
    sideA = 180,
    sideB = 90,
    high = 80,
    classes = "",
  } = props;
  const ref = useRef<Trapezoid | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      ref.current?.onChange({ sideA, sideB, high });
    }, 80);
    return () => clearTimeout(timer);
  }, [sideA, sideB, high]);

  return (
    <div data-testid="story-konva" className="p-3">
      <h5>Trapezoid</h5>
      <div className="border rounded p-2">
        <Trapezoid
          ref={ref}
          sideA={sideA}
          sideB={sideB}
          high={high}
          className={classes}
          onChange={(points) => eventHandler.dispatch("trapezoid", { points })}
        />
      </div>
    </div>
  );
}
