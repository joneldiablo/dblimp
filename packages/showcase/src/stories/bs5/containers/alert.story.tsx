import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import AlertContainer from "@dblimp/bs5/containers/alert-container/alert-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function AlertStory() {
  const [visible, setVisible] = useState(true);

  const onWrapperClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest(".btn-close")) {
      setVisible(false);
      eventHandler.dispatch("bs5AlertClosed", { bs5AlertDemo: "closed" });
    }
  };

  return (
    <div data-testid="story-alert" className="p-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="alert-show"
          onClick={() => setVisible(true)}
        >
          Mostrar alerta
        </button>
        <span className="small text-muted" data-testid="alert-state">
          {visible ? "visible" : "dismissed"}
        </span>
      </div>
      <div onClick={onWrapperClick}>
        {visible && (
          <AlertContainer
            name="bs5AlertDemo"
            label="Actualización disponible"
            content="Hay una nueva versión del panel lista para instalar."
            icon="info"
            color="primary"
            showClose
            classes={{
              ".": "",
              label: "mb-0",
              icon: "",
              description: "",
              close: "",
            }}
            _props={{ "data-testid": "alert-box" }}
          />
        )}
      </div>
    </div>
  );
}
