import { PasswordStrengthField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  useComponentValue,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Password",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Enter password",
    group: "General",
  },
  {
    name: "segments",
    label: "Segmentos del medidor",
    type: "number",
    default: 4,
    min: 1,
    max: 6,
    step: 1,
    group: "Medidor",
  },
  {
    name: "strengthOptions",
    label: "Opciones Strength (JSON)",
    type: "json",
    default: { minLength: 8 },
    group: "Medidor",
    description:
      "Opciones de bootstrap/js/dist/strength.js (minLength, weights, thresholds, messages, scorer).",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Password is required",
    group: "Validación",
  },
];

export default function PasswordStrengthFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "Password",
    placeholder = "Enter password",
    segments = 4,
    strengthOptions = { minLength: 8 },
    required = false,
    errorMessage = "Password is required",
  } = props;
  const options =
    strengthOptions && typeof strengthOptions === "object"
      ? strengthOptions
      : { minLength: 8 };
  const value = useFieldValue("strengthDemo", "");
  const strength = useComponentValue("strength", "strengthDemo", null);
  useFieldPropSync("strengthDemo", { value: "" });

  return (
    <div data-testid="story-password-strength" className="p-2">
      <PasswordStrengthField
        name="strengthDemo"
        label={label}
        placeholder={placeholder}
        segments={Number(segments) || 4}
        strengthOptions={options}
        required={required}
        errorMessage={errorMessage}
        message="Uses BS6 strength.js plugin; emits change/strength/update events."
      />
      <ValuePreview testId="password-strength-value" value={value} />
      <ValuePreview
        testId="password-strength-level"
        label="Último strength"
        value={strength}
      />
    </div>
  );
}
