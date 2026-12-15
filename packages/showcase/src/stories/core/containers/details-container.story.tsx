import { emitEvent } from "@dblimp/core";

import { DetailsContainer } from "@dblimp/core";
import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();

export default function DetailsContainerStory() {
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
        name="details-demo"
        label={<span data-testid="details-label">Detalles del pedido</span>}
        labelClasses="fw-semibold"
        containerClasses="p-2 border-top mt-1"
        _props={{ "data-testid": "details-root" }}
      >
        <div data-testid="details-content" className="small">
          <div>Pedido #1042 · estado: enviado</div>
          <div>Artículos: 3 · total: $129.90</div>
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
