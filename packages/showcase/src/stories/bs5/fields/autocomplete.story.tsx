import AutocompleteFieldComp from "@dblimp/bs5/fields/autocomplete-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "cherry", label: "Cherry" },
  { value: "coconut", label: "Coconut" },
  { value: "date", label: "Date" },
  { value: "dragonfruit", label: "Dragonfruit" },
];

export default function AutocompleteStory() {
  return (
    <div data-testid="story-autocomplete" className="p-3">
      <div className="col-12 col-md-6">
        <AutocompleteFieldComp
          name="bs5AutocompleteDemo"
          type="text"
          label="Fruta"
          placeholder="Escribe para filtrar"
          options={fruitOptions}
          maxItems={4}
          message="Al enfocar se abre el dropdown; al elegir se emite el valor."
          _propsControl={{ "data-testid": "autocomplete-input" }}
        />
      </div>
    </div>
  );
}
