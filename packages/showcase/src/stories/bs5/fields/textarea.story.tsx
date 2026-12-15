import TextareaFieldComp from "@dblimp/bs5/fields/textarea-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Descripción",
    group: "General",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Escribe una descripción",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "textarea",
    default: "Descripción inicial",
    group: "Datos",
  },
  {
    name: "rows",
    label: "Filas",
    type: "number",
    default: 3,
    min: 1,
    max: 20,
    group: "Layout",
  },
  {
    name: "cols",
    label: "Columnas",
    type: "number",
    default: 30,
    min: 10,
    max: 120,
    group: "Layout",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "Los cambios se emiten como evento bs5TextareaDemo.",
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
];

export default function TextareaStory(props: Record<string, any> = {}) {
  const {
    label = "Descripción",
    placeholder = "Escribe una descripción",
    default: defaultValue = "Descripción inicial",
    rows = 3,
    cols = 30,
    message = "Los cambios se emiten como evento bs5TextareaDemo.",
    required = false,
    disabled = false,
  } = props;
  return (
    <div data-testid="story-textarea" className="p-3">
      <div className="col-12 col-md-6">
        <TextareaFieldComp
          key={String(defaultValue)}
          name="bs5TextareaDemo"
          type="text"
          label={label}
          placeholder={placeholder}
          default={defaultValue}
          rows={Number(rows)}
          cols={Number(cols)}
          message={message}
          required={required}
          disabled={disabled}
          _propsControl={{ "data-testid": "textarea-input" }}
        />
      </div>
    </div>
  );
}
