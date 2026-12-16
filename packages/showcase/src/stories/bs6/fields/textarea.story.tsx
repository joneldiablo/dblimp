import { TextareaField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Notes",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Write a short note",
    group: "General",
  },
  {
    name: "value",
    label: "Valor inicial",
    type: "string",
    default: "Hello from TextareaField",
    group: "Datos",
  },
  {
    name: "rows",
    type: "range",
    default: 4,
    min: 1,
    max: 12,
    step: 1,
    group: "Layout",
    description: "Número de filas visibles del textarea.",
  },
  {
    name: "cols",
    type: "number",
    default: 40,
    min: 10,
    max: 120,
    step: 1,
    group: "Layout",
    description: "Número de columnas del textarea.",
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
    name: "message",
    type: "textarea",
    default: "TextareaField composes the shared field template.",
    group: "General",
  },
];

export default function TextareaFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "Notes",
    placeholder = "Write a short note",
    value: initialValue = "Hello from TextareaField",
    rows = 4,
    cols = 40,
    required = false,
    disabled = false,
    message = "TextareaField composes the shared field template.",
  } = props;
  const value = useFieldValue("notes", initialValue);
  useFieldPropSync("notes", { value: initialValue });

  return (
    <div data-testid="story-textarea" className="p-2">
      <TextareaField
        name="notes"
        label={label}
        placeholder={placeholder}
        rows={rows}
        cols={cols}
        default={initialValue}
        required={required}
        disabled={disabled}
        message={message}
        _propsControl={{ "data-testid": "textarea-notes" }}
      />
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-textarea"
        onClick={() => emitUpdate("notes", { value: "Updated from outside" })}
      >
        Update value
      </button>
      <ValuePreview testId="textarea-value" value={value} />
    </div>
  );
}
