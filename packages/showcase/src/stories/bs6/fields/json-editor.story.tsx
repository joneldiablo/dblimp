import { useState } from "react";
import { JsonEditorField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate } from "./_helpers";

export default function JsonEditorFieldStory() {
  const [value, setValue] = useState('{"hello":"world"}');
  return (
    <div data-testid="story-json-editor" className="p-2">
      <JsonEditorField
        name="json"
        label="JSON document"
        default={value}
        message="Imperative wrapper placeholder; replace with the real editor."
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-json"
        onClick={() => {
          const next = `{"updated":${Date.now() % 1000}}`;
          setValue(next);
          emitUpdate("json", { value: next });
        }}
      >
        Send update
      </button>
      <p className="mt-3 mb-0 small text-body-secondary" data-testid="json-editor-value">
        Último value enviado: <code>{value}</code>
      </p>
    </div>
  );
}
