import { useEffect, useState } from "react";

import Action from "@dblimp/bs6/actions/action";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "./story-kit";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Save changes",
    group: "Botón principal",
    description: "Texto/contenido del botón principal.",
  },
  {
    name: "value",
    label: "Value",
    type: "string",
    default: "save",
    group: "Botón principal",
    description: "Valor enviado en el payload del evento click.",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "check",
    group: "Botón principal",
    description: "Nombre del icono IcoMoon; vacío para ocultarlo.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "btn-solid theme-primary",
    group: "Estilos",
    description: "Clases Bootstrap 6 del botón (btn-solid theme-primary, btn-solid theme-danger, btn-outline theme-success…).",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    default: "",
    options: [
      { label: "none", value: "" },
      { label: "success", value: "success" },
      { label: "error", value: "error" },
      { label: "warning", value: "warning" },
      { label: "loading", value: "loading" },
    ],
    group: "Estado",
    description: "Estado visual del botón de ejemplo (también se puede ciclar localmente).",
  },
  {
    name: "open",
    label: "Open target",
    type: "string",
    default: "actionTarget",
    group: "Eventos",
    description: "Target que recibe update.<target> { open: true } al hacer click; vacío para desactivarlo.",
  },
  {
    name: "close",
    label: "Close target",
    type: "string",
    default: "",
    group: "Eventos",
    description: "Target que recibe update.<target> { open: false } al hacer click; vacío para desactivarlo.",
  },
];

const STATUSES = ["", "success", "error", "warning", "loading"] as const;
type StatusValue = (typeof STATUSES)[number];

const isStatus = (value: unknown): value is StatusValue =>
  typeof value === "string" && (STATUSES as readonly string[]).includes(value);

const statusIndexOf = (value: unknown): number => {
  if (!isStatus(value)) return 0;
  const index = STATUSES.indexOf(value);
  return index >= 0 ? index : 0;
};

export default function ActionStory(props: Record<string, any> = {}) {
  const {
    label = "Save changes",
    value = "save",
    icon = "check",
    classes = "btn-solid theme-primary",
    disabled = false,
    status: statusProp = "",
    open = "actionTarget",
    close = "",
  } = props;
  const [statusIndex, setStatusIndex] = useState(() => statusIndexOf(statusProp));
  const status = STATUSES[statusIndex] || undefined;

  useEffect(() => {
    setStatusIndex(statusIndexOf(statusProp));
  }, [statusProp]);

  return (
    <StoryFrame
      testId="story-action"
      title="Action"
      description="Schema-first Bootstrap 6 button with icon/status slots and click/open/close event emission."
    >
      <ControlBar>
        <Action
          name="primaryAction"
          value={value}
          open={open}
          close={close}
          icon={icon || undefined}
          disabled={disabled}
          classes={classes}
          _props={{ "data-testid": "action-click" }}
        >
          {label}
        </Action>
        <Action
          name="openTargetAction"
          open="actionTarget"
          classes="btn-outline theme-primary"
          _props={{ "data-testid": "action-open" }}
        >
          Open target
        </Action>
        <Action
          name="closeTargetAction"
          close="actionTarget"
          classes="btn-outline theme-secondary"
          _props={{ "data-testid": "action-close" }}
        >
          Close target
        </Action>
        <Action
          name="linkAction"
          type="link"
          to="/detail"
          value="go"
          classes="btn-link"
          _props={{ "data-testid": "action-link" }}
        >
          Link action
        </Action>
        <Action
          name="disabledAction"
          disabled
          classes="btn-solid theme-secondary"
          _props={{ "data-testid": "action-disabled" }}
        >
          Disabled
        </Action>
      </ControlBar>

      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="cycle-status"
          onClick={() => setStatusIndex((i) => (i + 1) % STATUSES.length)}
        >
          Cycle status ({status ?? "none"})
        </button>
      </ControlBar>

      <div className="d-flex flex-wrap gap-2 align-items-center">
        <Action
          name="statusAction"
          status={status}
          value={status ?? "idle"}
          classes="btn-outline theme-success"
          _props={{ "data-testid": "action-status" }}
        >
          Status action
        </Action>
        <span className="small text-body-secondary" data-testid="action-status-label">
          Current status: {status ?? "none"}
        </span>
      </div>

      <div
        className="border rounded p-3 bg-light small"
        data-testid="action-feedback"
      >
        Clicks emit <code>click.&lt;name&gt;</code>; open/close props also emit
        <code> update.&lt;target&gt;</code>. Inspect the event log panel.
      </div>
    </StoryFrame>
  );
}
