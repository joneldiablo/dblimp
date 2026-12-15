import { Notifications } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

export const events = ["demoNotification"];

const DEFAULT_ERROR =
  "Detalle de error de ejemplo (solo cuando error está presente).";
const DEFAULT_CONTENT =
  "El aviso se renderiza desde el template CMS; el botón cerrar emite eventos.";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Título",
    type: "string",
    default: "Operación completada",
    group: "Contenido",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "success",
    options: [
      { label: "success", value: "success" },
      { label: "info", value: "info" },
      { label: "warning", value: "warning" },
      { label: "danger", value: "danger" },
      { label: "primary", value: "primary" },
      { label: "secondary", value: "secondary" },
      { label: "light", value: "light" },
      { label: "dark", value: "dark" },
    ],
    group: "Estado",
    description: "Variante de alerta Bootstrap.",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "check-circle",
    group: "Contenido",
  },
  {
    name: "open",
    label: "Abierto",
    type: "boolean",
    default: true,
    group: "Estado",
  },
  {
    name: "error",
    label: "Error",
    type: "textarea",
    default: DEFAULT_ERROR,
    group: "Estado",
    description: "Detalle de error; vacío oculta el bloque de error.",
  },
  {
    name: "labelError",
    label: "Etiqueta de error",
    type: "string",
    default: "Error",
    group: "Contenido",
  },
  {
    name: "content",
    label: "Contenido",
    type: "textarea",
    default: DEFAULT_CONTENT,
    group: "Contenido",
  },
  {
    name: "tagLabel",
    label: "Tag del título",
    type: "select",
    default: "h4",
    options: [
      { label: "h3", value: "h3" },
      { label: "h4", value: "h4" },
      { label: "h5", value: "h5" },
      { label: "p", value: "p" },
      { label: "div", value: "div" },
    ],
    group: "Tipografía",
  },
];

export default function NotificationsStory(props: Record<string, any> = {}) {
  const {
    label = "Operación completada",
    type = "success",
    icon = "check-circle",
    open = true,
    error = DEFAULT_ERROR,
    labelError = "Error",
    content = DEFAULT_CONTENT,
    tagLabel = "h4",
  } = props;

  return (
    <div data-testid="story-cms" className="p-3">
      <h5>Notifications</h5>
      <Notifications
        key={JSON.stringify([label, type, icon, open, error, labelError, content, tagLabel])}
        name="demoNotification"
        open={open}
        type={type as any}
        label={label}
        icon={icon}
        error={error || undefined}
        labelError={labelError}
        tagLabel={tagLabel}
      >
        {content}
      </Notifications>
    </div>
  );
}
