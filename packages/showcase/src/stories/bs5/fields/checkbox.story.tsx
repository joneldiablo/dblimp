import CheckboxFieldComp from "@dblimp/bs5/fields/checkbox-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function CheckboxStory() {
  return (
    <div data-testid="story-checkbox" className="p-3">
      <div className="mb-4">
        <CheckboxFieldComp
          name="bs5CheckboxSingle"
          type="checkbox"
          label="Acepto los términos y condiciones"
          default={false}
          message="Checkbox individual: emite booleano."
          _propsControl={{ "data-testid": "checkbox-input" }}
        />
      </div>
      <div data-testid="checkbox-group">
        <CheckboxFieldComp
          name="bs5CheckboxGroup"
          type="checkbox"
          label="Tecnologías"
          default={["React"]}
          options={[
            { value: "React", label: <span data-testid="checkbox-opt-react">React</span> },
            { value: "Vue", label: <span data-testid="checkbox-opt-vue">Vue</span> },
            { value: "Svelte", label: <span data-testid="checkbox-opt-svelte">Svelte</span> },
          ]}
          message="Grupo: emite un arreglo con los valores marcados."
        />
      </div>
    </div>
  );
}
