import type { ReactNode } from "react";

import Action from "@dblimp/bs5/actions/action";
import OffcanvasContainer from "@dblimp/bs5/containers/offcanvas/offcanvas";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const OFF_CANVAS_NAME = "bs5OffcanvasDemo";

function OffcanvasSlot({
  children,
}: {
  container?: "header" | "body" | "footer" | "content";
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function OffcanvasStory() {
  return (
    <div data-testid="story-offcanvas" className="p-3">
      <Action
        name="bs5OffcanvasOpenButton"
        open={OFF_CANVAS_NAME}
        icon="bars"
        classes="btn btn-primary"
        _props={{ "data-testid": "offcanvas-open" }}
      >
        Abrir drawer
      </Action>

      <OffcanvasContainer
        name={OFF_CANVAS_NAME}
        position="end"
        label="Panel lateral"
        showClose
        _props={{ "data-testid": "offcanvas-panel" }}
      >
        <OffcanvasSlot container="body">
          <p data-testid="offcanvas-body">
            Contenido del offcanvas dentro de un drawer lateral.
          </p>
          <Action
            name="bs5OffcanvasCloseButton"
            close={OFF_CANVAS_NAME}
            classes="btn btn-outline-secondary btn-sm"
            _props={{ "data-testid": "offcanvas-close" }}
          >
            Cerrar panel
          </Action>
        </OffcanvasSlot>
        <OffcanvasSlot container="footer">
          <small className="text-muted">OffcanvasContainer · bs5</small>
        </OffcanvasSlot>
      </OffcanvasContainer>
    </div>
  );
}
