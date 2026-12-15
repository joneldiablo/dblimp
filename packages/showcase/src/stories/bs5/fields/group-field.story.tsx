import type { ReactNode } from "react";

import GroupFieldComp from "@dblimp/bs5/fields/group-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Monto",
    group: "General",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "number",
    options: [
      { label: "Number", value: "number" },
      { label: "Text", value: "text" },
    ],
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "100",
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "GroupField agrega addons al inicio/fin mediante position.",
    group: "General",
  },
  {
    name: "startAddon",
    label: "Addon inicio",
    type: "string",
    default: "$",
    group: "Addons",
  },
  {
    name: "endAddon",
    label: "Addon fin",
    type: "string",
    default: ".00",
    group: "Addons",
  },
  {
    name: "groupClasses",
    label: "Clases grupo",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
];

function Addon({
  position,
  children,
}: {
  position?: "start" | "end";
  children?: ReactNode;
}) {
  return (
    <span
      className={
        position === "start"
          ? "input-group-text"
          : "input-group-text"
      }
    >
      {children}
    </span>
  );
}

export default function GroupFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Monto",
    type = "number",
    default: defaultValue = "100",
    message = "GroupField agrega addons al inicio/fin mediante position.",
    startAddon = "$",
    endAddon = ".00",
    groupClasses = "",
    required = false,
  } = props;

  return (
    <div data-testid="story-group-field" className="p-3">
      <div className="col-12 col-md-6">
        <GroupFieldComp
          key={`${String(defaultValue)}-${type}`}
          name="bs5GroupDemo"
          type={type}
          label={label}
          default={defaultValue}
          message={message}
          required={required}
          groupClasses={groupClasses || undefined}
          _propsControl={{ "data-testid": "group-input" }}
        >
          <Addon position="start">{startAddon}</Addon>
          <Addon position="end">{endAddon}</Addon>
        </GroupFieldComp>
      </div>
    </div>
  );
}
