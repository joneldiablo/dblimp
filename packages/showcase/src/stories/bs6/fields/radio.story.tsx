import { RadioField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const SIZE_OPTIONS = [
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
];

const PLAN_OPTIONS = [
  { value: "free", label: "Free" },
  { value: "basic", label: "Basic" },
  { value: "pro", label: "Pro" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Size",
    group: "Radio options",
  },
  {
    name: "options",
    label: "Opciones Size",
    type: "json",
    default: SIZE_OPTIONS,
    group: "Radio options",
    description: "Array JSON de opciones { value, label }.",
  },
  {
    name: "value",
    label: "Selección Size",
    type: "select",
    default: "m",
    options: [
      { label: "Small", value: "s" },
      { label: "Medium", value: "m" },
      { label: "Large", value: "l" },
    ],
    group: "Radio options",
  },
  {
    name: "inline",
    type: "boolean",
    default: true,
    group: "Radio options",
    description: "Muestra las opciones en línea.",
  },
  {
    name: "planLabel",
    label: "Label Plan",
    type: "string",
    default: "Plan",
    group: "Formato botón",
  },
  {
    name: "planOptions",
    label: "Opciones Plan",
    type: "json",
    default: PLAN_OPTIONS,
    group: "Formato botón",
    description: "Array JSON de opciones { value, label }.",
  },
  {
    name: "planValue",
    label: "Selección Plan",
    type: "select",
    default: "free",
    options: [
      { label: "Free", value: "free" },
      { label: "Basic", value: "basic" },
      { label: "Pro", value: "pro" },
    ],
    group: "Formato botón",
  },
  {
    name: "planFormat",
    label: "Formato Plan",
    type: "select",
    default: "button",
    options: [
      { label: "Radio por defecto", value: "" },
      { label: "Botón", value: "button" },
      { label: "Switch", value: "switch" },
    ],
    group: "Formato botón",
  },
];

export default function RadioFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Size",
    options = SIZE_OPTIONS,
    value: sizeDefault = "m",
    inline = true,
    planLabel = "Plan",
    planOptions = PLAN_OPTIONS,
    planValue = "free",
    planFormat = "button",
  } = props;
  const normalizedSizeOptions = Array.isArray(options)
    ? options
    : SIZE_OPTIONS;
  const normalizedPlanOptions = Array.isArray(planOptions)
    ? planOptions
    : PLAN_OPTIONS;
  const size = useFieldValue("size", sizeDefault);
  const plan = useFieldValue("plan", planValue);

  useFieldPropSync("size", {
    value: sizeDefault,
    options: normalizedSizeOptions,
  });
  useFieldPropSync("plan", {
    value: planValue,
    options: normalizedPlanOptions,
  });

  return (
    <div data-testid="story-radio" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Radio options</h6>
          <RadioField
            name="size"
            label={label}
            inline={inline}
            default={sizeDefault}
            options={normalizedSizeOptions}
            message="RadioField emits change.size on selection."
          />
          <ValuePreview testId="radio-size-value" value={size} />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Button format</h6>
          <RadioField
            name="plan"
            label={planLabel}
            format={planFormat || undefined}
            default={planValue}
            options={normalizedPlanOptions}
          />
          <ValuePreview testId="radio-plan-value" value={plan} />
        </div>
      </div>
    </div>
  );
}
