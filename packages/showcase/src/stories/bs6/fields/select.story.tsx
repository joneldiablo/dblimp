import { SelectField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function SelectFieldStory() {
  const value = useFieldValue("role", "editor");
  return (
    <div data-testid="story-select" className="p-2">
      <SelectField
        name="role"
        label="Role"
        placeholder="Choose a role"
        default="editor"
        options={[
          { value: "admin", label: "Administrator" },
          { value: "editor", label: "Editor" },
          { value: "viewer", label: "Viewer" },
          { value: "disabled", label: "Disabled option", disabled: true },
        ]}
        message="SelectField emits change.role with the chosen value."
        _propsControl={{ "data-testid": "select-role" }}
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-select"
        onClick={() => emitUpdate("role", { value: "admin" })}
      >
        Update to admin
      </button>
      <ValuePreview testId="select-value" value={value} />
    </div>
  );
}
