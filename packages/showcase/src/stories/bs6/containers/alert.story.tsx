import { useEffect, useRef, useState } from "react";

import AlertContainer from "@dblimp/bs6/containers/alert-container/alert-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const COLORS = ["primary", "success", "warning", "danger", "info"] as const;

const DEFAULT_COLOR = "warning";
const DEFAULT_LABEL = "Heads up";
const DEFAULT_DESCRIPTION =
  "Alert demo (warning). Closing emits close.alertDemo and hides the alert.";

const colorIndexOf = (value: unknown): number => {
  const index = (COLORS as readonly string[]).indexOf(String(value ?? ""));
  return index >= 0 ? index : 2;
};

const descriptionForColor = (color: string) =>
  `Alert demo (${color}). Closing emits close.alertDemo and hides the alert.`;

export const attributes: StoryAttribute[] = [
  {
    name: "color",
    label: "Color",
    type: "select",
    default: DEFAULT_COLOR,
    options: COLORS.map((color) => ({ label: color, value: color })),
    group: "General",
    description: "Color temático de la alerta (theme-* / alert-*).",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: DEFAULT_LABEL,
    group: "Contenido",
    description: "Encabezado de la alerta.",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: DEFAULT_DESCRIPTION,
    group: "Contenido",
    description:
      "Cuerpo de la alerta. Con el valor por defecto actualiza el color automáticamente.",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "info",
    group: "Contenido",
    description: "Nombre del icono IcoMoon; vacío para ocultarlo.",
  },
  {
    name: "showClose",
    label: "Mostrar cierre",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Muestra el botón de cierre de la alerta.",
  },
];

export default function AlertStory(props: Record<string, any> = {}) {
  const {
    color: colorProp = DEFAULT_COLOR,
    label = DEFAULT_LABEL,
    description = DEFAULT_DESCRIPTION,
    icon = "info",
    showClose = true,
  } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const [colorIndex, setColorIndex] = useState(() => colorIndexOf(colorProp));
  const [instanceKey, setInstanceKey] = useState(0);
  const color = COLORS[colorIndex] ?? DEFAULT_COLOR;
  const content =
    description === DEFAULT_DESCRIPTION
      ? descriptionForColor(color)
      : String(description ?? "");

  useEffect(() => {
    setColorIndex(colorIndexOf(colorProp));
  }, [colorProp]);

  const dismiss = () => {
    const closeButton = rootRef.current?.querySelector<HTMLButtonElement>(
      ".alert .btn-close"
    );
    closeButton?.click();
  };

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-alert"
        title="AlertContainer"
        description="Dismissible Bootstrap 6 alert with theme tokens, icon slot and close event."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="cycle-alert-color"
            onClick={() =>
              setColorIndex((i) => (i + 1) % COLORS.length)
            }
          >
            Cycle color ({color})
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-danger"
            data-testid="dismiss-alert"
            onClick={dismiss}
          >
            Dismiss alert
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-primary"
            data-testid="reset-alert"
            onClick={() => setInstanceKey((k) => k + 1)}
          >
            Reset alert
          </button>
        </ControlBar>

        <AlertContainer
          key={instanceKey}
          name="alertDemo"
          label={label}
          content={content}
          icon={icon}
          color={color}
          showClose={showClose}
          _props={{ "data-testid": "alert-box" }}
        />

        <p className="small text-body-secondary mb-0" data-testid="alert-hint">
          Use Reset after dismissing to mount a fresh alert instance.
        </p>
      </StoryFrame>
    </div>
  );
}
