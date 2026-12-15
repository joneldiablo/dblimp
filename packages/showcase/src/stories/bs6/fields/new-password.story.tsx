import { NewPasswordField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

const DEFAULT_PATTERNS = [
  { pattern: ".{8,}", errorMessage: "At least 8 characters" },
  { pattern: "[A-Z]", errorMessage: "At least one uppercase letter" },
  { pattern: "[0-9]", errorMessage: "At least one number" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Password",
    group: "General",
  },
  {
    name: "labelRepeat",
    label: "Label repetición",
    type: "string",
    default: "Repeat password",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "New password",
    group: "General",
  },
  {
    name: "placeholderRepeat",
    label: "Placeholder repetición",
    type: "string",
    default: "Repeat password",
    group: "General",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Password does not meet requirements",
    group: "Validación",
  },
  {
    name: "errorMessageRepeat",
    label: "Mensaje de error repetición",
    type: "string",
    default: "Passwords do not match",
    group: "Validación",
  },
  {
    name: "patterns",
    type: "json",
    default: DEFAULT_PATTERNS,
    group: "Validación",
    description: "Array JSON de reglas { pattern, errorMessage }.",
  },
  {
    name: "message",
    type: "textarea",
    default:
      "Emits change.password only when both values match and patterns pass.",
    group: "General",
  },
];

export default function NewPasswordFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "Password",
    labelRepeat = "Repeat password",
    placeholder = "New password",
    placeholderRepeat = "Repeat password",
    errorMessage = "Password does not meet requirements",
    errorMessageRepeat = "Passwords do not match",
    patterns = DEFAULT_PATTERNS,
    message = "Emits change.password only when both values match and patterns pass.",
  } = props;
  const normalizedPatterns = Array.isArray(patterns)
    ? patterns
    : DEFAULT_PATTERNS;
  const value = useFieldValue("password", "");
  return (
    <div data-testid="story-new-password" className="p-2">
      <NewPasswordField
        name="password"
        label={label}
        labelRepeat={labelRepeat}
        placeholder={placeholder}
        placeholderRepeat={placeholderRepeat}
        errorMessage={errorMessage}
        errorMessageRepeat={errorMessageRepeat}
        patterns={normalizedPatterns}
        message={message}
        _propsControl={{ "data-testid": "new-password-input" }}
      />
      <p className="mt-2 mb-0 small text-body-secondary">
        Repeat input name: <code>password-repeat</code>
      </p>
      <ValuePreview testId="new-password-value" value={value} />
    </div>
  );
}
