import Action from "@dblimp/bs6/actions/action";
import ModalContainer from "@dblimp/bs6/containers/modal-container";

import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

export default function ModalStory() {
  return (
    <StoryFrame
      testId="story-modal"
      title="ModalContainer"
      description="Native Bootstrap 6 <dialog> modal bridged to update/open/close/cancel events."
    >
      <ControlBar>
        <Action
          name="openModalAction"
          open="modalDemo"
          classes="btn-primary"
          _props={{ "data-testid": "open-modal" }}
        >
          Open modal
        </Action>
        <Action
          name="closeModalAction"
          close="modalDemo"
          classes="btn-outline-secondary"
          _props={{ "data-testid": "close-modal-outside" }}
        >
          Close modal
        </Action>
      </ControlBar>

      <p className="small text-muted mb-0" data-testid="modal-hint">
        Actions emit <code>update.modalDemo</code>; the dialog bridge emits
        open/close lifecycle events.
      </p>

      <ModalContainer
        name="modalDemo"
        showClose
        _props={{ "data-testid": "modal-dialog" }}
      >
        <Slot container="header" className="fw-semibold">
          Modal demo title
        </Slot>
        <Slot container="body">
          <p className="mb-2">
            This panel is a native <code>&lt;dialog&gt;</code> element
            controlled through the DBLimp event bus.
          </p>
          <p className="mb-0 small text-muted">
            Use the header close button, the footer action or the control above
            to dismiss it.
          </p>
        </Slot>
        <Slot container="footer" className="d-flex justify-content-end gap-2">
          <Action
            name="modalFooterCloseAction"
            close="modalDemo"
            classes="btn-sm btn-outline-secondary"
            _props={{ "data-testid": "close-modal" }}
          >
            Close from footer
          </Action>
        </Slot>
      </ModalContainer>
    </StoryFrame>
  );
}
