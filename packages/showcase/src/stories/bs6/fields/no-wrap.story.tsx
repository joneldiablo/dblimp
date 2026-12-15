import { NoWrapField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function NoWrapFieldStory() {
  const value = useFieldValue("bare", "bare value");
  return (
    <div data-testid="story-no-wrap" className="p-2">
      <div className="border rounded p-3">
        <NoWrapField
          name="bare"
          label="Bare input"
          placeholder="No outer wrapper"
          default="bare value"
          message="NoWrapField renders only label + control, without .dbl-field-root."
          _propsControl={{ "data-testid": "nowrap-input" }}
        />
      </div>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-nowrap"
        onClick={() => emitUpdate("bare", { value: "updated bare" })}
      >
        Update value
      </button>
      <ValuePreview testId="nowrap-value" value={value} />
    </div>
  );
}
