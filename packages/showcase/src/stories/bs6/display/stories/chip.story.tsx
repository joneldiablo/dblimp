import { useState } from "react";

import { Chip } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../../types";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Dismissible",
    group: "Chip",
  },
  {
    name: "color",
    label: "Color de tema",
    type: "select",
    default: "primary",
    options: [
      "primary",
      "accent",
      "secondary",
      "success",
      "info",
      "warning",
      "danger",
      "inverse",
    ].map((color) => ({ label: color, value: color })),
    group: "Estilos",
  },
  {
    name: "selected",
    label: "Selected",
    type: "boolean",
    default: false,
    group: "Estilos",
  },
  {
    name: "dismissible",
    label: "Dismissible",
    type: "boolean",
    default: true,
    group: "Comportamiento",
  },
  {
    name: "action",
    label: "Action button",
    type: "boolean",
    default: false,
    group: "Comportamiento",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "",
    group: "Contenido",
    description: "Nombre de icono IcoMoon (por ejemplo check, gear, bell).",
  },
  {
    name: "href",
    label: "Href (link)",
    type: "string",
    default: "",
    group: "Comportamiento",
  },
];

export default function ChipStory(props: Record<string, any> = {}) {
  const {
    label = "Dismissible",
    color = "primary",
    selected = false,
    dismissible = true,
    action = false,
    icon = "",
    href = "",
  } = props;
  const [dismissed, setDismissed] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <div data-testid="story-chip" className="p-3">
      <div className="hstack gap-2 flex-wrap mb-3">
        <Chip
          key={`${label}-${dismissed}-${count}`}
          name="chipDemo"
          label={label}
          color={color}
          selected={selected}
          dismissible={dismissible}
          action={action}
          icon={icon || undefined}
          href={href || undefined}
          onDismiss={() => {
            setDismissed(true);
            setCount((n) => n + 1);
          }}
        />
        <Chip name="chipBasic" label="Basic chip" />
        <Chip name="chipIcon" label="With icon" icon="check" />
        <Chip name="chipAction" label="Action chip" action color="success" />
        <Chip name="chipLink" label="Link chip" href="#chip" color="danger" />
      </div>
      <div className="hstack gap-2 flex-wrap">
        {["primary", "accent", "secondary", "success", "info", "warning", "danger", "inverse"].map(
          (item) => (
            <Chip
              key={item}
              name={`chipTheme${item}`}
              label={item}
              color={item}
            />
          )
        )}
      </div>
      <p className="small mt-3 mb-0 text-body-secondary" data-testid="chip-status">
        {dismissed ? "Chip dismissed (event emitted)." : "Ready."}
      </p>
    </div>
  );
}
