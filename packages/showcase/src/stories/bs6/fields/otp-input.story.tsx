import { OTPInputField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useComponentValue,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Verification code",
    group: "General",
  },
  {
    name: "length",
    label: "Longitud",
    type: "number",
    default: 6,
    min: 4,
    max: 8,
    step: 1,
    group: "OTP",
  },
  {
    name: "groups",
    label: "Grupos (JSON)",
    type: "json",
    default: null,
    group: "OTP",
    description: 'Ej. [3, 3] para insertar separador entre grupos; null sin grupos.',
  },
  {
    name: "separator",
    label: "Separador",
    type: "string",
    default: "·",
    group: "OTP",
  },
  {
    name: "otpType",
    label: "Tipo de caracteres",
    type: "select",
    default: "numeric",
    options: [
      { label: "numeric", value: "numeric" },
      { label: "alphanumeric", value: "alphanumeric" },
      { label: "alpha", value: "alpha" },
    ],
    group: "OTP",
  },
  {
    name: "mask",
    label: "Mask (bullets)",
    type: "boolean",
    default: false,
    group: "OTP",
  },
  {
    name: "connected",
    label: "Connected slots",
    type: "boolean",
    default: false,
    group: "Estilos",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: true,
    group: "Validación",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Enter the complete code",
    group: "Validación",
  },
];

export default function OTPInputFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Verification code",
    length = 6,
    groups = null,
    separator = "·",
    otpType = "numeric",
    mask = false,
    connected = false,
    required = true,
    errorMessage = "Enter the complete code",
  } = props;
  const normalizedGroups = Array.isArray(groups) ? groups : null;
  const value = useFieldValue("otpDemo", "");
  const complete = useComponentValue("complete", "otpDemo", null);
  useFieldPropSync("otpDemo", { value: "" });

  return (
    <div data-testid="story-otp-input" className="p-2">
      <OTPInputField
        key={`otp-${length}-${otpType}`}
        name="otpDemo"
        label={label}
        length={Number(length) || 6}
        groups={normalizedGroups}
        separator={separator}
        otpType={otpType}
        mask={mask}
        connected={connected}
        required={required}
        errorMessage={errorMessage}
        message="Uses BS6 otp-input.js plugin; emits change/update/complete events."
      />
      <div className="d-flex flex-wrap gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="otp-set-value"
          onClick={() =>
            emitUpdate("otpDemo", {
              value: "123456".slice(0, Number(length) || 6),
            })
          }
        >
          Set value
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="otp-clear"
          onClick={() => emitUpdate("otpDemo", { clear: true })}
        >
          Clear
        </button>
      </div>
      <ValuePreview testId="otp-value" value={value} />
      <ValuePreview testId="otp-complete" label="Último complete" value={complete} />
    </div>
  );
}
