import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import Action from "@dblimp/bs5/actions/action";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Botón primario",
    group: "Botón principal",
    description: "Contenido del botón principal.",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "button",
    options: [
      { label: "Button", value: "button" },
      { label: "Link", value: "link" },
    ],
    group: "Botón principal",
    description: "Tipo de acción: botón o enlace navegable.",
  },
  {
    name: "to",
    label: "Destino",
    type: "string",
    default: "/action-target",
    group: "Botón principal",
    description: "Ruta usada cuando type es link.",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "",
    group: "Apariencia",
    description: "Icono IcoMoon opcional para el botón principal.",
  },
  {
    name: "status",
    label: "Estado",
    type: "select",
    default: "",
    options: [
      { label: "Ninguno", value: "" },
      { label: "Success", value: "success" },
      { label: "Warning", value: "warning" },
      { label: "Error", value: "error" },
      { label: "Loading", value: "loading" },
    ],
    group: "Apariencia",
    description: "Estado visual opcional del botón principal.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "btn btn-primary",
    group: "Apariencia",
    description: "Clases Bootstrap 5 del botón principal.",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "open",
    label: "Abrir target",
    type: "string",
    default: "",
    group: "Acciones",
    description: "Target que recibe update.<target> { open: true } al hacer click.",
  },
];

function ActionDemo(props: Record<string, any>) {
  const {
    label = "Botón primario",
    type = "button",
    to = "/action-target",
    icon = "",
    status = "",
    classes = "btn btn-primary",
    disabled = false,
    open = "",
  } = props;
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <Action
          name="bs5ActionButton"
          type={type}
          to={type === "link" ? to : undefined}
          navigate={navigate}
          icon={icon || undefined}
          status={status || undefined}
          disabled={disabled}
          open={open || undefined}
          classes={classes}
          _props={{ "data-testid": "action-button" }}
        >
          {label}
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

export default function ActionStory(props: Record<string, any> = {}) {
  return (
    <div data-testid="story-action" className="p-3">
      <MemoryRouter initialEntries={["/actions"]}>
        <ActionDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
