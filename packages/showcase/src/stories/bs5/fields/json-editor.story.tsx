import JsonEditorFieldComp from "@dblimp/bs5/fields/json-editor-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function JsonEditorStory() {
  return (
    <div data-testid="story-json-editor" className="p-3">
      <div className="col-12 col-md-6">
        <JsonEditorFieldComp
          name="bs5JsonEditorDemo"
          type="text"
          label="JSON"
          default='{"hello":"world"}'
          message="Implementación placeholder de JsonEditorField (sin editor aún)."
        />
      </div>
    </div>
  );
}
