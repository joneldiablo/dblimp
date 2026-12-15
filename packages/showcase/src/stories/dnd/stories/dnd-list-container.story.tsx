import { DndListContainer } from "@dblimp/dnd";

export const events = ["demoDnd"];

// Keep the same element identities across renders so DndListContainer does not
// reset the reordered state.
const items = [
  <div key="alpha" data-testid="dnd-item-alpha" className="p-2 bg-white text-dark rounded border">
    Alpha
  </div>,
  <div key="beta" data-testid="dnd-item-beta" className="p-2 bg-white text-dark rounded border">
    Beta
  </div>,
  <div key="gamma" data-testid="dnd-item-gamma" className="p-2 bg-white text-dark rounded border">
    Gamma
  </div>,
];

export default function DndListContainerStory() {
  return (
    <div data-testid="story-dnd" className="p-3">
      <h5>DndListContainer</h5>
      <p className="text-body-secondary small">
        Arrastra los elementos para reordenar. El orden emite un evento con las
        claves de los elementos.
      </p>
      <div style={{ maxWidth: 360 }}>
        <DndListContainer
          name="demoDnd"
          droppableId="demo-droppable"
          getListStyle={(isDraggingOver) => ({
            background: isDraggingOver ? "#dbeafe" : "#f1f5f9",
            padding: 8,
            borderRadius: 8,
          })}
          getItemStyle={(isDragging, draggableStyle) => ({
            userSelect: "none",
            margin: "0 0 8px 0",
            opacity: isDragging ? 0.85 : 1,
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
