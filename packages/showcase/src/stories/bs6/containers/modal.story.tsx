import Action from "@dblimp/bs6/actions/action";
import ModalContainer from "@dblimp/bs6/containers/modal-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

const DEFAULT_HEADER = "Modal demo title";
const DEFAULT_BODY =
  "This panel is a native <dialog> element controlled through the DBLimp event bus.";
const DEFAULT_HINT =
  "Use the header close button, the footer action or the control above to dismiss it.";

export const attributes: StoryAttribute[] = [
  {
    name: "open",
    label: "Open",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Abre o cierra el diálogo mediante la prop open.",
  },
  {
    name: "showClose",
    label: "Mostrar cierre",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Muestra el botón de cierre en el header.",
  },
  {
    name: "header",
    label: "Header",
    type: "string",
    default: DEFAULT_HEADER,
    group: "Contenido",
    description: "Título del header.",
  },
  {
    name: "body",
    label: "Body",
    type: "textarea",
    default: DEFAULT_BODY,
    group: "Contenido",
    description: "Texto principal del body.",
  },
  {
    name: "hint",
    label: "Hint",
    type: "textarea",
    default: DEFAULT_HINT,
    group: "Contenido",
    description: "Texto secundario del body.",
  },
  {
    name: "closeLabel",
    label: "Close label",
    type: "string",
    default: "Close from footer",
    group: "Contenido",
    description: "Texto del botón de cierre del footer.",
  },
  {
    name: "modalClasses",
    label: "Modal classes",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Clases extra del elemento dialog.",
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

export default function ModalStory(props: Record<string, any> = {}) {
  const {
    open = false,
    showClose = true,
    header = DEFAULT_HEADER,
    body = DEFAULT_BODY,
    hint = DEFAULT_HINT,
    closeLabel = "Close from footer",
    modalClasses = "",
    footerClasses = "d-flex justify-content-end gap-2",
  } = props;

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
          classes="btn-solid theme-primary"
          _props={{ "data-testid": "open-modal" }}
        >
          Open modal
        </Action>
        <Action
          name="closeModalAction"
          close="modalDemo"
          classes="btn-outline theme-secondary"
          _props={{ "data-testid": "close-modal-outside" }}
        >
          Close modal
        </Action>
      </ControlBar>

      <p className="small text-body-secondary mb-0" data-testid="modal-hint">
        Actions emit <code>update.modalDemo</code>; the dialog bridge emits
        open/close lifecycle events.
      </p>

      <ModalContainer
        name="modalDemo"
        open={!!open}
        showClose={!!showClose}
        modalClasses={modalClasses}
        footerClasses={footerClasses}
        _props={{ "data-testid": "modal-dialog" }}
      >
        <Slot container="header" className="fw-semibold">
          {header}
        </Slot>
        <Slot container="body">
          {body === DEFAULT_BODY ? (
            <p className="mb-2">
              This panel is a native <code>&lt;dialog&gt;</code> element
              controlled through the DBLimp event bus.
            </p>
          ) : (
            <p className="mb-2">{body}</p>
          )}
          <p className="mb-0 small text-body-secondary">{hint}</p>
        </Slot>
        <Slot container="footer" className={footerClasses}>
          <Action
            name="modalFooterCloseAction"
            close="modalDemo"
            classes="btn-sm btn-outline theme-secondary"
            _props={{ "data-testid": "close-modal" }}
          >
            {closeLabel}
          </Action>
        </Slot>
      </ModalContainer>
    </StoryFrame>
  );
}
