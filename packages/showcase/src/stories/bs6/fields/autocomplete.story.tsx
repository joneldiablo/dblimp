import { AutocompleteField } from "@dblimp/bs6";

import "./_register";
import {
  useComponentValue,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const CITIES = [
  { value: "mx", label: "México" },
  { value: "co", label: "Bogotá" },
  { value: "ar", label: "Buenos Aires" },
  { value: "cl", label: "Santiago" },
  { value: "pe", label: "Lima" },
  { value: "es", label: "Madrid" },
];

export default function AutocompleteFieldStory() {
  const value = useFieldValue("city", "");
  const selected = useComponentValue("select", "city", "");
  const remoteValue = useFieldValue("remoteCity", "");
  const filtered = useComponentValue("filter", "remoteCity", "");
  return (
    <div data-testid="story-autocomplete" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Local filtering</h6>
          <AutocompleteField
            name="city"
            label="City"
            placeholder="Type or focus to filter"
            options={CITIES}
            maxItems={4}
            message="Focus opens the dropdown; selecting emits select.city and change.city."
            _propsControl={{ "data-testid": "autocomplete-input" }}
          />
          <ValuePreview testId="autocomplete-value" value={value} />
          <ValuePreview
            testId="autocomplete-selected"
            label="Último select"
            value={selected}
          />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Remote filtering (forceUseFilter)</h6>
          <AutocompleteField
            name="remoteCity"
            label="Remote city"
            placeholder="Type to emit filter event"
            forceUseFilter
            options={CITIES.slice(0, 3)}
            message="Typing emits filter.remoteCity after 300ms."
            _propsControl={{ "data-testid": "autocomplete-remote-input" }}
          />
          <ValuePreview testId="autocomplete-remote-value" value={remoteValue} />
          <ValuePreview
            testId="autocomplete-filter-value"
            label="Último filter"
            value={filtered}
          />
        </div>
      </div>
    </div>
  );
}
