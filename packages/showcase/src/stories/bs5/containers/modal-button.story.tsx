import { useEffect, useState } from "react";

import { eventHandler } from "@dblimp/core";
import ModalButtonContainer from "@dblimp/bs5/containers/modal-button-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function ModalButtonStory() {
  const [signal, setSignal] = useState("idle");

  useEffect(() => {
    const owner = "story-modal-button";
    const handler = (data: unknown) => setSignal(JSON.stringify(data));
    eventHandler.subscribe("update.bs5ModalTarget", handler, owner);
    return () => eventHandler.unsubscribe("update.bs5ModalTarget", owner);
  }, []);

  return (
    <div data-testid="story-modal-button" className="p-3">
      <ModalButtonContainer
        name="bs5ModalButtonDemo"
        target="bs5ModalTarget"
        buttonClasses="btn btn-primary"
        _props={{ "data-testid": "modal-button-host" }}
      >
        <span data-testid="modal-button">Disparar apertura modal</span>
      </ModalButtonContainer>
      <p className="mt-3 mb-0 small text-muted">
        Último evento recibido:{" "}
        <code data-testid="modal-button-signal">{signal}</code>
      </p>
    </div>
  );
}
