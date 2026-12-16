import RangeFieldComp from "@dblimp/bs5/fields/range-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_RANGE = [1, 10];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Rango",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "json",
    default: DEFAULT_RANGE,
    group: "Datos",
    description: "Arreglo [min, max].",
  },
  {
    name: "type",
    label: "Tipo",
    type: "select",
    default: "number",
    options: [
      { label: "Number", value: "number" },
      { label: "Date", value: "date" },
      { label: "Time", value: "time" },
    ],
    group: "General",
  },
  {
    name: "divisor",
    label: "Divisor",
    type: "string",
    default: "-",
    group: "Contenido",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "Emite [min, max] cuando ambos valores son números válidos.",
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
];

export default function RangeStory(props: Record<string, any> = {}) {
  const {
    label = "Rango",
    default: rangeDefault = DEFAULT_RANGE,
    type = "number",
    divisor = "-",
    message = "Emite [min, max] cuando ambos valores son números válidos.",
    required = false,
    disabled = false,
  } = props;
  const range =
    Array.isArray(rangeDefault) && rangeDefault.length >= 2
      ? rangeDefault
      : DEFAULT_RANGE;

  return (
    <div data-testid="story-range" className="p-3">
      <div className="col-12 col-md-6">
        <RangeFieldComp
          key={`${type}-${divisor}-${JSON.stringify(range)}`}
          name="bs5RangeDemo"
          type={type}
          label={label}
          default={range}
          divisor={divisor}
          from={{ _propsControl: { "data-testid": "range-from" } }}
          to={{ _propsControl: { "data-testid": "range-to" } }}
          message={message}
          required={required}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
