import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import Action from "@dblimp/bs5/actions/action";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

function ActionDemo() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <Action
          name="bs5ActionButton"
          classes="btn btn-primary"
          _props={{ "data-testid": "action-button" }}
        >
          Botón primario
        </Action>
        <Action
          name="bs5ActionIcon"
          icon="home"
          status="success"
          classes="btn btn-outline-success"
          _props={{ "data-testid": "action-icon" }}
        >
          Con icono
        </Action>
        <Action
          name="bs5ActionLink"
          type="link"
          to="/action-target"
          navigate={navigate}
          classes="btn btn-link"
          _props={{ "data-testid": "action-link" }}
        >
          Ir a destino
        </Action>
        <Action
          name="bs5ActionDisabled"
          disabled
          classes="btn btn-secondary"
          _props={{ "data-testid": "action-disabled" }}
        >
          Deshabilitado
        </Action>
      </div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <Action
          name="bs5ActionSuccess"
          status="success"
          classes="btn btn-sm btn-outline-success"
        >
          Éxito
        </Action>
        <Action
          name="bs5ActionWarning"
          status="warning"
          classes="btn btn-sm btn-outline-warning"
        >
          Atención
        </Action>
        <Action
          name="bs5ActionError"
          status="error"
          classes="btn btn-sm btn-outline-danger"
        >
          Error
        </Action>
        <Action
          name="bs5ActionLoading"
          status="loading"
          classes="btn btn-sm btn-outline-secondary"
          disabled
        >
          Cargando
        </Action>
      </div>
      <p className="mb-0 small text-muted">
        Ruta actual:{" "}
        <code data-testid="action-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function ActionStory() {
  return (
    <div data-testid="story-action" className="p-3">
      <MemoryRouter initialEntries={["/actions"]}>
        <ActionDemo />
      </MemoryRouter>
    </div>
  );
}
