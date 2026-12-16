import { Avatar, AvatarGroup } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../../types";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "AB",
    group: "Avatar",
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
    name: "size",
    label: "Tamaño",
    type: "select",
    default: "md",
    options: [
      { label: "xs", value: "xs" },
      { label: "sm", value: "sm" },
      { label: "md", value: "md" },
      { label: "lg", value: "lg" },
      { label: "xl", value: "xl" },
    ],
    group: "Estilos",
  },
  {
    name: "subtle",
    label: "Subtle",
    type: "boolean",
    default: false,
    group: "Estilos",
  },
  {
    name: "status",
    label: "Estado",
    type: "select",
    default: "online",
    options: [
      { label: "none", value: "" },
      { label: "online", value: "online" },
      { label: "offline", value: "offline" },
      { label: "busy", value: "busy" },
      { label: "away", value: "away" },
    ],
    group: "Estado",
  },
  {
    name: "src",
    label: "Imagen (URL)",
    type: "string",
    default: "",
    group: "Avatar",
    description: "URL opcional; si está vacía se usa label/initiales.",
  },
  {
    name: "alt",
    label: "Alt de imagen",
    type: "string",
    default: "Avatar",
    group: "Avatar",
  },
];

const COLORS = [
  "primary",
  "accent",
  "secondary",
  "success",
  "info",
  "warning",
  "danger",
  "inverse",
];

export default function AvatarStory(props: Record<string, any> = {}) {
  const {
    label = "AB",
    color = "primary",
    size = "md",
    subtle = false,
    status = "online",
    src = "",
    alt = "Avatar",
  } = props;
  return (
    <div data-testid="story-avatar" className="p-3">
      <div className="hstack gap-4 flex-wrap mb-4">
        <Avatar
          name="avatarDemo"
          label={label}
          color={color}
          size={size}
          subtle={subtle}
          status={status || undefined}
          src={src || undefined}
          alt={alt}
        />
        <AvatarGroup name="avatarStackDemo">
          {COLORS.slice(0, 4).map((item, index) => (
            <Avatar
              key={item}
              name={`avatarStackItem${index}`}
              label={["AB", "CD", "EF", "+5"][index]}
              color={item}
            />
          ))}
        </AvatarGroup>
      </div>
      <div className="hstack gap-3 flex-wrap align-items-end">
        {COLORS.map((item) => (
          <Avatar
            key={item}
            name={`avatarColor${item}`}
            label={item.slice(0, 2).toUpperCase()}
            color={item}
          />
        ))}
      </div>
      <div className="hstack gap-3 flex-wrap align-items-end mt-3">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((item) => (
          <Avatar
            key={item}
            name={`avatarSize${item}`}
            label="AB"
            color="primary"
            size={item}
            subtle
          />
        ))}
      </div>
    </div>
  );
}
