import { DropFileField } from "@dblimp/bs6";

import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export default function DropFileFieldStory() {
  const value = useFieldValue<unknown>("doc", []);
  return (
    <div data-testid="story-drop-file" className="p-2">
      <DropFileField
        name="doc"
        label="Document"
        accept=".txt,.pdf"
        multiple
        message="Pick or drop files; drag-over toggles the active state."
        _propsControl={{ "data-testid": "drop-file-input" }}
      >
        <span data-testid="drop-file-empty">Drop files here or click to browse</span>
        <span data-testid="drop-file-filled">Files selected</span>
      </DropFileField>
      <ValuePreview testId="drop-file-value" value={value} />
    </div>
  );
}
