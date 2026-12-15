import SwitchFieldComp from "@dblimp/bs5/fields/switch-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Activar notificaciones",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "boolean",
    default: true,
    group: "Datos",
  },
  {
    name: "format",
    label: "Formato",
    type: "select",
    default: "switch",
    options: [
      { label: "Switch", value: "switch" },
      { label: "Checkbox", value: "checkbox" },
      { label: "Button", value: "button" },
    ],
    group: "Apariencia",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "SwitchField usa CheckboxField con formato switch.",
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

export default function SwitchStory(props: Record<string, any> = {}) {
  const {
    label = "Activar notificaciones",
    default: switchDefault = true,
    format = "switch",
    message = "SwitchField usa CheckboxField con formato switch.",
    required = false,
    disabled = false,
    readOnly = false,
    controlClasses = "",
  } = props;
  return (
    <div data-testid="story-switch" className="p-3">
      <SwitchFieldComp
        key={`${String(switchDefault)}-${format}`}
        name="bs5SwitchDemo"
        type="checkbox"
        label={label}
        default={switchDefault}
        format={format}
        message={message}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        controlClasses={controlClasses || undefined}
        _propsControl={{ "data-testid": "switch-input" }}
      />
    </div>
  );
}
