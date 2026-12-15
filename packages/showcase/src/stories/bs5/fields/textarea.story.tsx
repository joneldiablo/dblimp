import TextareaFieldComp from "@dblimp/bs5/fields/textarea-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function TextareaStory() {
  return (
    <div data-testid="story-textarea" className="p-3">
      <div className="col-12 col-md-6">
        <TextareaFieldComp
          name="bs5TextareaDemo"
          type="text"
          label="Descripción"
          placeholder="Escribe una descripción"
          default="Descripción inicial"
          rows={3}
          cols={30}
          message="Los cambios se emiten como evento bs5TextareaDemo."
          _propsControl={{ "data-testid": "textarea-input" }}
        />
      </div>
    </div>
  );
}
