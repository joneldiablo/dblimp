import { DropFileField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Document",
    group: "General",
  },
  {
    name: "accept",
    type: "string",
    default: ".txt,.pdf",
    group: "Archivos",
    description: "Tipos aceptados (atributo accept del input).",
  },
  {
    name: "multiple",
    type: "boolean",
    default: true,
    group: "Archivos",
    description: "Permite seleccionar varios archivos.",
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
    name: "readOnly",
    label: "Solo lectura",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "Invalid file",
    group: "Validación",
  },
  {
    name: "message",
    type: "textarea",
    default:
      "Pick or drop files; drag-over toggles the active state.",
    group: "General",
  },
];

export default function DropFileFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Document",
    accept = ".txt,.pdf",
    multiple = true,
    required = false,
    disabled = false,
    readOnly = false,
    errorMessage = "Invalid file",
    message = "Pick or drop files; drag-over toggles the active state.",
  } = props;
  const value = useFieldValue<unknown>("doc", []);
  return (
    <div data-testid="story-drop-file" className="p-2">
      <DropFileField
        name="doc"
        label={label}
        accept={accept}
        multiple={multiple}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        errorMessage={errorMessage}
        message={message}
        _propsControl={{ "data-testid": "drop-file-input" }}
      >
        <span data-testid="drop-file-empty">Drop files here or click to browse</span>
        <span data-testid="drop-file-filled">Files selected</span>
      </DropFileField>
      <ValuePreview testId="drop-file-value" value={value} />
    </div>
  );
}
