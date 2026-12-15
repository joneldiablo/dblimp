import Action from "@dblimp/bs6/actions/action";
import ModalButtonContainer from "@dblimp/bs6/containers/modal-button-container";
import ModalContainer from "@dblimp/bs6/containers/modal-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

const DEFAULT_HEADER = "Opened by ModalButtonContainer";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Open target modal",
    group: "Contenido",
    description: "Texto del botón trigger principal.",
  },
  {
    name: "target",
    label: "Target",
    type: "string",
    default: "modalButtonTarget",
    group: "General",
    description: "Nombre del diálogo destino que recibe update.<target>.",
  },
  {
    name: "buttonClasses",
    label: "Button classes",
    type: "string",
    default: "btn btn-solid theme-primary",
    group: "Estilos",
    description: "Clases Bootstrap 6 del trigger principal.",
  },
  {
    name: "secondaryLabel",
    label: "Secondary label",
    type: "string",
    default: "Secondary trigger",
    group: "Contenido",
    description: "Texto del botón trigger secundario.",
  },
  {
    name: "secondaryClasses",
    label: "Secondary classes",
    type: "string",
    default: "btn btn-outline theme-secondary",
    group: "Estilos",
    description: "Clases del trigger secundario.",
  },
  {
    name: "showClose",
    label: "Mostrar cierre",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Muestra el botón de cierre del diálogo destino.",
  },
  {
    name: "header",
    label: "Header",
    type: "string",
    default: DEFAULT_HEADER,
    group: "Contenido",
    description: "Texto del slot header del diálogo destino.",
  },
  {
    name: "modalClasses",
    label: "Modal classes",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Clases extra del diálogo destino.",
  },
];

export default function ModalButtonStory(props: Record<string, any> = {}) {
  const {
    label = "Open target modal",
    target = "modalButtonTarget",
    buttonClasses = "btn btn-solid theme-primary",
    secondaryLabel = "Secondary trigger",
    secondaryClasses = "btn btn-outline theme-secondary",
    showClose = true,
    header = DEFAULT_HEADER,
    modalClasses = "",
  } = props;

  return (
    <StoryFrame
      testId="story-modal-button"
      title="ModalButtonContainer"
      description="Trigger button that emits click plus update.<target> to open a target dialog."
    >
      <ControlBar>
        <ModalButtonContainer
          name="modalButtonTrigger"
          target={target}
          buttonClasses={buttonClasses}
          _props={{ "data-testid": "open-modal-from-button" }}
        >
          {label}
        </ModalButtonContainer>
        <ModalButtonContainer
          name="modalButtonSecondaryTrigger"
          target={target}
          buttonClasses={secondaryClasses}
          _props={{ "data-testid": "open-modal-from-button-secondary" }}
        >
          {secondaryLabel}
        </ModalButtonContainer>
        <Action
          name="closeModalButtonTarget"
          close={target}
          classes="btn-outline theme-danger"
          _props={{ "data-testid": "close-modal-target-outside" }}
        >
          Close target
        </Action>
      </ControlBar>

      <ModalContainer
        name="modalButtonTarget"
        showClose={showClose}
        modalClasses={modalClasses}
        _props={{ "data-testid": "modal-button-dialog" }}
      >
        <Slot container="header" className="fw-semibold">
          {header}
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
            classes="btn-sm btn-outline theme-secondary"
            _props={{ "data-testid": "close-modal-target" }}
          >
            Dismiss
          </Action>
        </Slot>
      </ModalContainer>
    </StoryFrame>
  );
}
