import { useEffect, useState } from "react";

import { eventHandler } from "@dblimp/core";
import AlertContainer from "@dblimp/bs5/containers/alert-container/alert-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_CLASSES = {
  ".": "",
  label: "mb-0",
  icon: "",
  description: "",
  close: "",
};

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Título",
    type: "string",
    default: "Actualización disponible",
    group: "Contenido",
  },
  {
    name: "content",
    label: "Descripción",
    type: "textarea",
    default: "Hay una nueva versión del panel lista para instalar.",
    group: "Contenido",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "info",
    group: "Apariencia",
    description: "Icono IcoMoon de la alerta; vacío para ocultarlo.",
  },
  {
    name: "color",
    label: "Color",
    type: "select",
    default: "primary",
    options: [
      { label: "Primary", value: "primary" },
      { label: "Success", value: "success" },
      { label: "Warning", value: "warning" },
      { label: "Danger", value: "danger" },
      { label: "Info", value: "info" },
      { label: "Secondary", value: "secondary" },
    ],
    group: "Apariencia",
  },
  {
    name: "showClose",
    label: "Mostrar cierre",
    type: "boolean",
    default: true,
    group: "Estado",
  },
  {
    name: "open",
    label: "Visible",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Controla la visibilidad de la alerta en vivo.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "json",
    default: DEFAULT_CLASSES,
    group: "Apariencia",
    description: "Mapa de clases para label, icon, description y close.",
  },
];

export default function AlertStory(props: Record<string, any> = {}) {
  const {
    label = "Actualización disponible",
    content = "Hay una nueva versión del panel lista para instalar.",
    icon = "info",
    color = "primary",
    showClose = true,
    open = true,
    classes = DEFAULT_CLASSES,
  } = props;
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    setVisible(open);
  }, [open]);

  const onWrapperClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest(".btn-close")) {
      setVisible(false);
      eventHandler.dispatch("bs5AlertClosed", { bs5AlertDemo: "closed" });
    }
  };

  return (
    <div data-testid="story-alert" className="p-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="alert-show"
          onClick={() => setVisible(true)}
        >
          Mostrar alerta
        </button>
        <span className="small text-muted" data-testid="alert-state">
          {visible ? "visible" : "dismissed"}
        </span>
      </div>
      <div onClick={onWrapperClick}>
        {visible && (
          <AlertContainer
            name="bs5AlertDemo"
            label={label}
            content={content}
            icon={icon || undefined}
            color={color}
            showClose={showClose}
            classes={
              classes && typeof classes === "object" ? classes : DEFAULT_CLASSES
            }
            _props={{ "data-testid": "alert-box" }}
          />
        )}
      </div>
    </div>
  );
}
