import { NoWrapField } from "@dblimp/bs6";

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
    default: "Bare input",
    group: "General",
  },
  {
    name: "value",
    label: "Valor inicial",
    type: "string",
    default: "bare value",
    group: "Datos",
  },
  {
    name: "placeholder",
    type: "string",
    default: "No outer wrapper",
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
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "This field is required",
    group: "Validación",
  },
  {
    name: "message",
    type: "textarea",
    default:
      "NoWrapField renders only label + control, without .dbl-field-root.",
    group: "General",
  },
];

export default function NoWrapFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Bare input",
    value: initialValue = "bare value",
    placeholder = "No outer wrapper",
    required = false,
    disabled = false,
    readOnly = false,
    errorMessage = "This field is required",
    message = "NoWrapField renders only label + control, without .dbl-field-root.",
  } = props;
  const value = useFieldValue("bare", initialValue);
  useFieldPropSync("bare", { value: initialValue });

  return (
    <div data-testid="story-no-wrap" className="p-2">
      <div className="border rounded p-3">
        <NoWrapField
          name="bare"
          label={label}
          placeholder={placeholder}
          default={initialValue}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          errorMessage={errorMessage}
          message={message}
          _propsControl={{ "data-testid": "nowrap-input" }}
        />
      </div>
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-nowrap"
        onClick={() => emitUpdate("bare", { value: "updated bare" })}
      >
        Update value
      </button>
      <ValuePreview testId="nowrap-value" value={value} />
    </div>
  );
}
