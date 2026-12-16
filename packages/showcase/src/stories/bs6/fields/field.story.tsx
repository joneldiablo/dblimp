import { Field } from "@dblimp/bs6";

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
    default: "Name",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Type your name",
    group: "General",
  },
  {
    name: "value",
    label: "Valor inicial",
    type: "string",
    default: "",
    group: "Datos",
    description: "Valor inicial del input.",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: true,
    group: "Validación",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Name is required",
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
    name: "message",
    type: "textarea",
    default:
      "Focus, type, submit empty to validate, or send an external update.",
    group: "General",
  },
];

export default function FieldStory(props: Record<string, any> = {}) {
  const {
    label = "Name",
    placeholder = "Type your name",
    value: initialValue = "",
    required = true,
    errorMessage = "Name is required",
    disabled = false,
    readOnly = false,
    message = "Focus, type, submit empty to validate, or send an external update.",
  } = props;

  const value = useFieldValue("name", initialValue);
  useFieldPropSync("name", { value: initialValue });

  return (
    <form
      data-testid="story-field"
      className="p-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field
        name="name"
        label={label}
        placeholder={placeholder}
        default={initialValue}
        required={required}
        errorMessage={errorMessage}
        disabled={disabled}
        readOnly={readOnly}
        message={message}
        _propsControl={{ "data-testid": "field-name" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="submit"
          className="btn btn-outline theme-danger btn-sm"
          data-testid="validate-field"
        >
          Validate
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="update-field"
          onClick={() => emitUpdate("name", { value: "Grace Hopper" })}
        >
          Update value
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="reset-field"
          onClick={() => emitUpdate("name", { reset: true })}
        >
          Reset
        </button>
      </div>
      <ValuePreview testId="field-value" value={value} />
    </form>
  );
}
