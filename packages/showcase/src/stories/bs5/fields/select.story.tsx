import SelectFieldComp from "@dblimp/bs5/fields/select-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const roleOptions = [
  { value: "", label: "Selecciona un rol", disabled: true },
  { value: "dev", label: "Desarrollador" },
  { value: "design", label: "Diseño" },
  { value: "pm", label: "Project Manager" },
];

export default function SelectStory() {
  return (
    <div data-testid="story-select" className="p-3">
      <div className="col-12 col-md-6">
        <SelectFieldComp
          name="bs5SelectDemo"
          type="text"
          label="Rol"
          placeholder="Selecciona un rol"
          options={roleOptions}
          default="dev"
          message="El valor de la opción se emite en el event log."
          _propsControl={{ "data-testid": "select-input" }}
        />
      </div>
    </div>
  );
}
