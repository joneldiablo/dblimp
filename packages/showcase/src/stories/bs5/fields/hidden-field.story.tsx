import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import HiddenField from "@dblimp/bs5/fields/hidden-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function HiddenFieldStory() {
  const [updates, setUpdates] = useState(0);

  const updateHidden = () => {
    eventHandler.dispatch("update.bs5HiddenDemo", { value: "token-renovado" });
    setUpdates((count) => count + 1);
  };

  return (
    <div data-testid="story-hidden-field" className="p-3">
      <HiddenField
        name="bs5HiddenDemo"
        type="hidden"
        default="secreto-123"
        _propsControl={{ "data-testid": "hidden-input" }}
      />
      <p className="small text-muted mb-2">
        HiddenField no dibuja wrapper; el input oculto conserva id{" "}
        <code>bs5HiddenDemo</code>.
      </p>
      <button
        type="button"
        className="btn btn-sm btn-outline-primary"
        data-testid="hidden-update"
        onClick={updateHidden}
      >
        Actualizar valor oculto
      </button>
      <p className="mt-2 mb-0 small text-muted">
        Actualizaciones enviadas:{" "}
        <strong data-testid="hidden-updates">{updates}</strong>
      </p>
    </div>
  );
}
