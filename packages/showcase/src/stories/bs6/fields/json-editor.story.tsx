import { JsonEditorField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useSyncedState,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "value",
    type: "textarea",
    default: '{"hello":"world"}',
    group: "Datos",
    description: "Contenido JSON (texto) del editor.",
  },
  {
    name: "label",
    type: "string",
    default: "JSON document",
    group: "General",
  },
  {
    name: "message",
    type: "textarea",
    default: "Imperative wrapper placeholder; replace with the real editor.",
    group: "General",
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
  {
    name: "readOnly",
    label: "Solo lectura",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "controlClasses",
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function JsonEditorFieldStory(
  props: Record<string, any> = {}
) {
  const {
    value: valueProp = '{"hello":"world"}',
    label = "JSON document",
    message = "Imperative wrapper placeholder; replace with the real editor.",
    required = false,
    disabled = false,
    readOnly = false,
    controlClasses = "",
  } = props;
  const [value, setValue] = useSyncedState<string>(valueProp);
  useFieldPropSync("json", { value: valueProp });

  return (
    <div data-testid="story-json-editor" className="p-2">
      <JsonEditorField
        name="json"
        label={label}
        default={value}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        controlClasses={controlClasses}
        message={message}
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-json"
        onClick={() => {
          const next = `{"updated":${Date.now() % 1000}}`;
          setValue(next);
          emitUpdate("json", { value: next });
        }}
      >
        Send update
      </button>
      <p className="mt-3 mb-0 small text-body-secondary" data-testid="json-editor-value">
        Último value enviado: <code>{value}</code>
      </p>
    </div>
  );
}
