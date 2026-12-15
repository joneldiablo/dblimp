import { useEffect, useRef, type ReactNode } from "react";

import { eventHandler } from "@dblimp/core";
import Action from "@dblimp/bs5/actions/action";
import OffcanvasContainer from "@dblimp/bs5/containers/offcanvas/offcanvas";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const OFF_CANVAS_NAME = "bs5OffcanvasDemo";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Título",
    type: "string",
    default: "Panel lateral",
    group: "Contenido",
  },
  {
    name: "bodyText",
    label: "Cuerpo",
    type: "textarea",
    default: "Contenido del offcanvas dentro de un drawer lateral.",
    group: "Contenido",
  },
  {
    name: "footerText",
    label: "Pie",
    type: "string",
    default: "OffcanvasContainer · bs5",
    group: "Contenido",
  },
  {
    name: "openLabel",
    label: "Botón abrir",
    type: "string",
    default: "Abrir drawer",
    group: "Contenido",
  },
  {
    name: "closeLabel",
    label: "Botón cerrar",
    type: "string",
    default: "Cerrar panel",
    group: "Contenido",
  },
  {
    name: "position",
    label: "Posición",
    type: "select",
    default: "end",
    options: [
      { label: "Start", value: "start" },
      { label: "End", value: "end" },
      { label: "Top", value: "top" },
      { label: "Bottom", value: "bottom" },
    ],
    group: "Layout",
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
    label: "Abierto",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Abre o cierra el offcanvas en vivo.",
  },
];

function OffcanvasSlot({
  children,
}: {
  container?: "header" | "body" | "footer" | "content";
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function OffcanvasStory(props: Record<string, any> = {}) {
  const {
    label = "Panel lateral",
    bodyText = "Contenido del offcanvas dentro de un drawer lateral.",
    footerText = "OffcanvasContainer · bs5",
    openLabel = "Abrir drawer",
    closeLabel = "Cerrar panel",
    position = "end",
    showClose = true,
    open = false,
  } = props;
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    eventHandler.dispatch(`update.${OFF_CANVAS_NAME}`, { open });
  }, [open, position]);

  return (
    <div data-testid="story-offcanvas" className="p-3">
      <Action
        name="bs5OffcanvasOpenButton"
        open={OFF_CANVAS_NAME}
        icon="bars"
        classes="btn btn-primary"
        _props={{ "data-testid": "offcanvas-open" }}
      >
        {openLabel}
      </Action>

      <OffcanvasContainer
        key={position}
        name={OFF_CANVAS_NAME}
        position={position}
        label={label}
        showClose={showClose}
        _props={{ "data-testid": "offcanvas-panel" }}
      >
        <OffcanvasSlot container="body">
          <p data-testid="offcanvas-body">{bodyText}</p>
          <Action
            name="bs5OffcanvasCloseButton"
            close={OFF_CANVAS_NAME}
            classes="btn btn-outline-secondary btn-sm"
            _props={{ "data-testid": "offcanvas-close" }}
          >
            {closeLabel}
          </Action>
        </OffcanvasSlot>
        <OffcanvasSlot container="footer">
          <small className="text-muted">{footerText}</small>
        </OffcanvasSlot>
      </OffcanvasContainer>
    </div>
  );
}
