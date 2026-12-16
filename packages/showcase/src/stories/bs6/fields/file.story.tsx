import { FileField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

const FORMAT_OPTIONS = [
  { label: "Text", value: "text" },
  { label: "Base64", value: "base64" },
  { label: "ZIP", value: "zip" },
  { label: "ArrayBuffer", value: "arrayBuffer" },
  { label: "Blob", value: "blob" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Upload file",
    group: "General",
  },
  {
    name: "accept",
    type: "string",
    default: ".txt,text/plain",
    group: "Archivos",
    description: "Tipos aceptados (atributo accept del input).",
  },
  {
    name: "format",
    type: "select",
    default: "text",
    options: FORMAT_OPTIONS,
    group: "Archivos",
    description: "Formato en que se lee el archivo seleccionado.",
  },
  {
    name: "multiple",
    type: "boolean",
    default: false,
    group: "Archivos",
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
    name: "message",
    type: "textarea",
    default: "Select a .txt file; change.upload emits its text content.",
    group: "General",
  },
];

export default function FileFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Upload file",
    accept = ".txt,text/plain",
    format = "text",
    multiple = false,
    required = false,
    disabled = false,
    readOnly = false,
    message = "Select a .txt file; change.upload emits its text content.",
  } = props;
  const value = useFieldValue<unknown>("upload", "");
  return (
    <div data-testid="story-file" className="p-2">
      <FileField
        name="upload"
        label={label}
        accept={accept}
        format={format || "base64"}
        multiple={multiple}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        message={message}
        _propsControl={{ "data-testid": "file-upload" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="update-file"
          onClick={() => emitUpdate("upload", { value: ["/demo.txt"] })}
        >
          Update to URL
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="reset-file"
          onClick={() => emitUpdate("upload", { reset: true })}
        >
          Reset
        </button>
      </div>
      <ValuePreview testId="file-value" value={value} />
    </div>
  );
}
