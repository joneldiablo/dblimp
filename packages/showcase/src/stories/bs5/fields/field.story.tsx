import FieldComp from "@dblimp/bs5/fields/field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Nombre",
    group: "General",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Ej. Ada Lovelace",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "Ada Lovelace",
    group: "Datos",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "text",
    options: [
      { label: "Text", value: "text" },
      { label: "Email", value: "email" },
      { label: "Password", value: "password" },
      { label: "Number", value: "number" },
      { label: "Date", value: "date" },
      { label: "Search", value: "search" },
    ],
    group: "General",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: true,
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
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "El nombre es obligatorio",
    group: "Validación",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default:
      "change se emite a los 300 ms; focus e invalid aparecen en el event log.",
    group: "General",
  },
];

export default function FieldStory(props: Record<string, any> = {}) {
  const {
    label = "Nombre",
    placeholder = "Ej. Ada Lovelace",
    default: defaultValue = "Ada Lovelace",
    type = "text",
    required = true,
    disabled = false,
    errorMessage = "El nombre es obligatorio",
    message = "change se emite a los 300 ms; focus e invalid aparecen en el event log.",
  } = props;
  return (
    <div data-testid="story-field" className="p-3">
      <form
        className="col-12 col-md-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <FieldComp
          key={`${String(defaultValue)}-${type}`}
          name="bs5FieldDemo"
          type={type}
          label={label}
          placeholder={placeholder}
          default={defaultValue}
          required={required}
          disabled={disabled}
          errorMessage={errorMessage}
          message={message}
          _propsControl={{ "data-testid": "field-input" }}
        />
        <button
          type="submit"
          className="btn btn-sm btn-outline-secondary"
          data-testid="field-submit"
        >
          Validar
        </button>
      </form>
    </div>
  );
}
