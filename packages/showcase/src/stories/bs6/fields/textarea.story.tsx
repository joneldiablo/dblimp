import { TextareaField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function TextareaFieldStory() {
  const value = useFieldValue("notes", "Hello from TextareaField");
  return (
    <div data-testid="story-textarea" className="p-2">
      <TextareaField
        name="notes"
        label="Notes"
        placeholder="Write a short note"
        rows={4}
        cols={40}
        default="Hello from TextareaField"
        message="TextareaField composes the shared field template."
        _propsControl={{ "data-testid": "textarea-notes" }}
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-textarea"
        onClick={() => emitUpdate("notes", { value: "Updated from outside" })}
      >
        Update value
      </button>
      <ValuePreview testId="textarea-value" value={value} />
    </div>
  );
}
