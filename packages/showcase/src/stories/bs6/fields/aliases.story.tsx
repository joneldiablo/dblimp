import { checkbox, hidden, radio, select } from "@dblimp/bs6";

import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

const CheckboxAlias = checkbox;
const RadioAlias = radio;
const SelectAlias = select;
const HiddenAlias = hidden;

export default function FieldAliasesStory() {
  const checkboxValue = useFieldValue("aliasCheckbox", false);
  const radioValue = useFieldValue("aliasRadio", "one");
  const selectValue = useFieldValue("aliasSelect", "beta");
  const hiddenValue = useFieldValue("aliasHidden", "hidden-token");
  return (
    <div data-testid="story-aliases" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">checkbox alias</h6>
          <div data-testid="alias-checkbox">
            <CheckboxAlias
              name="aliasCheckbox"
              label="Alias checkbox"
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
              label="Alias radio"
              inline
              default="one"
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
              label="Alias select"
              default="beta"
              options={[
                { value: "alpha", label: "Alpha" },
                { value: "beta", label: "Beta" },
              ]}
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
              value="hidden-token"
              _propsControl={{ "data-testid": "alias-hidden-input" }}
            />
          </div>
          <ValuePreview testId="alias-hidden-value" value={hiddenValue} />
        </div>
      </div>
    </div>
  );
}
