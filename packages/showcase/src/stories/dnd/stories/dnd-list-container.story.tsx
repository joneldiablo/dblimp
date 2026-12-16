import { useMemo } from "react";

import { DndListContainer } from "@dblimp/dnd";

import type { StoryAttribute } from "../../../types";

export const events = ["demoDnd"];

const DEFAULT_ITEMS = [
  {
    id: "alpha",
    label: "Alpha",
    classes: "p-2 bg-white text-dark rounded border",
  },
  {
    id: "beta",
    label: "Beta",
    classes: "p-2 bg-white text-dark rounded border",
  },
  {
    id: "gamma",
    label: "Gamma",
    classes: "p-2 bg-white text-dark rounded border",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "items",
    label: "Elementos",
    type: "json",
    default: DEFAULT_ITEMS,
    group: "Datos",
    description: "Lista JSON de elementos { id, label, classes }.",
  },
  {
    name: "droppableId",
    label: "droppableId",
    type: "string",
    default: "demo-droppable",
    group: "DnD",
  },
  {
    name: "listBackground",
    label: "Fondo lista",
    type: "color",
    default: "#f1f5f9",
    group: "Estilos",
  },
  {
    name: "listActiveBackground",
    label: "Fondo lista activa",
    type: "color",
    default: "#dbeafe",
    group: "Estilos",
  },
  {
    name: "listPadding",
    label: "Padding lista",
    type: "range",
    default: 8,
    min: 0,
    max: 32,
    step: 1,
    group: "Estilos",
  },
  {
    name: "itemGap",
    label: "Separación elementos",
    type: "number",
    default: 8,
    min: 0,
    group: "Estilos",
  },
  {
    name: "draggingOpacity",
    label: "Opacidad al arrastrar",
    type: "range",
    default: 0.85,
    min: 0.1,
    max: 1,
    step: 0.05,
    group: "Estilos",
  },
  {
    name: "maxWidth",
    label: "Ancho máximo",
    type: "number",
    default: 360,
    group: "Estilos",
  },
];

export default function DndListContainerStory(
  props: Record<string, any> = {}
) {
  const {
    items: itemsProp = DEFAULT_ITEMS,
    droppableId = "demo-droppable",
    listBackground = "#f1f5f9",
    listActiveBackground = "#dbeafe",
    listPadding = 8,
    itemGap = 8,
    draggingOpacity = 0.85,
    maxWidth = 360,
  } = props;
  const safeItems = Array.isArray(itemsProp) && itemsProp.length
    ? itemsProp
    : DEFAULT_ITEMS;
  const itemsKey = JSON.stringify(safeItems);

  // Keep the same element identities across renders so DndListContainer does
  // not reset the reordered state unless the items JSON actually changes.
  const items = useMemo(
    () =>
      safeItems.map((item: any, index: number) => {
        const id = item?.id ?? index;
        return (
          <div
            key={id}
            data-testid={`dnd-item-${id}`}
            className={
              item?.classes || "p-2 bg-white text-dark rounded border"
            }
          >
            {item?.label ?? String(id)}
          </div>
        );
      }),
    [itemsKey]
  );

  return (
    <div data-testid="story-dnd" className="p-3">
      <h5>DndListContainer</h5>
      <p className="text-body-secondary small">
        Arrastra los elementos para reordenar. El orden emite un evento con las
        claves de los elementos.
      </p>
      <div style={{ maxWidth }}>
        <DndListContainer
          name="demoDnd"
          droppableId={droppableId}
          getListStyle={(isDraggingOver) => ({
            background: isDraggingOver ? listActiveBackground : listBackground,
            padding: listPadding,
            borderRadius: 8,
          })}
          getItemStyle={(isDragging, draggableStyle) => ({
            userSelect: "none",
            margin: `0 0 ${itemGap}px 0`,
            opacity: isDragging ? draggingOpacity : 1,
            ...draggableStyle,
          })}
        >
          {items}
        </DndListContainer>
      </div>
      <p className="small text-body-secondary mt-3 mb-0">
        Nota: react-beautiful-dnd puede mostrar advertencias con StrictMode o
        React 19; el montaje del showcase funciona sin StrictMode.
      </p>
    </div>
  );
}
