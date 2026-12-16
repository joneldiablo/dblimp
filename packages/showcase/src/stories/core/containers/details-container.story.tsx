import { emitEvent } from "@dblimp/core";

import { DetailsContainer } from "@dblimp/core";
import type { StoryAttribute } from "../../../types";
import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "open",
    label: "Abierto",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Detalles del pedido",
    group: "Contenido",
  },
  {
    name: "labelClasses",
    label: "Clases del label",
    type: "string",
    default: "fw-semibold",
    group: "Estilos",
  },
  {
    name: "containerClasses",
    label: "Clases del contenido",
    type: "string",
    default: "p-2 border-top mt-1",
    group: "Estilos",
  },
  {
    name: "orderText",
    label: "Línea pedido",
    type: "string",
    default: "Pedido #1042 · estado: enviado",
    group: "Contenido",
  },
  {
    name: "summaryText",
    label: "Línea resumen",
    type: "string",
    default: "Artículos: 3 · total: $129.90",
    group: "Contenido",
  },
];

export default function DetailsContainerStory(props: Record<string, any> = {}) {
  const {
    open = false,
    label = "Detalles del pedido",
    labelClasses = "fw-semibold",
    containerClasses = "p-2 border-top mt-1",
    orderText = "Pedido #1042 · estado: enviado",
    summaryText = "Artículos: 3 · total: $129.90",
  } = props;
  return (
    <StoryFrame
      testId="story-containers-details-container"
      title="DetailsContainer"
      description="Contenedor nativo <details> con estado open controlado por evento y label/summary personalizables."
    >
      <div className="d-flex flex-wrap gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="details-open"
          onClick={() => emitEvent("update.details-demo", { open: true })}
        >
          Abrir (update)
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="details-close"
          onClick={() => emitEvent("update.details-demo", { open: false })}
        >
          Cerrar (update)
        </button>
      </div>
      <DetailsContainer
        key={`details-${open}`}
        name="details-demo"
        open={open}
        label={<span data-testid="details-label">{label}</span>}
        labelClasses={labelClasses}
        containerClasses={containerClasses}
        _props={{ "data-testid": "details-root" }}
      >
        <div data-testid="details-content" className="small">
          <div>{orderText}</div>
          <div>{summaryText}</div>
        </div>
      </DetailsContainer>
      <EventLog
        title="Evento details-demo"
        testId="details-event-log"
        events={["details-demo"]}
      />
    </StoryFrame>
  );
}
