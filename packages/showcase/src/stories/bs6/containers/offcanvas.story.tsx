import { useEffect, useState } from "react";

import Action from "@dblimp/bs6/actions/action";
import OffcanvasContainer from "@dblimp/bs6/containers/offcanvas/offcanvas";

import type { StoryAttribute } from "../../../types";
import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

type DrawerPosition = "start" | "end" | "top" | "bottom";
const POSITIONS: DrawerPosition[] = ["start", "end", "top", "bottom"];

const DEFAULT_BODY_TEXT =
  "Drawer body content. Opening and closing emits lifecycle events on the event bus.";

const isDrawerPosition = (value: unknown): value is DrawerPosition =>
  typeof value === "string" && (POSITIONS as string[]).includes(value);

export const attributes: StoryAttribute[] = [
  {
    name: "open",
    label: "Open",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Abre o cierra el drawer mediante la prop open.",
  },
  {
    name: "position",
    label: "Position",
    type: "select",
    default: "end",
    options: POSITIONS.map((position) => ({ label: position, value: position })),
    group: "Estado",
    description: "Lado desde el que aparece el drawer.",
  },
  {
    name: "showClose",
    label: "Mostrar cierre",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Muestra el botón de cierre del drawer.",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Drawer demo",
    group: "Contenido",
    description: "Título del drawer.",
  },
  {
    name: "bodyText",
    label: "Body",
    type: "textarea",
    default: DEFAULT_BODY_TEXT,
    group: "Contenido",
    description: "Texto principal del body del drawer.",
  },
  {
    name: "closeLabel",
    label: "Close label",
    type: "string",
    default: "Close drawer",
    group: "Contenido",
    description: "Texto del botón de cierre del footer.",
  },
  {
    name: "bodyClasses",
    label: "Body classes",
    type: "string",
    default: "d-flex flex-column gap-2",
    group: "Estilos",
    description: "Clases del slot body.",
  },
  {
    name: "footerClasses",
    label: "Footer classes",
    type: "string",
    default: "d-flex justify-content-end gap-2",
    group: "Estilos",
    description: "Clases del slot footer.",
  },
];

export default function OffcanvasStory(props: Record<string, any> = {}) {
  const {
    open = false,
    position: positionProp = "end",
    showClose = true,
    label = "Drawer demo",
    bodyText = DEFAULT_BODY_TEXT,
    closeLabel = "Close drawer",
    bodyClasses = "d-flex flex-column gap-2",
    footerClasses = "d-flex justify-content-end gap-2",
  } = props;
  const [position, setPosition] = useState<DrawerPosition>(
    isDrawerPosition(positionProp) ? positionProp : "end"
  );

  useEffect(() => {
    if (isDrawerPosition(positionProp)) setPosition(positionProp);
  }, [positionProp]);

  return (
    <StoryFrame
      testId="story-offcanvas"
      title="OffcanvasContainer"
      description="Native Bootstrap 6 Drawer on a <dialog> element with position variants and update events."
    >
      <ControlBar>
        <Action
          name="openDrawerAction"
          open="drawerDemo"
          classes="btn-solid theme-primary"
          _props={{ "data-testid": "open-drawer" }}
        >
          Open drawer
        </Action>
        <Action
          name="closeDrawerAction"
          close="drawerDemo"
          classes="btn-outline theme-secondary"
          _props={{ "data-testid": "close-drawer-outside" }}
        >
          Close drawer
        </Action>
      </ControlBar>

      <ControlBar>
        {POSITIONS.map((item) => (
          <button
            key={item}
            type="button"
            className={`btn btn-sm ${
              position === item ? "btn-solid theme-primary" : "btn-outline theme-secondary"
            }`}
            data-testid={`drawer-position-${item}`}
            onClick={() => setPosition(item)}
          >
            {item}
          </button>
        ))}
        <span className="badge bg-body-tertiary text-body" data-testid="drawer-position">
          position: {position}
        </span>
      </ControlBar>

      <OffcanvasContainer
        name="drawerDemo"
        label={label}
        position={position}
        open={!!open}
        showClose={!!showClose}
        bodyClasses={bodyClasses}
        footerClasses={footerClasses}
        _props={{ "data-testid": "drawer-dialog" }}
      >
        <Slot container="body">
          <p className="mb-0">{bodyText}</p>
          <p className="mb-0 small text-body-secondary">
            Current position: <span data-testid="drawer-position-body">{position}</span>
          </p>
        </Slot>
        <Slot container="footer">
          <Action
            name="drawerFooterCloseAction"
            close="drawerDemo"
            classes="btn-sm btn-outline theme-secondary"
            _props={{ "data-testid": "close-drawer" }}
          >
            {closeLabel}
          </Action>
        </Slot>
      </OffcanvasContainer>
    </StoryFrame>
  );
}
