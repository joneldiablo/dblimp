import { eventHandler } from "@dblimp/core";
import { FloatingContainer } from "@dblimp/floating";

import type { StoryAttribute } from "../../../types";

export const events = ["demoFloating", "update.demoFloating"];

const DEFAULT_TEXT =
  "Renderizado por FloatingContainer cuando open === true.";

export const attributes: StoryAttribute[] = [
  {
    name: "placement",
    label: "Placement",
    type: "select",
    default: "bottom-start",
    options: [
      { label: "bottom-start", value: "bottom-start" },
      { label: "bottom", value: "bottom" },
      { label: "bottom-end", value: "bottom-end" },
      { label: "top-start", value: "top-start" },
      { label: "top", value: "top" },
      { label: "top-end", value: "top-end" },
      { label: "right-start", value: "right-start" },
      { label: "left-start", value: "left-start" },
    ],
    group: "Posición",
    description: "Placement inicial pasado a Floating UI.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "card shadow p-3",
    group: "Estilos",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 280,
    group: "Estilos",
    description: "Ancho del panel flotante en píxeles.",
  },
  {
    name: "contentTitle",
    label: "Título del contenido",
    type: "string",
    default: "Contenido flotante",
    group: "Contenido",
  },
  {
    name: "contentText",
    label: "Texto del contenido",
    type: "textarea",
    default: DEFAULT_TEXT,
    group: "Contenido",
  },
  {
    name: "closeLabel",
    label: "Texto del botón cerrar",
    type: "string",
    default: "Cerrar desde contenido",
    group: "Contenido",
  },
];

const dispatchOpen = (open: boolean | "toggle") =>
  eventHandler.dispatch("update.demoFloating", { open });

export default function FloatingContainerStory(
  props: Record<string, any> = {}
) {
  const {
    placement = "bottom-start",
    classes = "card shadow p-3",
    width = 280,
    contentTitle = "Contenido flotante",
    contentText = DEFAULT_TEXT,
    closeLabel = "Cerrar desde contenido",
  } = props;

  return (
    <div data-testid="story-floating" className="p-3">
      <h5>FloatingContainer</h5>
      <p className="text-body-secondary small">
        Abre el panel flotante y ciérralo con el botón o la tecla Escape.
      </p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="btn btn-primary"
          data-testid="floating-open"
          onClick={() => dispatchOpen(true)}
        >
          Abrir flotante
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-testid="floating-toggle"
          onClick={() => dispatchOpen("toggle")}
        >
          Toggle
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          data-testid="floating-close"
          onClick={() => dispatchOpen(false)}
        >
          Cerrar
        </button>
      </div>

      <FloatingContainer
        name="demoFloating"
        placement={placement}
        classes={classes}
        style={{ width }}
      >
        <div data-testid="floating-content">
          <h6 className="mb-1">{contentTitle}</h6>
          <p className="small mb-2">{contentText}</p>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            data-testid="floating-content-close"
            onClick={() => dispatchOpen(false)}
          >
            {closeLabel}
          </button>
        </div>
      </FloatingContainer>
    </div>
  );
}
