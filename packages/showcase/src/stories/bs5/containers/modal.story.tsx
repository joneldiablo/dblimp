import { useEffect, useRef, type ReactNode } from "react";

import { eventHandler } from "@dblimp/core";
import Action from "@dblimp/bs5/actions/action";
import ModalButtonContainer from "@dblimp/bs5/containers/modal-button-container";
import ModalContainer from "@dblimp/bs5/containers/modal-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const MODAL_NAME = "bs5ModalDemo";

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Detalle del registro",
    group: "Contenido",
  },
  {
    name: "body",
    label: "Cuerpo",
    type: "textarea",
    default:
      "ModalContainer opens and closes through update events. Check the event log for show, shown, hide and hidden lifecycle entries.",
    group: "Contenido",
  },
  {
    name: "closeLabel",
    label: "Botón cerrar",
    type: "string",
    default: "Cerrar",
    group: "Contenido",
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
    description: "Abre o cierra el modal en vivo mediante update.bs5ModalDemo.",
  },
  {
    name: "backdrop",
    label: "Backdrop",
    type: "boolean",
    default: true,
    group: "Opciones",
  },
  {
    name: "keyboard",
    label: "Teclado",
    type: "boolean",
    default: true,
    group: "Opciones",
  },
  {
    name: "modalClasses",
    label: "Clases diálogo",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

function ModalSlot({
  children,
}: {
  container?: "header" | "body" | "footer";
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function ModalStory(props: Record<string, any> = {}) {
  const {
    title = "Detalle del registro",
    body = "ModalContainer opens and closes through update events. Check the event log for show, shown, hide and hidden lifecycle entries.",
    closeLabel = "Cerrar",
    showClose = true,
    open = false,
    backdrop = true,
    keyboard = true,
    modalClasses = "",
  } = props;
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    eventHandler.dispatch(`update.${MODAL_NAME}`, { open });
  }, [open]);

  return (
    <div data-testid="story-modal" className="p-3">
      <ModalButtonContainer
        name="bs5ModalOpenButton"
        target={MODAL_NAME}
        buttonClasses="btn btn-primary"
      >
        <span data-testid="modal-open">Abrir modal</span>
      </ModalButtonContainer>

      <ModalContainer
        name={MODAL_NAME}
        showClose={showClose}
        modalClasses={modalClasses}
        modal={{ backdrop, keyboard }}
        headerClasses=""
        bodyClasses=""
        footerClasses=""
        _props={{ "data-testid": "modal-host" }}
      >
        <ModalSlot container="header">
          <h5 className="modal-title" data-testid="modal-title">
            {title}
          </h5>
        </ModalSlot>
        <ModalSlot container="body">
          <p className="mb-0" data-testid="modal-body">
            {body}
          </p>
        </ModalSlot>
        <ModalSlot container="footer">
          <Action
            name="bs5ModalCloseButton"
            close={MODAL_NAME}
            classes="btn btn-secondary"
            _props={{ "data-testid": "modal-close" }}
          >
            {closeLabel}
          </Action>
        </ModalSlot>
      </ModalContainer>
    </div>
  );
}
