import { SelectField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const DEFAULT_OPTIONS = [
  { value: "admin", label: "Administrator" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
  { value: "disabled", label: "Disabled option", disabled: true },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Role",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Choose a role",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "select",
    default: "editor",
    options: [
      { label: "Administrator", value: "admin" },
      { label: "Editor", value: "editor" },
      { label: "Viewer", value: "viewer" },
      { label: "Disabled option", value: "disabled" },
    ],
    group: "Datos",
  },
  {
    name: "options",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Datos",
    description: "Array JSON de opciones { value, label, disabled? }.",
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
    default: "SelectField emits change.role with the chosen value.",
    group: "General",
  },
];

export default function SelectFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Role",
    placeholder = "Choose a role",
    default: defaultValue = "editor",
    options = DEFAULT_OPTIONS,
    required = false,
    disabled = false,
    controlClasses = "",
    message = "SelectField emits change.role with the chosen value.",
  } = props;
  const normalizedOptions = Array.isArray(options) ? options : DEFAULT_OPTIONS;
  const value = useFieldValue("role", defaultValue);
  useFieldPropSync("role", {
    value: defaultValue,
    options: normalizedOptions,
  });

  return (
    <div data-testid="story-select" className="p-2">
      <SelectField
        name="role"
        label={label}
        placeholder={placeholder}
        default={defaultValue}
        options={normalizedOptions}
        required={required}
        disabled={disabled}
        controlClasses={controlClasses}
        message={message}
        _propsControl={{ "data-testid": "select-role" }}
      />
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-select"
        onClick={() => emitUpdate("role", { value: "admin" })}
      >
        Update to admin
      </button>
      <ValuePreview testId="select-value" value={value} />
    </div>
  );
}
