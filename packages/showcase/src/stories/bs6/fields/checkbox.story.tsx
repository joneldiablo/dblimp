import { useState } from "react";
import { CheckboxField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function CheckboxFieldStory() {
  const agree = useFieldValue("agree", false);
  const colors = useFieldValue("colors", ["red"]);
  const [singleAgree, setSingleAgree] = useState(false);
  return (
    <div data-testid="story-checkbox" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Single checkbox</h6>
          <CheckboxField
            name="agree"
            label="I agree to the terms"
            required
            errorMessage="Acceptance is required"
            _propsControl={{ "data-testid": "checkbox-agree" }}
          />
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm mt-2"
            data-testid="update-agree"
            onClick={() => {
              setSingleAgree(true);
              emitUpdate("agree", { value: true });
            }}
          >
            Force checked
          </button>
          <ValuePreview testId="checkbox-agree-value" value={agree} />
          <p className="mb-0 small text-body-secondary">
            Forced state: <code>{String(singleAgree)}</code>
          </p>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Option array</h6>
          <div data-testid="checkbox-colors-group">
            <CheckboxField
              name="colors"
              label="Colors"
              inline
              default={["red"]}
              options={[
                { value: "red", label: "Red" },
                { value: "blue", label: "Blue" },
                { value: "green", label: "Green" },
              ]}
            />
          </div>
          <ValuePreview testId="checkbox-colors-value" value={colors} />
        </div>
      </div>
    </div>
  );
}
