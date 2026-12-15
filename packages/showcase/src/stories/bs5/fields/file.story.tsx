import { useEffect, useState, type ComponentType } from "react";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Archivo",
    group: "General",
  },
  {
    name: "accept",
    label: "Acepta",
    type: "string",
    default: ".txt,.json",
    group: "Archivo",
  },
  {
    name: "format",
    label: "Formato de lectura",
    type: "select",
    default: "text",
    options: [
      { label: "Base64", value: "base64" },
      { label: "Text", value: "text" },
      { label: "Zip", value: "zip" },
      { label: "ArrayBuffer", value: "arrayBuffer" },
      { label: "Blob", value: "blob" },
    ],
    group: "Archivo",
    description: "Formato de lectura del archivo seleccionado.",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "FileField lee el archivo (texto/base64) y emite su contenido.",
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
    name: "hidden",
    label: "Oculto",
    type: "boolean",
    default: false,
    group: "Estado",
  },
];

export default function FileStory(props: Record<string, any> = {}) {
  const {
    label = "Archivo",
    accept = ".txt,.json",
    format = "text",
    message = "FileField lee el archivo (texto/base64) y emite su contenido.",
    multiple = false,
    required = false,
    disabled = false,
    hidden = false,
  } = props;
  const [FileFieldComp, setFileFieldComp] = useState<ComponentType<any> | null>(
    null
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("@dblimp/bs5/fields/file-field")
      .then((mod) => {
        if (cancelled) return;
        setFileFieldComp(() => mod.default as ComponentType<any>);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div data-testid="story-file" className="p-3">
      <div className="col-12 col-md-6">
        {loadError ? (
          <div
            className="alert alert-warning mb-0"
            data-testid="file-unavailable"
          >
            FileField no pudo cargarse en este navegador: {loadError}
          </div>
        ) : FileFieldComp ? (
          <FileFieldComp
            key={`${format}-${String(hidden)}`}
            name="bs5FileDemo"
            type="file"
            label={label}
            accept={accept}
            format={format}
            message={message}
            multiple={multiple}
            required={required}
            disabled={disabled}
            hidden={hidden}
            _propsControl={{ "data-testid": "file-input" }}
          />
        ) : (
          <p className="small text-muted mb-0" data-testid="file-loading">
            Cargando FileField…
          </p>
        )}
      </div>
    </div>
  );
}
