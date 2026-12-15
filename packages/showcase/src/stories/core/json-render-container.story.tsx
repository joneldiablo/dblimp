import { useCallback, useState } from "react";

import { JsonRenderContainer, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../types";
import { StoryFrame, registerCore } from "./shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "titleA",
    label: "Título Card A",
    type: "string",
    default: "Card A",
    group: "Contenido",
  },
  {
    name: "titleB",
    label: "Título Card B",
    type: "string",
    default: "Card B",
    group: "Contenido",
  },
  {
    name: "textA",
    label: "Texto Card A",
    type: "string",
    default: "Renderizada desde view JSON.",
    group: "Contenido",
  },
  {
    name: "textB",
    label: "Texto Card B",
    type: "string",
    default: "Cambia el ancho del preview para ver el grid.",
    group: "Contenido",
  },
  {
    name: "rowClasses",
    label: "rowClasses",
    type: "string",
    default: "row g-2",
    group: "Layout",
  },
  {
    name: "colClasses",
    label: "colClasses",
    type: "json",
    default: "col-12 col-md-6",
    group: "Layout",
  },
  {
    name: "classes",
    label: "Clases del contenedor",
    type: "string",
    default: "p-3 border rounded",
    group: "Estilos",
  },
];

const buildView = (config: Record<string, any>) => ({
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
    rowClasses: config.rowClasses,
    colClasses: config.colClasses,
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
              titleA: { tag: "h4", classes: "h6", content: config.titleA },
              textA: {
                tag: "p",
                classes: "small mb-0",
                content: config.textA,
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
              titleB: { tag: "h4", classes: "h6", content: config.titleB },
              textB: {
                tag: "p",
                classes: "small mb-0",
                content: config.textB,
              },
            },
          },
        },
      },
    },
  },
});

export default function JsonRenderContainerStory(props: Record<string, any> = {}) {
  const {
    titleA = "Card A",
    titleB = "Card B",
    textA = "Renderizada desde view JSON.",
    textB = "Cambia el ancho del preview para ver el grid.",
    rowClasses = "row g-2",
    colClasses = "col-12 col-md-6",
    classes = "p-3 border rounded",
  } = props;
  const [size, setSize] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setSize(response);
  }, []);
  const view = buildView({
    titleA,
    titleB,
    textA,
    textB,
    rowClasses,
    colClasses,
  });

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
        classes={classes}
        _props={{ "data-testid": "json-render-container-root" }}
        onResize={onResize}
      />
    </StoryFrame>
  );
}
