import { JsonEditorField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const DEFAULT_JSON = `{
  "hello": "world",
  "items": [1, 2, 3]
}`;

export const attributes: StoryAttribute[] = [
  {
    name: "value",
    type: "textarea",
    default: DEFAULT_JSON,
    group: "Datos",
    description: "Contenido JSON inicial (texto o esquema serializado).",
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
    default:
      "Editor JSON nativo: validación en vivo, Formatear/Minificar y eventos change/update/invalid.",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: '{"key": "value"}',
    group: "General",
  },
  {
    name: "errorMessage",
    type: "string",
    default: "El contenido no es un JSON válido",
    group: "Validación",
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
    name: "rows",
    type: "number",
    default: 9,
    min: 4,
    max: 24,
    step: 1,
    group: "Estilos",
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
    value: valueProp = DEFAULT_JSON,
    label = "JSON document",
    message = "Editor JSON nativo: validación en vivo, Formatear/Minificar y eventos change/update/invalid.",
    placeholder = '{"key": "value"}',
    errorMessage = "El contenido no es un JSON válido",
    required = false,
    disabled = false,
    readOnly = false,
    rows = 9,
    controlClasses = "",
  } = props;
  const currentValue = useFieldValue<unknown>("json", valueProp);
  useFieldPropSync("json", { value: valueProp });

  return (
    <div data-testid="story-json-editor" className="p-2">
      <JsonEditorField
        name="json"
        label={label}
        default={valueProp}
        placeholder={placeholder}
        errorMessage={errorMessage}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        rows={rows}
        controlClasses={controlClasses}
        message={message}
        _propsControl={{ "data-testid": "json-editor-input" }}
      />
      <button
        type="button"
        className="btn btn-sm btn-outline theme-secondary mt-3"
        data-testid="update-json"
        onClick={() => {
          const next = { updated: Date.now() % 1000 };
          emitUpdate("json", { value: next });
        }}
      >
        Send update
      </button>
      <ValuePreview
        testId="json-editor-value"
        label="Valor actual"
        value={currentValue}
      />
    </div>
  );
}
