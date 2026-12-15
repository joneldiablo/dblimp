import { useRef, useState } from "react";

import AlertContainer from "@dblimp/bs6/containers/alert-container/alert-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

const COLORS = ["primary", "success", "warning", "danger", "info"] as const;

export default function AlertStory() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [colorIndex, setColorIndex] = useState(2);
  const [instanceKey, setInstanceKey] = useState(0);
  const color = COLORS[colorIndex];

  const dismiss = () => {
    const closeButton = rootRef.current?.querySelector<HTMLButtonElement>(
      ".alert .btn-close"
    );
    closeButton?.click();
  };

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-alert"
        title="AlertContainer"
        description="Dismissible Bootstrap 6 alert with theme tokens, icon slot and close event."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="cycle-alert-color"
            onClick={() =>
              setColorIndex((i) => (i + 1) % COLORS.length)
            }
          >
            Cycle color ({color})
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            data-testid="dismiss-alert"
            onClick={dismiss}
          >
            Dismiss alert
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-testid="reset-alert"
            onClick={() => setInstanceKey((k) => k + 1)}
          >
            Reset alert
          </button>
        </ControlBar>

        <AlertContainer
          key={instanceKey}
          name="alertDemo"
          label="Heads up"
          content={`Alert demo (${color}). Closing emits close.alertDemo and hides the alert.`}
          icon="info"
          color={color}
          showClose
          _props={{ "data-testid": "alert-box" }}
        />

        <p className="small text-muted mb-0" data-testid="alert-hint">
          Use Reset after dismissing to mount a fresh alert instance.
        </p>
      </StoryFrame>
    </div>
  );
}
