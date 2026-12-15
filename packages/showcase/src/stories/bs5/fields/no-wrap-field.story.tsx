import NoWrapFieldComp from "@dblimp/bs5/fields/no-wrap-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Sin wrapper",
    group: "General",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Escribe aquí",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "Valor inicial",
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "NoWrapField evita el div contenedor y usa un Fragment.",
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
    label: "Clases control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function NoWrapFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Sin wrapper",
    placeholder = "Escribe aquí",
    default: defaultValue = "Valor inicial",
    message = "NoWrapField evita el div contenedor y usa un Fragment.",
    required = false,
    disabled = false,
    readOnly = false,
    controlClasses = "",
  } = props;
  return (
    <div data-testid="story-no-wrap-field" className="p-3">
      <div className="col-12 col-md-6">
        <NoWrapFieldComp
          key={String(defaultValue)}
          name="bs5NoWrapDemo"
          type="text"
          label={label}
          placeholder={placeholder}
          default={defaultValue}
          message={message}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          controlClasses={controlClasses || undefined}
          _propsControl={{ "data-testid": "nowrap-input" }}
        />
      </div>
    </div>
  );
}
