import { DatepickerField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Departure date",
    group: "General",
  },
  {
    name: "selectionMode",
    label: "Modo de selección",
    type: "select",
    default: "single",
    options: [
      { label: "single", value: "single" },
      { label: "multiple", value: "multiple" },
      { label: "multiple-ranged (range)", value: "multiple-ranged" },
    ],
    group: "Datos",
  },
  {
    name: "locale",
    type: "select",
    default: "en-US",
    options: [
      { label: "en-US", value: "en-US" },
      { label: "es-MX", value: "es-MX" },
      { label: "default", value: "default" },
    ],
    group: "Datos",
  },
  {
    name: "displayMonthsCount",
    label: "Meses visibles",
    type: "number",
    default: 1,
    min: 1,
    max: 3,
    step: 1,
    group: "Datos",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Choose a date…",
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
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Choose a valid date",
    group: "Validación",
  },
];

export default function DatepickerFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Departure date",
    selectionMode = "single",
    locale = "en-US",
    displayMonthsCount = 1,
    placeholder = selectionMode === "single" ? "Choose a date…" : "Choose a date range…",
    required = false,
    errorMessage = "Choose a valid date",
  } = props;
  const initialValue = selectionMode === "single" ? "" : [];
  const value = useFieldValue("datepickerDemo", initialValue as any);
  useFieldPropSync("datepickerDemo", { value: initialValue });

  return (
    <div data-testid="story-datepicker" className="p-2">
      <DatepickerField
        key={`datepicker-${selectionMode}`}
        name="datepickerDemo"
        label={label}
        selectionMode={selectionMode}
        locale={locale}
        displayMonthsCount={displayMonthsCount}
        placeholder={placeholder}
        toggleLabel="Choose date"
        required={required}
        errorMessage={errorMessage}
        message="Uses BS6 datepicker.js + vanilla-calendar-pro; emits change/update/open/close."
      />
      <div className="d-flex flex-wrap gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="datepicker-set-single"
          onClick={() => emitUpdate("datepickerDemo", { value: "2026-12-31" })}
        >
          Set 2026-12-31
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="datepicker-set-range"
          onClick={() =>
            emitUpdate("datepickerDemo", {
              value: ["2026-02-01", "2026-02-28"],
            })
          }
        >
          Set range
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="datepicker-clear"
          onClick={() => emitUpdate("datepickerDemo", { clear: true })}
        >
          Clear
        </button>
      </div>
      <ValuePreview testId="datepicker-value" value={value} />
    </div>
  );
}
