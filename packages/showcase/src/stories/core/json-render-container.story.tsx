import { useCallback, useState } from "react";

import { JsonRenderContainer, type ResizeResponse } from "@dblimp/core";

import { StoryFrame, registerCore } from "./shared";

registerCore();

const view = {
  intro: {
    name: "jrcIntro",
    tag: "h3",
    classes: "h5",
    content: "JsonRenderContainer",
  },
  description: {
    tag: "p",
    classes: "text-muted small",
    content:
      "Container responsive que resuelve una vista JSON con JsonRender y expone breakpoint/width en onResize.",
  },
  grid: {
    name: "jrcGrid",
    component: "GridContainer",
    rowClasses: "row g-2",
    colClasses: "col-12 col-md-6",
    content: {
      cardA: {
        name: "jrcCardA",
        tag: "div",
        classes: "card h-100",
        content: {
          bodyA: {
            tag: "div",
            classes: "card-body",
            content: {
              titleA: { tag: "h4", classes: "h6", content: "Card A" },
              textA: {
                tag: "p",
                classes: "small mb-0",
                content: "Renderizada desde view JSON.",
              },
            },
          },
        },
      },
      cardB: {
        name: "jrcCardB",
        tag: "div",
        classes: "card h-100",
        content: {
          bodyB: {
            tag: "div",
            classes: "card-body",
            content: {
              titleB: { tag: "h4", classes: "h6", content: "Card B" },
              textB: {
                tag: "p",
                classes: "small mb-0",
                content: "Cambia el ancho del preview para ver el grid.",
              },
            },
          },
        },
      },
    },
  },
};

export default function JsonRenderContainerStory() {
  const [size, setSize] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setSize(response);
  }, []);

  return (
    <StoryFrame
      testId="story-json-render-container"
      title="JsonRenderContainer"
      description="Container + JsonRender en un solo componente; el breakpoint se recalcula con ResizeSensor."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span
          className="badge text-bg-light"
          data-testid="jrc-size-info"
        >
          width: {size?.width ?? "…"} · height: {size?.height ?? "…"}
        </span>
        <span
          className="badge text-bg-primary"
          data-testid="jrc-breakpoint"
        >
          breakpoint: {size?.breakpoint ?? "…"}
        </span>
        <span
          className="badge text-bg-secondary"
          data-testid="jrc-orientation"
        >
          orientation: {size?.orientation ?? "…"}
        </span>
      </div>
      <JsonRenderContainer
        name="json-render-container-demo"
        view={view}
        classes="p-3 border rounded"
        _props={{ "data-testid": "json-render-container-root" }}
        onResize={onResize}
      />
    </StoryFrame>
  );
}
