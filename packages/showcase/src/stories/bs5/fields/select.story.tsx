import SelectFieldComp from "@dblimp/bs5/fields/select-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const roleOptions = [
  { value: "", label: "Selecciona un rol", disabled: true },
  { value: "dev", label: "Desarrollador" },
  { value: "design", label: "Diseño" },
  { value: "pm", label: "Project Manager" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Rol",
    group: "General",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Selecciona un rol",
    group: "General",
  },
  {
    name: "options",
    label: "Opciones",
    type: "json",
    default: roleOptions,
    group: "Datos",
    description: "Array de { value, label, disabled }.",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "dev",
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "El valor de la opción se emite en el event log.",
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
    name: "controlClasses",
    label: "Clases control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function SelectStory(props: Record<string, any> = {}) {
  const {
    label = "Rol",
    placeholder = "Selecciona un rol",
    options = roleOptions,
    default: selectDefault = "dev",
    message = "El valor de la opción se emite en el event log.",
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  const opts = Array.isArray(options) ? options : roleOptions;

  return (
    <div data-testid="story-select" className="p-3">
      <div className="col-12 col-md-6">
        <SelectFieldComp
          key={`${String(selectDefault)}-${JSON.stringify(opts)}`}
          name="bs5SelectDemo"
          type="text"
          label={label}
          placeholder={placeholder}
          options={opts}
          default={selectDefault}
          message={message}
          required={required}
          disabled={disabled}
          controlClasses={controlClasses || undefined}
          _propsControl={{ "data-testid": "select-input" }}
        />
      </div>
    </div>
  );
}
