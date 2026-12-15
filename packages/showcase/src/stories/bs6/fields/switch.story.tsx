import { SwitchField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function SwitchFieldStory() {
  const active = useFieldValue("active", false);
  return (
    <div data-testid="story-switch" className="p-2">
      <SwitchField
        name="active"
        label="Active"
        default={false}
        message="SwitchField uses format=switch and BS6 switch wrapper."
        _propsControl={{ "data-testid": "switch-active" }}
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-switch"
        onClick={() => emitUpdate("active", { value: true })}
      >
        Turn on externally
      </button>
      <ValuePreview testId="switch-value" value={active} />
    </div>
  );
}
