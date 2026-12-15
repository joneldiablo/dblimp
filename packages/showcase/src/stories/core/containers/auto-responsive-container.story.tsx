import { useEffect, useRef, useState } from "react";

import { AutoResponsiveContainer } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "minWidth",
    label: "Ancho mínimo tarjeta (px)",
    type: "number",
    default: 130,
    min: 80,
    max: 320,
    step: 5,
    group: "Layout",
  },
  {
    name: "gap",
    label: "Gap (px)",
    type: "number",
    default: 8,
    min: 0,
    max: 32,
    step: 2,
    group: "Layout",
  },
  {
    name: "items",
    label: "Cantidad de tarjetas",
    type: "number",
    default: 6,
    min: 1,
    max: 12,
    step: 1,
    group: "Contenido",
  },
  {
    name: "itemPrefix",
    label: "Prefijo tarjeta",
    type: "string",
    default: "Card",
    group: "Contenido",
  },
  {
    name: "className",
    label: "Clases",
    type: "string",
    default: "auto-responsive-demo",
    group: "Estilos",
  },
];

export default function AutoResponsiveContainerStory(props: Record<string, any> = {}) {
  const {
    minWidth = 130,
    gap = 8,
    items = 6,
    itemPrefix = "Card",
    className = "auto-responsive-demo",
  } = props;
  const minWidthValue = Math.max(40, Number(minWidth) || 130);
  const gapValue = Math.max(0, Number(gap) || 0);
  const itemTotal = Math.max(1, Number(items) || 1);
  const css = `
.auto-responsive-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${minWidthValue}px, 1fr));
  gap: ${gapValue}px;
}
`;
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      setWidth(Math.round(entries[0]?.contentRect.width ?? 0));
    });
    observer.observe(element);
    setWidth(Math.round(element.getBoundingClientRect().width));
    return () => observer.disconnect();
  }, []);

  return (
    <StoryFrame
      testId="story-containers-auto-responsive-container"
      title="AutoResponsiveContainer"
      description="Wrapper ligero con id generado y className/style; el reflow real se logra con CSS grid auto-fit sensible al ancho."
    >
      <style>{css}</style>
      <div className="small mb-2">
        <span className="badge text-bg-light" data-testid="auto-responsive-width">
          ancho: {width}px
        </span>
      </div>
      <div ref={wrapperRef} data-testid="auto-responsive-measure">
        <AutoResponsiveContainer
          name="auto-responsive-demo"
          className={className}
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(auto-fit, minmax(${minWidthValue}px, 1fr))`,
            gap: gapValue,
          }}
        >
          {Array.from({ length: itemTotal }, (_, index) => (
            <div
              key={index}
              className="card p-2"
              data-testid={`auto-responsive-item-${index + 1}`}
            >
              <strong>{itemPrefix} {index + 1}</strong>
              <div className="small text-muted">minmax({minWidthValue}px, 1fr)</div>
            </div>
          ))}
        </AutoResponsiveContainer>
      </div>
    </StoryFrame>
  );
}
