import { useState } from "react";
import { HiddenField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function HiddenFieldStory() {
  const [token, setToken] = useState("secret-token-123");
  const emitted = useFieldValue("csrfToken", "secret-token-123");
  return (
    <div data-testid="story-hidden" className="p-2">
      <HiddenField
        name="csrfToken"
        value={token}
        _propsControl={{ "data-testid": "hidden-input" }}
      />
      <p className="mb-1 small">
        Hidden input token: <code data-testid="hidden-token">{token}</code>
      </p>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        data-testid="update-hidden"
        onClick={() => {
          const next = `rotated-token-${Date.now() % 1000}`;
          setToken(next);
          emitUpdate("csrfToken", { value: next });
        }}
      >
        Rotate token
      </button>
      <ValuePreview testId="hidden-value" value={emitted} />
    </div>
  );
}
