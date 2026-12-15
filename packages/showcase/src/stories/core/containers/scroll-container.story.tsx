import { useCallback, useState } from "react";

import { ScrollContainer, emitEvent, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "cards",
    label: "Cantidad de tarjetas",
    type: "number",
    default: 7,
    min: 1,
    max: 12,
    step: 1,
    group: "Contenido",
  },
  {
    name: "itemPrefix",
    label: "Prefijo de tarjeta",
    type: "string",
    default: "Tarjeta",
    group: "Contenido",
  },
  {
    name: "cardText",
    label: "Texto de tarjeta",
    type: "string",
    default: "Contenido ancho para forzar overflow horizontal.",
    group: "Contenido",
  },
  {
    name: "trackWidth",
    label: "Ancho del track (px)",
    type: "number",
    default: 1800,
    min: 600,
    max: 4000,
    step: 50,
    group: "Layout",
  },
  {
    name: "cardMinWidth",
    label: "Ancho mínimo tarjeta (px)",
    type: "number",
    default: 220,
    min: 120,
    max: 400,
    step: 10,
    group: "Layout",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Layout",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "border rounded p-2",
    group: "Estilos",
  },
];

export default function ScrollContainerStory(props: Record<string, any> = {}) {
  const {
    cards = 7,
    itemPrefix = "Tarjeta",
    cardText = "Contenido ancho para forzar overflow horizontal.",
    trackWidth = 1800,
    cardMinWidth = 220,
    fullWidth = true,
    classes = "border rounded p-2",
  } = props;
  const cardTotal = Math.max(1, Number(cards) || 1);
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
        fullWidth={fullWidth}
        onResize={onResize}
        classes={classes}
        _props={{ "data-testid": "scroll-container-root" }}
      >
        <div
          className="d-flex gap-3"
          style={{ width: Number(trackWidth) || 1800 }}
          data-testid="scroll-track"
        >
          {Array.from({ length: cardTotal }, (_, index) => (
            <div
              key={index}
              className="card p-3"
              style={{ minWidth: Number(cardMinWidth) || 220 }}
              data-testid={`scroll-card-${index + 1}`}
            >
              <strong>{itemPrefix} {index + 1}</strong>
              <div className="small text-muted">{cardText}</div>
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
