import { useEffect, useState } from "react";

import { emitEvent } from "@dblimp/core";
import { TemplateEditorField } from "@dblimp/editor";

import type { StoryAttribute } from "../../../types";
import "../register";

const DEFAULT_VARIABLES = [
  { key: "customer_name", label: "Cliente" },
  { key: "order_id", label: "Pedido" },
];

const DEFAULT_HTML =
  "<p>Hola {customer_name}, tu pedido {order_id} está listo.</p>";

export const events = [
  "change.templateField",
  "invalid.templateField",
  "insertVariable.templateField-editor",
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Email body",
    group: "General",
  },
  {
    name: "value",
    label: "HTML inicial",
    type: "textarea",
    default: DEFAULT_HTML,
    group: "Datos",
  },
  {
    name: "variables",
    type: "json",
    default: DEFAULT_VARIABLES,
    group: "Variables",
  },
  {
    name: "required",
    type: "boolean",
    default: true,
    group: "Validación",
  },
  {
    name: "errorMessage",
    label: "Mensaje de error",
    type: "string",
    default: "El template es requerido",
    group: "Validación",
  },
  {
    name: "message",
    type: "textarea",
    default: "Campo de formulario con validación requerida.",
    group: "General",
  },
  {
    name: "disabled",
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
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const demoUploader = async (
  file: File,
  { onProgress }: { onProgress: (percent: number) => void }
) => {
  await delay(50);
  onProgress(100);
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("File read error"));
    reader.readAsDataURL(file);
  });
  return { url, alt: file.name };
};

export default function TemplateEditorFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "Email body",
    value: valueProp = DEFAULT_HTML,
    variables = DEFAULT_VARIABLES,
    required = true,
    errorMessage = "El template es requerido",
    message = "Campo de formulario con validación requerida.",
    disabled = false,
    readOnly = false,
  } = props;
  const [value, setValue] = useState(String(valueProp ?? DEFAULT_HTML));
  const [lastInvalid, setLastInvalid] = useState(false);

  useEffect(() => {
    setValue(String(valueProp ?? DEFAULT_HTML));
  }, [valueProp]);

  const sendUpdate = () => {
    const next = "<p>Hola {customer_name}, actualizamos tu pedido {order_id}.</p>";
    setValue(next);
    emitEvent("update.templateField", { value: next });
  };

  return (
    <div data-testid="story-template-editor-field" className="p-3">
      <TemplateEditorField
        name="templateField"
        label={label}
        value={value}
        variables={Array.isArray(variables) ? variables : DEFAULT_VARIABLES}
        required={required}
        errorMessage={errorMessage}
        message={message}
        disabled={disabled}
        readOnly={readOnly}
        mediaUploader={demoUploader}
        placeholder="Escribe el email…"
        onChange={(detail) => {
          setValue(detail.html);
          setLastInvalid(!!required && !detail.text.trim());
        }}
      />
      <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="template-field-update"
          onClick={sendUpdate}
        >
          Send update
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="template-field-clear"
          onClick={() => setValue("")}
        >
          Clear value
        </button>
        <span className="badge text-bg-light" data-testid="template-field-invalid">
          invalid: {String(lastInvalid)}
        </span>
      </div>
      <p className="small mt-3 mb-0 text-body-secondary" data-testid="template-field-value">
        Valor actual: <code>{value}</code>
      </p>
    </div>
  );
}
