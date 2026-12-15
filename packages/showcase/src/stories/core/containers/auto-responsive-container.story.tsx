import { useEffect, useRef, useState } from "react";

import { AutoResponsiveContainer } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

const css = `
.auto-responsive-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 8px;
}
`;

export default function AutoResponsiveContainerStory() {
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
        <AutoResponsiveContainer name="auto-responsive-demo" className="auto-responsive-demo">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="card p-2"
              data-testid={`auto-responsive-item-${index + 1}`}
            >
              <strong>Card {index + 1}</strong>
              <div className="small text-muted">minmax(130px, 1fr)</div>
            </div>
          ))}
        </AutoResponsiveContainer>
      </div>
    </StoryFrame>
  );
}
