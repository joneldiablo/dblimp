import DropFileFieldComp from "@dblimp/bs5/fields/drop-file-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Arrastra o suelta un archivo",
    group: "General",
  },
  {
    name: "accept",
    label: "Acepta",
    type: "string",
    default: ".txt,.json",
    group: "Archivo",
    description: "Tipos/extensiones aceptadas por el input file.",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "DropFileField emite el arreglo de archivos seleccionados.",
    group: "General",
  },
  {
    name: "multiple",
    label: "Múltiple",
    type: "boolean",
    default: false,
    group: "Archivo",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "controlClasses",
    label: "Clases control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function DropFileStory(props: Record<string, any> = {}) {
  const {
    label = "Arrastra o suelta un archivo",
    accept = ".txt,.json",
    message = "DropFileField emite el arreglo de archivos seleccionados.",
    multiple = false,
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  return (
    <div data-testid="story-drop-file" className="p-3">
      <div className="col-12 col-md-6" style={{ minHeight: 160 }}>
        <DropFileFieldComp
          name="bs5DropFileDemo"
          type="file"
          label={label}
          accept={accept}
          message={message}
          multiple={multiple}
          required={required}
          disabled={disabled}
          controlClasses={controlClasses || undefined}
          _propsControl={{ "data-testid": "drop-file-input" }}
        />
      </div>
    </div>
  );
}
