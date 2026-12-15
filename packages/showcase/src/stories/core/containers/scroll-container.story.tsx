import { useCallback, useState } from "react";

import { ScrollContainer, emitEvent, type ResizeResponse } from "@dblimp/core";

import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();

export default function ScrollContainerStory() {
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-scroll-container"
      title="ScrollContainer"
      description="Scroll horizontal con translate, rueda/drag, barra propia y update.<name>. El story documenta un bug de core: containerPosition/updateScroll capturan diffContentWidth=0 por useCallback([], ...), así que translate no cambia."
    >
      <div
        className="alert alert-warning small py-2"
        data-testid="scroll-bug-note"
      >
        Bug de core detectado: <code>containerPosition</code> y{" "}
        <code>updateScroll</code> usan <code>useCallback(..., [])</code> y
        capturan <code>diffContentWidth = 0</code>; el evento inicial sí
        reporta el <code>size</code> real, pero <code>update.*</code>, rueda y
        drag no mueven el translate. Se conserva el componente real y los
        controles para evidenciar el contrato de eventos.
      </div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="scroll-next"
          onClick={() =>
            emitEvent("update.scroll-demo", { percentage: 0.5 })
          }
        >
          Scroll 50%
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="scroll-reset"
          onClick={() => emitEvent("update.scroll-demo", { percentage: 0 })}
        >
          Reset
        </button>
        <span className="badge text-bg-light" data-testid="scroll-breakpoint">
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="scroll-width">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <ScrollContainer
        name="scroll-demo"
        fullWidth
        onResize={onResize}
        classes="border rounded p-2"
        _props={{ "data-testid": "scroll-container-root" }}
      >
        <div
          className="d-flex gap-3"
          style={{ width: 1800 }}
          data-testid="scroll-track"
        >
          {Array.from({ length: 7 }, (_, index) => (
            <div
              key={index}
              className="card p-3"
              style={{ minWidth: 220 }}
              data-testid={`scroll-card-${index + 1}`}
            >
              <strong>Tarjeta {index + 1}</strong>
              <div className="small text-muted">
                Contenido ancho para forzar overflow horizontal.
              </div>
            </div>
          ))}
        </div>
      </ScrollContainer>
      <EventLog
        title="Eventos scroll-demo"
        testId="scroll-event-log"
        events={["scroll-demo"]}
      />
    </StoryFrame>
  );
}
