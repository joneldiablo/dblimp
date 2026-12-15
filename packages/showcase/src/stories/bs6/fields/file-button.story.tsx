import { FileButtonField } from "@dblimp/bs6";

import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export default function FileButtonFieldStory() {
  const value = useFieldValue<unknown>("avatar", []);
  return (
    <div data-testid="story-file-button" className="p-2">
      <FileButtonField
        name="avatar"
        label="Upload avatar"
        accept="image/*"
        classes="btn-primary"
        message="Button-styled file picker built on DropFileField."
        _propsControl={{ "data-testid": "file-button-input" }}
      >
        <span>Choose file</span>
        <span>Change file</span>
      </FileButtonField>
      <ValuePreview testId="file-button-value" value={value} />
    </div>
  );
}
