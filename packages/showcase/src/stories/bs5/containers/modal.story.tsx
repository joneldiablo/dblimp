import type { ReactNode } from "react";

import Action from "@dblimp/bs5/actions/action";
import ModalButtonContainer from "@dblimp/bs5/containers/modal-button-container";
import ModalContainer from "@dblimp/bs5/containers/modal-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const MODAL_NAME = "bs5ModalDemo";

function ModalSlot({
  children,
}: {
  container?: "header" | "body" | "footer";
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function ModalStory() {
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
        showClose
        modal={{ backdrop: true, keyboard: true }}
        headerClasses=""
        bodyClasses=""
        footerClasses=""
        _props={{ "data-testid": "modal-host" }}
      >
        <ModalSlot container="header">
          <h5 className="modal-title" data-testid="modal-title">
            Detalle del registro
          </h5>
        </ModalSlot>
        <ModalSlot container="body">
          <p className="mb-0" data-testid="modal-body">
            ModalContainer opens and closes through update events. Check the
            event log for show, shown, hide and hidden lifecycle entries.
          </p>
        </ModalSlot>
        <ModalSlot container="footer">
          <Action
            name="bs5ModalCloseButton"
            close={MODAL_NAME}
            classes="btn btn-secondary"
            _props={{ "data-testid": "modal-close" }}
          >
            Cerrar
          </Action>
        </ModalSlot>
      </ModalContainer>
    </div>
  );
}
