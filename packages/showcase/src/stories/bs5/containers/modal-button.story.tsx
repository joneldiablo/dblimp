import { useEffect, useState } from "react";

import { eventHandler } from "@dblimp/core";
import ModalButtonContainer from "@dblimp/bs5/containers/modal-button-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "target",
    label: "Target",
    type: "string",
    default: "bs5ModalTarget",
    group: "Comportamiento",
    description: "Nombre del modal que recibe update.<target> { open: true }.",
  },
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Disparar apertura modal",
    group: "Contenido",
  },
  {
    name: "buttonClasses",
    label: "Clases botón",
    type: "string",
    default: "btn btn-primary",
    group: "Estilos",
  },
];

export default function ModalButtonStory(props: Record<string, any> = {}) {
  const {
    target = "bs5ModalTarget",
    label = "Disparar apertura modal",
    buttonClasses = "btn btn-primary",
  } = props;
  const [signal, setSignal] = useState("idle");

  useEffect(() => {
    const owner = "story-modal-button";
    const handler = (data: unknown) => setSignal(JSON.stringify(data));
    const eventName = `update.${target}`;
    eventHandler.subscribe(eventName, handler, owner);
    return () => eventHandler.unsubscribe(eventName, owner);
  }, [target]);

  return (
    <div data-testid="story-modal-button" className="p-3">
      <ModalButtonContainer
        name="bs5ModalButtonDemo"
        target={target}
        buttonClasses={buttonClasses}
        _props={{ "data-testid": "modal-button-host" }}
      >
        <span data-testid="modal-button">{label}</span>
      </ModalButtonContainer>
      <p className="mt-3 mb-0 small text-muted">
        Último evento recibido:{" "}
        <code data-testid="modal-button-signal">{signal}</code>
      </p>
    </div>
  );
}
