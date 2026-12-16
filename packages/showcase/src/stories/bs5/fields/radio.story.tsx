import RadioFieldComp from "@dblimp/bs5/fields/radio-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_OPTIONS = [
  { value: "alpha", label: "Alfa" },
  { value: "beta", label: "Beta" },
  { value: "gamma", label: "Gamma" },
];

const OPTION_TESTIDS: Record<string, string> = {
  alpha: "radio-label-alpha",
  beta: "radio-label-beta",
  gamma: "radio-label-gamma",
};

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Plan",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "string",
    default: "beta",
    group: "Datos",
  },
  {
    name: "options",
    label: "Opciones",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Datos",
    description: "Array de { value, label, disabled }.",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "Al cambiar de opción se emite bs5RadioDemo.",
    group: "General",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "readOnly",
    label: "Solo lectura",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "inline",
    label: "Inline",
    type: "boolean",
    default: false,
    group: "Layout",
  },
];

export default function RadioStory(props: Record<string, any> = {}) {
  const {
    label = "Plan",
    default: radioDefault = "beta",
    options = DEFAULT_OPTIONS,
    message = "Al cambiar de opción se emite bs5RadioDemo.",
    required = false,
    disabled = false,
    readOnly = false,
    inline = false,
  } = props;
  const opts = Array.isArray(options) ? options : DEFAULT_OPTIONS;
  const mappedOptions = opts.map((opt: any, index: number) => {
    const value = String(opt?.value ?? index);
    const optionLabel = String(opt?.label ?? value);
    const testId =
      opt?.testId ||
      OPTION_TESTIDS[value] ||
      (opt?.name ? `radio-label-${opt.name}` : undefined);
    return {
      ...opt,
      value: opt?.value ?? value,
      label: testId ? <span data-testid={testId}>{optionLabel}</span> : optionLabel,
    };
  });

  return (
    <div data-testid="story-radio" className="p-3">
      <div data-testid="radio-group" className="col-12 col-md-6">
        <RadioFieldComp
          key={`${String(radioDefault)}-${JSON.stringify(opts)}`}
          name="bs5RadioDemo"
          type="radio"
          label={label}
          default={radioDefault}
          options={mappedOptions}
          message={message}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          inline={inline}
        />
      </div>
    </div>
  );
}
