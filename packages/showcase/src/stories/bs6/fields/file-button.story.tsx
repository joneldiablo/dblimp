import { FileButtonField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Upload avatar",
    group: "General",
  },
  {
    name: "accept",
    type: "string",
    default: "image/*",
    group: "Archivos",
    description: "Tipos aceptados (atributo accept del input).",
  },
  {
    name: "classes",
    label: "Clases del botón",
    type: "string",
    default: "btn-solid theme-primary",
    group: "Estilos",
    description:
      "Clases Bootstrap 6 del botón (btn-solid theme-primary, btn-outline theme-secondary…).",
  },
  {
    name: "multiple",
    type: "boolean",
    default: false,
    group: "Archivos",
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
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "message",
    type: "textarea",
    default: "Button-styled file picker built on DropFileField.",
    group: "General",
  },
];

export default function FileButtonFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "Upload avatar",
    accept = "image/*",
    classes = "btn-solid theme-primary",
    multiple = false,
    required = false,
    disabled = false,
    controlClasses = "",
    message = "Button-styled file picker built on DropFileField.",
  } = props;
  const value = useFieldValue<unknown>("avatar", []);
  return (
    <div data-testid="story-file-button" className="p-2">
      <FileButtonField
        name="avatar"
        label={label}
        accept={accept}
        classes={classes}
        multiple={multiple}
        required={required}
        disabled={disabled}
        controlClasses={controlClasses}
        message={message}
        _propsControl={{ "data-testid": "file-button-input" }}
      >
        <span>Choose file</span>
        <span>Change file</span>
      </FileButtonField>
      <ValuePreview testId="file-button-value" value={value} />
    </div>
  );
}
