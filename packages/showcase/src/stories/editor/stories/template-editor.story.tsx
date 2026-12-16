import { useEffect, useState } from "react";

import { emitEvent } from "@dblimp/core";
import { TemplateEditor } from "@dblimp/editor";

import type { StoryAttribute } from "../../../types";
import "../register";

const DEFAULT_VARIABLES = [
  {
    key: "customer_name",
    label: "Cliente",
    description: "Nombre del cliente",
    group: "Pedido",
  },
  {
    key: "order_id",
    label: "Pedido",
    description: "Folio del pedido",
    group: "Pedido",
  },
  {
    key: "due_date",
    label: "Fecha límite",
    description: "Fecha de vencimiento",
    group: "Pedido",
  },
  {
    key: "support_email",
    label: "Correo soporte",
    description: "Correo de atención",
    group: "Soporte",
  },
];

const DEFAULT_HTML =
  "<h2>Confirmación de pedido</h2>" +
  "<p>Hola {customer_name}, tu pedido {order_id} está listo.</p>" +
  "<ul><li>Revisa el detalle en <a href=\"https://example.com\">tu cuenta</a>.</li>" +
  "<li>Válido hasta {due_date}.</li></ul>" +
  "<p>¿Dudas? Escríbenos a {support_email}.</p>";

export const events = [
  "change.templateDemo",
  "update.templateDemo",
  "insertVariable.templateDemo",
  "upload.start.templateDemo",
  "upload.progress.templateDemo",
  "upload.end.templateDemo",
  "upload.error.templateDemo",
];

export const attributes: StoryAttribute[] = [
  {
    name: "variables",
    label: "Variables",
    type: "json",
    default: DEFAULT_VARIABLES,
    group: "Variables",
    description: "Variables JSON con key, label, description y group.",
  },
  {
    name: "value",
    label: "HTML inicial",
    type: "textarea",
    default: DEFAULT_HTML,
    group: "Contenido",
    description: "HTML inicial; las variables {key} se convierten en chips.",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Escribe el contenido del template…",
    group: "Contenido",
  },
  {
    name: "variableSyntax",
    label: "Sintaxis de variable",
    type: "select",
    default: "single",
    options: [
      { label: "{variable}", value: "single" },
      { label: "{{variable}}", value: "double" },
    ],
    group: "Variables",
  },
  {
    name: "toolbar",
    label: "Toolbar",
    type: "boolean",
    default: true,
    group: "Editor",
  },
  {
    name: "variableBar",
    label: "Barra de variables",
    type: "boolean",
    default: true,
    group: "Editor",
  },
  {
    name: "allowSourceMode",
    label: "Modo HTML",
    type: "boolean",
    default: true,
    group: "Editor",
  },
  {
    name: "minHeight",
    label: "Alto mínimo",
    type: "number",
    default: 220,
    min: 120,
    max: 600,
    step: 20,
    group: "Editor",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const demoUploader = async (
  file: File,
  { onProgress }: { onProgress: (percent: number) => void }
) => {
  for (const progress of [25, 60, 100]) {
    await delay(70);
    onProgress(progress);
  }
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("File read error"));
    reader.readAsDataURL(file);
  });
  return { url, alt: file.name, title: file.name };
};

export default function TemplateEditorStory(props: Record<string, any> = {}) {
  const {
    variables: variablesProp = DEFAULT_VARIABLES,
    value: valueProp = DEFAULT_HTML,
    placeholder = "Escribe el contenido del template…",
    variableSyntax = "single",
    toolbar = true,
    variableBar = true,
    allowSourceMode = true,
    minHeight = 220,
  } = props;
  const variables = Array.isArray(variablesProp)
    ? variablesProp
    : DEFAULT_VARIABLES;
  const [value, setValue] = useState(String(valueProp ?? DEFAULT_HTML));
  const [lastVariable, setLastVariable] = useState("—");
  const [uploadLog, setUploadLog] = useState<string[]>([]);
  const [updateCount, setUpdateCount] = useState(0);

  useEffect(() => {
    setValue(String(valueProp ?? DEFAULT_HTML));
  }, [valueProp]);

  const sendUpdate = () => {
    const next =
      "<h2>Pedido actualizado</h2>" +
      "<p>Hola {customer_name}, tu pedido {order_id} fue actualizado.</p>" +
      "<p>Gracias por tu compra.</p>";
    setValue(next);
    setUpdateCount((count) => count + 1);
    emitEvent("update.templateDemo", { value: next });
  };

  return (
    <div data-testid="story-template-editor" className="p-3">
      <h5 className="mb-1">TemplateEditor</h5>
      <p className="small text-body-secondary">
        Editor HTML con variables clickeables, toolbar básica, carga de media y
        modo HTML. Inserta variables o sube una imagen para ver eventos.
      </p>
      <div className="border rounded p-2 mb-3">
        <TemplateEditor
          name="templateDemo"
          value={value}
          variables={variables}
          placeholder={placeholder}
          variableSyntax={variableSyntax}
          toolbar={toolbar}
          variableBar={variableBar}
          allowSourceMode={allowSourceMode}
          minHeight={minHeight}
          mediaUploader={demoUploader}
          onChange={(detail) => setValue(detail.html)}
          onInsertVariable={(variable) => setLastVariable(variable.key)}
          onUpload={(detail) => {
            setUploadLog((entries) => [
              ...entries.slice(-4),
              `${detail.phase}${detail.progress !== undefined ? ` ${detail.progress}%` : ""}${detail.url ? " -> media" : ""}${detail.error ? ` (${detail.error})` : ""}`,
            ]);
          }}
        />
      </div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="template-editor-update"
          onClick={sendUpdate}
        >
          Send update
        </button>
        <span className="badge text-bg-light" data-testid="template-editor-last-variable">
          Variable: {lastVariable}
        </span>
        <span className="badge text-bg-light" data-testid="template-editor-update-count">
          Updates: {updateCount}
        </span>
      </div>
      <p className="small mb-1 text-body-secondary" data-testid="template-editor-upload-log">
        Upload: {uploadLog.length ? uploadLog.join(" | ") : "—"}
      </p>
      <pre
        className="small border rounded bg-body-tertiary p-2 mb-0"
        data-testid="template-editor-html"
        style={{ maxHeight: 180, overflow: "auto", whiteSpace: "pre-wrap" }}
      >
        {value}
      </pre>
    </div>
  );
}
