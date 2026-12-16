import DateRangeFieldComp from "@dblimp/bs5/fields/date-range-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_RANGE = ["2026-01-01", "2026-01-31"];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Periodo",
    group: "General",
  },
  {
    name: "default",
    label: "Valor inicial",
    type: "json",
    default: DEFAULT_RANGE,
    group: "Datos",
    description: "Arreglo [fechaInicio, fechaFin] en formato YYYY-MM-DD.",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "La fecha inicial debe ser anterior a la final",
    group: "Validación",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default:
      "Emite el arreglo [inicio, fin] cuando ambas fechas están completas.",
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
    name: "controlClasses",
    label: "Clases control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function DateRangeStory(props: Record<string, any> = {}) {
  const {
    label = "Periodo",
    default: rangeDefault = DEFAULT_RANGE,
    errorMessage = "La fecha inicial debe ser anterior a la final",
    message = "Emite el arreglo [inicio, fin] cuando ambas fechas están completas.",
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  const range =
    Array.isArray(rangeDefault) && rangeDefault.length >= 2
      ? rangeDefault
      : DEFAULT_RANGE;

  return (
    <div data-testid="story-date-range" className="p-3">
      <div className="col-12 col-md-6">
        <div data-testid="date-range-box">
          <DateRangeFieldComp
            key={JSON.stringify(range)}
            name="bs5DateRangeDemo"
            type="date"
            label={label}
            default={range}
            errorMessage={errorMessage}
            message={message}
            required={required}
            disabled={disabled}
            controlClasses={controlClasses || undefined}
          />
        </div>
        <p className="small text-muted mb-0">
          Inputs: <code>#bs5DateRangeDemo</code> y{" "}
          <code>#bs5DateRangeDemo-end</code>
        </p>
      </div>
    </div>
  );
}
