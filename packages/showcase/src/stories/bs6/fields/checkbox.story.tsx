import { useState } from "react";
import { CheckboxField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const DEFAULT_COLOR_OPTIONS = [
  { value: "red", label: "Red" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "I agree to the terms",
    group: "Checkbox simple",
    description: "Etiqueta del checkbox individual.",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: true,
    group: "Checkbox simple",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Acceptance is required",
    group: "Checkbox simple",
    description: "Texto mostrado al fallar la validación requerida.",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Aplica a ambos checkboxes.",
  },
  {
    name: "colorsLabel",
    label: "Label opciones",
    type: "string",
    default: "Colors",
    group: "Checkbox array",
  },
  {
    name: "colorsInline",
    label: "Inline",
    type: "boolean",
    default: true,
    group: "Checkbox array",
    description: "Muestra las opciones en línea.",
  },
  {
    name: "colorsOptions",
    label: "Opciones",
    type: "json",
    default: DEFAULT_COLOR_OPTIONS,
    group: "Checkbox array",
    description: "Array JSON de opciones { value, label }.",
  },
  {
    name: "colorsDefault",
    label: "Selección inicial",
    type: "json",
    default: ["red"],
    group: "Checkbox array",
    description: "Array JSON con los valores seleccionados inicialmente.",
  },
];

export default function CheckboxFieldStory(props: Record<string, any> = {}) {
  const {
    label = "I agree to the terms",
    required = true,
    errorMessage = "Acceptance is required",
    disabled = false,
    colorsLabel = "Colors",
    colorsInline = true,
    colorsOptions = DEFAULT_COLOR_OPTIONS,
    colorsDefault = ["red"],
  } = props;

  const normalizedColorOptions = Array.isArray(colorsOptions)
    ? colorsOptions
    : DEFAULT_COLOR_OPTIONS;
  const normalizedColorsDefault = Array.isArray(colorsDefault)
    ? colorsDefault
    : ["red"];

  const agree = useFieldValue("agree", false);
  const colors = useFieldValue("colors", normalizedColorsDefault);
  const [singleAgree, setSingleAgree] = useState(false);

  useFieldPropSync("colors", {
    value: normalizedColorsDefault,
    options: normalizedColorOptions,
  });

  return (
    <div data-testid="story-checkbox" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Single checkbox</h6>
          <CheckboxField
            name="agree"
            label={label}
            required={required}
            disabled={disabled}
            errorMessage={errorMessage}
            _propsControl={{ "data-testid": "checkbox-agree" }}
          />
          <button
            type="button"
            className="btn btn-outline theme-secondary btn-sm mt-2"
            data-testid="update-agree"
            onClick={() => {
              setSingleAgree(true);
              emitUpdate("agree", { value: true });
            }}
          >
            Force checked
          </button>
          <ValuePreview testId="checkbox-agree-value" value={agree} />
          <p className="mb-0 small text-body-secondary">
            Forced state: <code>{String(singleAgree)}</code>
          </p>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Option array</h6>
          <div data-testid="checkbox-colors-group">
            <CheckboxField
              name="colors"
              label={colorsLabel}
              inline={colorsInline}
              disabled={disabled}
              default={normalizedColorsDefault}
              options={normalizedColorOptions}
            />
          </div>
          <ValuePreview testId="checkbox-colors-value" value={colors} />
        </div>
      </div>
    </div>
  );
}
