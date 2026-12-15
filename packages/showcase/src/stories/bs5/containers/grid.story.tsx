import GridContainer from "@dblimp/bs5/containers/grid-container";

import type { StoryAttribute } from "../../../types";

const DEFAULT_ITEMS = ["Columna 1", "Columna 2", "Columna 3"];

export const attributes: StoryAttribute[] = [
  {
    name: "rowClasses",
    label: "Clases fila",
    type: "string",
    default: "row g-2",
    group: "Estilos",
  },
  {
    name: "colClasses",
    label: "Clases columna",
    type: "string",
    default: "col-12 col-md-4",
    group: "Estilos",
  },
  {
    name: "items",
    label: "Columnas",
    type: "json",
    default: DEFAULT_ITEMS,
    group: "Contenido",
    description: "Array de etiquetas o strings para cada columna.",
  },
];

export default function GridStory(props: Record<string, any> = {}) {
  const {
    rowClasses = "row g-2",
    colClasses = "col-12 col-md-4",
    items = DEFAULT_ITEMS,
  } = props;
  const list = Array.isArray(items) && items.length ? items : DEFAULT_ITEMS;
  return (
    <div data-testid="story-grid" className="p-3">
      <GridContainer
        name="bs5GridDemo"
        rowClasses={rowClasses}
        colClasses={colClasses}
        _props={{ "data-testid": "grid-box" }}
      >
        {list.map((item: any, index: number) => (
          <div
            className="p-3 border rounded bg-light"
            data-testid={`grid-item-${index + 1}`}
            key={index}
          >
            {typeof item === "object" && item !== null
              ? String(item.label ?? JSON.stringify(item))
              : String(item)}
          </div>
        ))}
      </GridContainer>
    </div>
  );
}
