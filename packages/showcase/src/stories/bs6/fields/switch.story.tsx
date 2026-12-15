import { SwitchField } from "@dblimp/bs6";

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
    default: "Active",
    group: "General",
  },
  {
    name: "default",
    label: "Activo inicial",
    type: "boolean",
    default: false,
    group: "Datos",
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
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "message",
    type: "textarea",
    default: "SwitchField uses format=switch and BS6 switch wrapper.",
    group: "General",
  },
];

export default function SwitchFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Active",
    default: defaultActive = false,
    required = false,
    disabled = false,
    readOnly = false,
    controlClasses = "",
    message = "SwitchField uses format=switch and BS6 switch wrapper.",
  } = props;
  const active = useFieldValue("active", defaultActive);
  useFieldPropSync("active", { value: defaultActive });

  return (
    <div data-testid="story-switch" className="p-2">
      <SwitchField
        name="active"
        label={label}
        default={defaultActive}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        controlClasses={controlClasses}
        message={message}
        _propsControl={{ "data-testid": "switch-active" }}
      />
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-switch"
        onClick={() => emitUpdate("active", { value: true })}
      >
        Turn on externally
      </button>
      <ValuePreview testId="switch-value" value={active} />
    </div>
  );
}
