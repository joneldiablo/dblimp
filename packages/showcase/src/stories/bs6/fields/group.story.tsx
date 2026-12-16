import type { ReactNode } from "react";
import { GroupField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

function Addon({
  position,
  children,
}: {
  position: "start" | "end";
  children: ReactNode;
}) {
  return (
    <span className="input-group-text" data-position={position}>
      {children}
    </span>
  );
}

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Price",
    group: "General",
  },
  {
    name: "value",
    label: "Valor inicial",
    type: "string",
    default: "99",
    group: "Datos",
    description: "Valor inicial del input del grupo.",
  },
  {
    name: "startAddon",
    label: "Addon inicio",
    type: "string",
    default: "$",
    group: "Addons",
    description: "Texto del addon con position=start.",
  },
  {
    name: "endAddon",
    label: "Addon fin",
    type: "string",
    default: "USD",
    group: "Addons",
    description: "Texto del addon con position=end.",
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
    name: "groupClasses",
    label: "Clases del grupo",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Clases extra para el contenedor input-group.",
  },
  {
    name: "message",
    type: "textarea",
    default:
      "Children with position=start/end render as input-group addons.",
    group: "General",
  },
];

export default function GroupFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Price",
    value: initialValue = "99",
    startAddon = "$",
    endAddon = "USD",
    required = false,
    disabled = false,
    groupClasses = "",
    message = "Children with position=start/end render as input-group addons.",
  } = props;
  const value = useFieldValue("price", initialValue);
  useFieldPropSync("price", { value: initialValue });

  return (
    <div data-testid="story-group" className="p-2">
      <GroupField
        name="price"
        label={label}
        default={initialValue}
        required={required}
        disabled={disabled}
        groupClasses={groupClasses}
        message={message}
        _propsControl={{ "data-testid": "group-price" }}
      >
        <Addon key="start" position="start">
          {startAddon}
        </Addon>
        <Addon key="end" position="end">
          {endAddon}
        </Addon>
      </GroupField>
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-group"
        onClick={() => emitUpdate("price", { value: "123" })}
      >
        Update value
      </button>
      <ValuePreview testId="group-value" value={value} />
    </div>
  );
}
