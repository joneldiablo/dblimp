import { checkbox, hidden, radio, select } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const CheckboxAlias = checkbox;
const RadioAlias = radio;
const SelectAlias = select;
const HiddenAlias = hidden;

const DEFAULT_SELECT_OPTIONS = [
  { value: "alpha", label: "Alpha" },
  { value: "beta", label: "Beta" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "checkboxLabel",
    label: "Label checkbox",
    type: "string",
    default: "Alias checkbox",
    group: "Checkbox",
    description: "Etiqueta del alias checkbox.",
  },
  {
    name: "checkboxDefault",
    label: "Checked inicial",
    type: "boolean",
    default: false,
    group: "Checkbox",
    description: "Estado inicial del checkbox.",
  },
  {
    name: "radioLabel",
    label: "Label radio",
    type: "string",
    default: "Alias radio",
    group: "Radio",
    description: "Etiqueta del alias radio.",
  },
  {
    name: "radioDefault",
    label: "Valor inicial radio",
    type: "select",
    default: "one",
    options: [
      { label: "One", value: "one" },
      { label: "Two", value: "two" },
    ],
    group: "Radio",
  },
  {
    name: "selectLabel",
    label: "Label select",
    type: "string",
    default: "Alias select",
    group: "Select",
    description: "Etiqueta del alias select.",
  },
  {
    name: "selectDefault",
    label: "Valor inicial select",
    type: "select",
    default: "beta",
    options: [
      { label: "Alpha", value: "alpha" },
      { label: "Beta", value: "beta" },
    ],
    group: "Select",
  },
  {
    name: "selectOptions",
    label: "Opciones select",
    type: "json",
    default: DEFAULT_SELECT_OPTIONS,
    group: "Select",
    description: "Array JSON de opciones { value, label }.",
  },
  {
    name: "hiddenValue",
    label: "Valor hidden",
    type: "string",
    default: "hidden-token",
    group: "Hidden",
    description: "Valor del input hidden.",
  },
];

export default function FieldAliasesStory(props: Record<string, any> = {}) {
  const {
    checkboxLabel = "Alias checkbox",
    checkboxDefault = false,
    radioLabel = "Alias radio",
    radioDefault = "one",
    selectLabel = "Alias select",
    selectDefault = "beta",
    selectOptions = DEFAULT_SELECT_OPTIONS,
    hiddenValue = "hidden-token",
  } = props;

  const normalizedSelectOptions = Array.isArray(selectOptions)
    ? selectOptions
    : DEFAULT_SELECT_OPTIONS;

  const checkboxValue = useFieldValue("aliasCheckbox", checkboxDefault);
  const radioValue = useFieldValue("aliasRadio", radioDefault);
  const selectValue = useFieldValue("aliasSelect", selectDefault);
  const hiddenFieldValue = useFieldValue("aliasHidden", hiddenValue);

  useFieldPropSync("aliasCheckbox", { value: checkboxDefault });
  useFieldPropSync("aliasRadio", { value: radioDefault });
  useFieldPropSync("aliasSelect", {
    value: selectDefault,
    options: normalizedSelectOptions,
  });
  useFieldPropSync("aliasHidden", { value: hiddenValue });

  return (
    <div data-testid="story-aliases" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">checkbox alias</h6>
          <div data-testid="alias-checkbox">
            <CheckboxAlias
              name="aliasCheckbox"
              label={checkboxLabel}
              default={checkboxDefault}
              _propsControl={{ "data-testid": "alias-checkbox-input" }}
            />
          </div>
          <ValuePreview testId="alias-checkbox-value" value={checkboxValue} />
        </div>
      </div>
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">radio alias</h6>
          <div data-testid="alias-radio">
            <RadioAlias
              name="aliasRadio"
              label={radioLabel}
              inline
              default={radioDefault}
              options={[
                { value: "one", label: "One" },
                { value: "two", label: "Two" },
              ]}
            />
          </div>
          <ValuePreview testId="alias-radio-value" value={radioValue} />
        </div>
      </div>
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">select alias</h6>
          <div data-testid="alias-select">
            <SelectAlias
              name="aliasSelect"
              label={selectLabel}
              default={selectDefault}
              options={normalizedSelectOptions}
              _propsControl={{ "data-testid": "alias-select-input" }}
            />
          </div>
          <ValuePreview testId="alias-select-value" value={selectValue} />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">hidden alias</h6>
          <div data-testid="alias-hidden">
            <HiddenAlias
              name="aliasHidden"
              value={hiddenValue}
              _propsControl={{ "data-testid": "alias-hidden-input" }}
            />
          </div>
          <ValuePreview testId="alias-hidden-value" value={hiddenFieldValue} />
        </div>
      </div>
    </div>
  );
}
