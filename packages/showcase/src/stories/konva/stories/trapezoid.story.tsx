import { useEffect, useRef } from "react";

import { eventHandler } from "@dblimp/core";
import { Trapezoid } from "@dblimp/konva";

export const events = ["trapezoid"];

export default function TrapezoidStory() {
  const ref = useRef<Trapezoid | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      ref.current?.onChange({ sideA: 180, sideB: 90, high: 80 });
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div data-testid="story-konva" className="p-3">
      <h5>Trapezoid</h5>
      <div className="border rounded p-2">
        <Trapezoid
          ref={ref}
          sideA={180}
          sideB={90}
          high={80}
          onChange={(points) => eventHandler.dispatch("trapezoid", { points })}
        />
      </div>
    </div>
  );
}
