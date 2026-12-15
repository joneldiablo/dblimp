import { RangeField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const INITIAL: [number, number] = [10, 20];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Amount",
    group: "General",
  },
  {
    name: "default",
    label: "Rango inicial",
    type: "json",
    default: INITIAL,
    group: "Datos",
    description: "Tupla JSON [desde, hasta].",
  },
  {
    name: "from",
    label: "Props input desde",
    type: "json",
    default: { placeholder: "From" },
    group: "Inputs",
    description: "Objeto JSON de props para el NoWrapField inicial (placeholder, label…).",
  },
  {
    name: "to",
    label: "Props input hasta",
    type: "json",
    default: { placeholder: "To" },
    group: "Inputs",
    description: "Objeto JSON de props para el NoWrapField final (placeholder, label…).",
  },
  {
    name: "divisor",
    type: "string",
    default: "–",
    group: "General",
    description: "Texto separador entre ambos inputs.",
  },
  {
    name: "min",
    type: "number",
    default: 0,
    group: "Validación",
    description: "Valor mínimo HTML (0 = sin mínimo).",
  },
  {
    name: "max",
    type: "number",
    default: 0,
    group: "Validación",
    description: "Valor máximo HTML (0 = sin máximo).",
  },
  {
    name: "step",
    type: "number",
    default: 1,
    group: "Validación",
    description: "Incremento del input numérico.",
  },
];

export default function RangeFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Amount",
    default: defaultRange = INITIAL,
    from = { placeholder: "From" },
    to = { placeholder: "To" },
    divisor = "–",
    min = 0,
    max = 0,
    step = 1,
  } = props;
  const normalizedDefault = Array.isArray(defaultRange)
    ? defaultRange
    : INITIAL;
  const normalizedFrom =
    from && typeof from === "object" && !Array.isArray(from)
      ? from
      : { placeholder: "From" };
  const normalizedTo =
    to && typeof to === "object" && !Array.isArray(to)
      ? to
      : { placeholder: "To" };
  const minValue = Number(min);
  const maxValue = Number(max);
  const stepValue = Number(step);

  const value = useFieldValue("amount", normalizedDefault);
  useFieldPropSync("amount", { value: normalizedDefault });

  return (
    <div data-testid="story-range" className="p-2">
      <RangeField
        name="amount"
        label={label}
        default={normalizedDefault}
        from={normalizedFrom}
        to={normalizedTo}
        divisor={divisor}
        min={minValue === 0 ? undefined : minValue}
        max={maxValue === 0 ? undefined : maxValue}
        step={stepValue > 0 ? stepValue : undefined}
        message="Inputs use names amount-fromControl and amount-toControl."
      />
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-range"
        onClick={() => emitUpdate("amount", { value: [5, 15] })}
      >
        Update range
      </button>
      <ValuePreview testId="range-value" value={value} />
    </div>
  );
}
