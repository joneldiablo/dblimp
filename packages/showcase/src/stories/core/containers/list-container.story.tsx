import { useCallback, useState } from "react";

import { ListContainer, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "tag",
    label: "Tag",
    type: "select",
    default: "ul",
    options: [
      { label: "ul", value: "ul" },
      { label: "ol", value: "ol" },
      { label: "div", value: "div" },
    ],
    group: "Layout",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Layout",
  },
  { name: "fluid", label: "Fluid", type: "boolean", default: true, group: "Layout" },
  {
    name: "liClasses",
    label: "Clases de li",
    type: "string",
    default: "list-group-item",
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases del contenedor",
    type: "string",
    default: "list-group p-0 border rounded",
    group: "Estilos",
  },
  {
    name: "itemCount",
    label: "Cantidad de items",
    type: "number",
    default: 3,
    min: 1,
    max: 8,
    step: 1,
    group: "Contenido",
  },
  {
    name: "itemPrefix",
    label: "Prefijo de items",
    type: "string",
    default: "Elemento",
    group: "Contenido",
  },
];

export default function ListContainerStory(props: Record<string, any> = {}) {
  const {
    tag = "ul",
    fullWidth = true,
    fluid = true,
    liClasses = "list-group-item",
    classes = "list-group p-0 border rounded",
    itemCount = 3,
    itemPrefix = "Elemento",
  } = props;
  const itemTotal = Math.max(1, Number(itemCount) || 1);
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-list-container"
      title="ListContainer"
      description="ListContainer extiende Container y envuelve cada hijo en un <li> con clases even/odd y liClasses."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span className="badge text-bg-light" data-testid="list-breakpoint">
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="list-size">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <ListContainer
        name="list-demo"
        tag={tag}
        fullWidth={fullWidth}
        fluid={fluid}
        liClasses={liClasses}
        onResize={onResize}
        classes={classes}
        _props={{ "data-testid": "list-container-root" }}
      >
        {Array.from({ length: itemTotal }, (_, index) => (
          <span key={index} data-testid={`list-item-${index + 1}`}>
            {itemPrefix} {index + 1} ({index % 2 === 0 ? "odd" : "even"})
          </span>
        ))}
      </ListContainer>
    </StoryFrame>
  );
}
