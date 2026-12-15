import FieldComp from "@dblimp/bs5/fields/field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function FieldStory() {
  return (
    <div data-testid="story-field" className="p-3">
      <form
        className="col-12 col-md-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <FieldComp
          name="bs5FieldDemo"
          type="text"
          label="Nombre"
          placeholder="Ej. Ada Lovelace"
          default="Ada Lovelace"
          required
          errorMessage="El nombre es obligatorio"
          message="change se emite a los 300 ms; focus e invalid aparecen en el event log."
          _propsControl={{ "data-testid": "field-input" }}
        />
        <button
          type="submit"
          className="btn btn-sm btn-outline-secondary"
          data-testid="field-submit"
        >
          Validar
        </button>
      </form>
    </div>
  );
}
