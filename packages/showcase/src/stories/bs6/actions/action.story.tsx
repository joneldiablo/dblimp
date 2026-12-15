import { useState } from "react";

import Action from "@dblimp/bs6/actions/action";

import { ControlBar, StoryFrame } from "./story-kit";

const STATUSES = ["", "success", "error", "warning", "loading"] as const;

export default function ActionStory() {
  const [statusIndex, setStatusIndex] = useState(0);
  const status = STATUSES[statusIndex] || undefined;

  return (
    <StoryFrame
      testId="story-action"
      title="Action"
      description="Schema-first Bootstrap 6 button with icon/status slots and click/open/close event emission."
    >
      <ControlBar>
        <Action
          name="primaryAction"
          value="save"
          open="actionTarget"
          icon="check"
          classes="btn-primary"
          _props={{ "data-testid": "action-click" }}
        >
          Save changes
        </Action>
        <Action
          name="openTargetAction"
          open="actionTarget"
          classes="btn-outline-primary"
          _props={{ "data-testid": "action-open" }}
        >
          Open target
        </Action>
        <Action
          name="closeTargetAction"
          close="actionTarget"
          classes="btn-outline-secondary"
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
          classes="btn-secondary"
          _props={{ "data-testid": "action-disabled" }}
        >
          Disabled
        </Action>
      </ControlBar>

      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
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
          classes="btn-outline-success"
          _props={{ "data-testid": "action-status" }}
        >
          Status action
        </Action>
        <span className="small text-muted" data-testid="action-status-label">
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
