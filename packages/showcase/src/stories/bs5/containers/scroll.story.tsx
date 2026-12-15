import ScrollContainer from "@dblimp/bs5/containers/scroll-container";

import type { StoryAttribute } from "../../../types";

export const attributes: StoryAttribute[] = [
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "overflow-auto border rounded p-2 bg-light",
    group: "Estilos",
  },
  {
    name: "maxHeight",
    label: "Altura máxima",
    type: "range",
    default: 140,
    min: 60,
    max: 400,
    step: 10,
    group: "Layout",
    description: "Altura máxima en píxeles del contenedor.",
  },
  {
    name: "items",
    label: "Elementos",
    type: "number",
    default: 12,
    min: 1,
    max: 50,
    group: "Contenido",
  },
  {
    name: "itemPrefix",
    label: "Prefijo de item",
    type: "string",
    default: "Elemento desplazable",
    group: "Contenido",
  },
];

export default function ScrollStory(props: Record<string, any> = {}) {
  const {
    classes = "overflow-auto border rounded p-2 bg-light",
    maxHeight = 140,
    items = 12,
    itemPrefix = "Elemento desplazable",
  } = props;
  const itemCount = Number.isFinite(Number(items))
    ? Math.max(1, Math.min(50, Number(items)))
    : 12;

  return (
    <div data-testid="story-scroll" className="p-3">
      <ScrollContainer
        name="bs5ScrollDemo"
        classes={classes}
        style={{ maxHeight: `${maxHeight}px` }}
        _props={{ "data-testid": "scroll-box" }}
      >
        <ul className="list-group list-group-flush" data-testid="scroll-list">
          {Array.from({ length: itemCount }, (_, index) => (
            <li
              key={index}
              className="list-group-item"
              data-testid={`scroll-item-${index + 1}`}
            >
              {itemPrefix} {index + 1}
            </li>
          ))}
        </ul>
      </ScrollContainer>
    </div>
  );
}
