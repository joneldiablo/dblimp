import { Field } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function FieldStory() {
  const value = useFieldValue("name", "");
  return (
    <form
      data-testid="story-field"
      className="p-2"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field
        name="name"
        label="Name"
        placeholder="Type your name"
        required
        errorMessage="Name is required"
        message="Focus, type, submit empty to validate, or send an external update."
        _propsControl={{ "data-testid": "field-name" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="submit"
          className="btn btn-outline-danger btn-sm"
          data-testid="validate-field"
        >
          Validate
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="update-field"
          onClick={() => emitUpdate("name", { value: "Grace Hopper" })}
        >
          Update value
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="reset-field"
          onClick={() => emitUpdate("name", { reset: true })}
        >
          Reset
        </button>
      </div>
      <ValuePreview testId="field-value" value={value} />
    </form>
  );
}
