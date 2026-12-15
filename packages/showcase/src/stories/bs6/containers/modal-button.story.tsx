import Action from "@dblimp/bs6/actions/action";
import ModalButtonContainer from "@dblimp/bs6/containers/modal-button-container";
import ModalContainer from "@dblimp/bs6/containers/modal-container";

import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

export default function ModalButtonStory() {
  return (
    <StoryFrame
      testId="story-modal-button"
      title="ModalButtonContainer"
      description="Trigger button that emits click plus update.<target> to open a target dialog."
    >
      <ControlBar>
        <ModalButtonContainer
          name="modalButtonTrigger"
          target="modalButtonTarget"
          buttonClasses="btn btn-primary"
          _props={{ "data-testid": "open-modal-from-button" }}
        >
          Open target modal
        </ModalButtonContainer>
        <ModalButtonContainer
          name="modalButtonSecondaryTrigger"
          target="modalButtonTarget"
          buttonClasses="btn btn-outline-secondary"
          _props={{ "data-testid": "open-modal-from-button-secondary" }}
        >
          Secondary trigger
        </ModalButtonContainer>
        <Action
          name="closeModalButtonTarget"
          close="modalButtonTarget"
          classes="btn-outline-danger"
          _props={{ "data-testid": "close-modal-target-outside" }}
        >
          Close target
        </Action>
      </ControlBar>

      <ModalContainer
        name="modalButtonTarget"
        showClose
        _props={{ "data-testid": "modal-button-dialog" }}
      >
        <Slot container="header" className="fw-semibold">
          Opened by ModalButtonContainer
        </Slot>
        <Slot container="body">
          <p className="mb-0">
            The trigger emitted <code>update.modalButtonTarget</code> with{" "}
            <code>{"{ open: true }"}</code>.
          </p>
        </Slot>
        <Slot container="footer" className="d-flex justify-content-end">
          <Action
            name="modalButtonFooterClose"
            close="modalButtonTarget"
            classes="btn-sm btn-outline-secondary"
            _props={{ "data-testid": "close-modal-target" }}
          >
            Dismiss
          </Action>
        </Slot>
      </ModalContainer>
    </StoryFrame>
  );
}
