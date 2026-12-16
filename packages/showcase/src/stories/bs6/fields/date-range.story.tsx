import { DateRangeField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const INITIAL: [string, string] = ["2026-01-01", "2026-01-31"];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Date range",
    group: "General",
  },
  {
    name: "default",
    label: "Rango inicial",
    type: "json",
    default: INITIAL,
    group: "Datos",
    description: 'Tupla JSON ["YYYY-MM-DD", "YYYY-MM-DD"].',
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
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Invalid date range",
    group: "Validación",
  },
  {
    name: "message",
    type: "textarea",
    default: "Inputs use names range and range-end (data-dbl-part start/end).",
    group: "General",
  },
  {
    name: "controlClasses",
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function DateRangeFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Date range",
    default: defaultRange = INITIAL,
    required = false,
    disabled = false,
    readOnly = false,
    errorMessage = "Invalid date range",
    message = "Inputs use names range and range-end (data-dbl-part start/end).",
    controlClasses = "",
  } = props;

  const normalizedDefault: [string, string] = Array.isArray(defaultRange)
    ? [String(defaultRange[0] ?? ""), String(defaultRange[1] ?? "")]
    : typeof defaultRange === "string" && defaultRange
      ? [defaultRange, ""]
      : INITIAL;

  const value = useFieldValue("range", normalizedDefault);
  useFieldPropSync("range", { value: normalizedDefault });

  return (
    <div data-testid="story-date-range" className="p-2">
      <DateRangeField
        name="range"
        label={label}
        default={normalizedDefault}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        errorMessage={errorMessage}
        message={message}
        controlClasses={controlClasses}
      />
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mt-3"
        data-testid="update-date-range"
        onClick={() =>
          emitUpdate("range", { value: ["2026-02-01", "2026-02-28"] })
        }
      >
        Update range
      </button>
      <ValuePreview testId="date-range-value" value={value} />
    </div>
  );
}
