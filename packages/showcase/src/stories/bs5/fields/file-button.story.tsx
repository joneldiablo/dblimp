import FileButtonFieldComp from "@dblimp/bs5/fields/file-button-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Elegir archivo",
    group: "General",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "btn-primary",
    group: "Estilos",
  },
  {
    name: "accept",
    label: "Acepta",
    type: "string",
    default: ".txt,.json",
    group: "Archivo",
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

export default function FileButtonStory(props: Record<string, any> = {}) {
  const {
    label = "Elegir archivo",
    classes = "btn-primary",
    accept = ".txt,.json",
    multiple = false,
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  return (
    <div data-testid="story-file-button" className="p-3">
      <div className="col-12 col-md-6">
        <FileButtonFieldComp
          name="bs5FileButtonDemo"
          type="file"
          label={label}
          classes={classes}
          accept={accept}
          multiple={multiple}
          required={required}
          disabled={disabled}
          controlClasses={controlClasses || undefined}
          _propsControl={{ "data-testid": "file-button-input" }}
        />
        <p className="small text-muted mt-2 mb-0">
          FileButtonField renderiza un botón con input de archivo superpuesto.
        </p>
      </div>
    </div>
  );
}
