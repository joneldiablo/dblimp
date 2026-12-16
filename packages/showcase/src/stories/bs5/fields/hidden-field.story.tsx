import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import HiddenField from "@dblimp/bs5/fields/hidden-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "name",
    label: "Nombre",
    type: "string",
    default: "bs5HiddenDemo",
    group: "General",
    description: "Nombre/id del input y del evento update.<name>.",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "secreto-123",
    group: "Datos",
  },
  {
    name: "updateValue",
    label: "Valor a actualizar",
    type: "string",
    default: "token-renovado",
    group: "Datos",
    description: "Valor enviado por el botón de actualización.",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
];

export default function HiddenFieldStory(props: Record<string, any> = {}) {
  const {
    name = "bs5HiddenDemo",
    default: defaultValue = "secreto-123",
    updateValue = "token-renovado",
    required = false,
    disabled = false,
  } = props;
  const [updates, setUpdates] = useState(0);

  const updateHidden = () => {
    eventHandler.dispatch(`update.${name}`, { value: updateValue });
    setUpdates((count) => count + 1);
  };

  return (
    <div data-testid="story-hidden-field" className="p-3">
      <HiddenField
        key={`${name}-${String(defaultValue)}`}
        name={name}
        type="hidden"
        default={defaultValue}
        required={required}
        disabled={disabled}
        _propsControl={{ "data-testid": "hidden-input" }}
      />
      <p className="small text-muted mb-2">
        HiddenField no dibuja wrapper; el input oculto conserva id{" "}
        <code>{name}</code>.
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
