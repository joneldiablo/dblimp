import JsonEditorFieldComp from "@dblimp/bs5/fields/json-editor-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "JSON",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "textarea",
    default: '{"hello":"world"}',
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "Implementación placeholder de JsonEditorField (sin editor aún).",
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

export default function JsonEditorStory(props: Record<string, any> = {}) {
  const {
    label = "JSON",
    default: defaultValue = '{"hello":"world"}',
    message = "Implementación placeholder de JsonEditorField (sin editor aún).",
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  return (
    <div data-testid="story-json-editor" className="p-3">
      <div className="col-12 col-md-6">
        <JsonEditorFieldComp
          key={String(defaultValue)}
          name="bs5JsonEditorDemo"
          type="text"
          label={label}
          default={defaultValue}
          message={message}
          required={required}
          disabled={disabled}
          controlClasses={controlClasses || undefined}
        />
      </div>
    </div>
  );
}
