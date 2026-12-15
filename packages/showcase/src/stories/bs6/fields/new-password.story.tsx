import { NewPasswordField } from "@dblimp/bs6";

import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export default function NewPasswordFieldStory() {
  const value = useFieldValue("password", "");
  return (
    <div data-testid="story-new-password" className="p-2">
      <NewPasswordField
        name="password"
        label="Password"
        labelRepeat="Repeat password"
        placeholder="New password"
        placeholderRepeat="Repeat password"
        errorMessage="Password does not meet requirements"
        errorMessageRepeat="Passwords do not match"
        patterns={[
          { pattern: ".{8,}", errorMessage: "At least 8 characters" },
          { pattern: "[A-Z]", errorMessage: "At least one uppercase letter" },
          { pattern: "[0-9]", errorMessage: "At least one number" },
        ]}
        message="Emits change.password only when both values match and patterns pass."
        _propsControl={{ "data-testid": "new-password-input" }}
      />
      <p className="mt-2 mb-0 small text-body-secondary">
        Repeat input name: <code>password-repeat</code>
      </p>
      <ValuePreview testId="new-password-value" value={value} />
    </div>
  );
}
