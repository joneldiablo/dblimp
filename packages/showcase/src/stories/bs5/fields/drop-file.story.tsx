import DropFileFieldComp from "@dblimp/bs5/fields/drop-file-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function DropFileStory() {
  return (
    <div data-testid="story-drop-file" className="p-3">
      <div className="col-12 col-md-6" style={{ minHeight: 160 }}>
        <DropFileFieldComp
          name="bs5DropFileDemo"
          type="file"
          label="Arrastra o suelta un archivo"
          accept=".txt,.json"
          message="DropFileField emite el arreglo de archivos seleccionados."
          _propsControl={{ "data-testid": "drop-file-input" }}
        />
      </div>
    </div>
  );
}
