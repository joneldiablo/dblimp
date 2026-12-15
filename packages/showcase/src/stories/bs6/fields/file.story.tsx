import { FileField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function FileFieldStory() {
  const value = useFieldValue<unknown>("upload", "");
  return (
    <div data-testid="story-file" className="p-2">
      <FileField
        name="upload"
        label="Upload file"
        accept=".txt,text/plain"
        format="text"
        message="Select a .txt file; change.upload emits its text content."
        _propsControl={{ "data-testid": "file-upload" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="update-file"
          onClick={() => emitUpdate("upload", { value: ["/demo.txt"] })}
        >
          Update to URL
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="reset-file"
          onClick={() => emitUpdate("upload", { reset: true })}
        >
          Reset
        </button>
      </div>
      <ValuePreview testId="file-value" value={value} />
    </div>
  );
}
