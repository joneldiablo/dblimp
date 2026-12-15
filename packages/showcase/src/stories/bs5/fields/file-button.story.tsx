import FileButtonFieldComp from "@dblimp/bs5/fields/file-button-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function FileButtonStory() {
  return (
    <div data-testid="story-file-button" className="p-3">
      <div className="col-12 col-md-6">
        <FileButtonFieldComp
          name="bs5FileButtonDemo"
          type="file"
          label="Elegir archivo"
          classes="btn-primary"
          accept=".txt,.json"
          _propsControl={{ "data-testid": "file-button-input" }}
        />
        <p className="small text-muted mt-2 mb-0">
          FileButtonField renderiza un botón con input de archivo superpuesto.
        </p>
      </div>
    </div>
  );
}
