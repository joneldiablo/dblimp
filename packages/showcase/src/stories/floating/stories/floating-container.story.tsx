import { eventHandler } from "@dblimp/core";
import { FloatingContainer } from "@dblimp/floating";

export const events = ["demoFloating", "update.demoFloating"];

const dispatchOpen = (open: boolean | "toggle") =>
  eventHandler.dispatch("update.demoFloating", { open });

export default function FloatingContainerStory() {
  return (
    <div data-testid="story-floating" className="p-3">
      <h5>FloatingContainer</h5>
      <p className="text-body-secondary small">
        Abre el panel flotante y ciérralo con el botón o la tecla Escape.
      </p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="btn btn-primary"
          data-testid="floating-open"
          onClick={() => dispatchOpen(true)}
        >
          Abrir flotante
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-testid="floating-toggle"
          onClick={() => dispatchOpen("toggle")}
        >
          Toggle
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          data-testid="floating-close"
          onClick={() => dispatchOpen(false)}
        >
          Cerrar
        </button>
      </div>

      <FloatingContainer
        name="demoFloating"
        placement="bottom-start"
        classes="card shadow p-3"
        style={{ width: 280 }}
      >
        <div data-testid="floating-content">
          <h6 className="mb-1">Contenido flotante</h6>
          <p className="small mb-2">
            Renderizado por FloatingContainer cuando open === true.
          </p>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            data-testid="floating-content-close"
            onClick={() => dispatchOpen(false)}
          >
            Cerrar desde contenido
          </button>
        </div>
      </FloatingContainer>
    </div>
  );
}
