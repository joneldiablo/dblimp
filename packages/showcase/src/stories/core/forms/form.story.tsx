import { useEffect, useRef, useState } from "react";

import { Form, emitEvent, offEvent, onEvent } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import EventLog, { StoryFrame, registerCore, safeStringify } from "../shared";

registerCore();

const DEFAULT_FIELDS = [
  {
    type: "Field",
    name: "formName",
    label: "Nombre",
    placeholder: "Tu nombre",
    floating: false,
    required: true,
    errorMessage: "Nombre requerido",
    pattern: ".*\\S.*",
    _propsControl: { "data-testid": "form-name" },
  },
  {
    type: "Field",
    name: "formEmail",
    label: "Email",
    placeholder: "nombre@ejemplo.com",
    floating: false,
    required: true,
    pattern: "[^@\\s]+@[^@\\s]+\\.[^@\\s]+",
    errorMessage: "Email inválido",
    _propsControl: { "data-testid": "form-email" },
  },
  {
    type: "SelectField",
    name: "formRole",
    label: "Rol",
    floating: false,
    options: [
      { label: "Selecciona…", value: "" },
      { label: "Engineer", value: "engineer" },
      { label: "Designer", value: "designer" },
      { label: "PM", value: "pm" },
    ],
    _propsControl: { "data-testid": "form-role" },
  },
  {
    type: "RadioField",
    name: "formPriority",
    label: "Prioridad",
    inline: true,
    default: "normal",
    options: [
      { label: "Baja", value: "low" },
      { label: "Normal", value: "normal" },
      { label: "Alta", value: "high" },
    ],
  },
  {
    type: "CheckboxField",
    name: "formAccept",
    label: "Acepto los términos",
    labelInline: true,
  },
  {
    type: "TextareaField",
    name: "formNotes",
    label: "Notas",
    floating: false,
    rows: 2,
    placeholder: "Comentarios opcionales",
    _propsControl: { "data-testid": "form-notes" },
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "fields",
    label: "Fields (schema)",
    type: "json",
    default: DEFAULT_FIELDS,
    group: "Formulario",
    description:
      "Definiciones schema-first de campos (type, name, label, options, validación).",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Formulario de contacto",
    group: "Formulario",
  },
  {
    name: "labelClasses",
    label: "Clases del label",
    type: "string",
    default: "h6 d-block mb-3",
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases del form",
    type: "string",
    default: "form-demo",
    group: "Estilos",
  },
  {
    name: "submitLabel",
    label: "Texto botón enviar",
    type: "string",
    default: "Enviar",
    group: "Botones",
  },
  {
    name: "resetLabel",
    label: "Texto botón reset",
    type: "string",
    default: "Reset",
    group: "Botones",
  },
];

export default function FormStory(props: Record<string, any> = {}) {
  const {
    fields: fieldsProp = DEFAULT_FIELDS,
    label = "Formulario de contacto",
    labelClasses = "h6 d-block mb-3",
    classes = "form-demo",
    submitLabel = "Enviar",
    resetLabel = "Reset",
  } = props;
  const fieldsConfig = Array.isArray(fieldsProp) ? fieldsProp : DEFAULT_FIELDS;
  const ownerRef = useRef(`form-story-${Math.random().toString(36).slice(2)}`);
  const [dataPreview, setDataPreview] = useState("{}");

  useEffect(() => {
    const owner = ownerRef.current;
    const channels = ["change.form-demo", "valid.form-demo"];
    channels.forEach((channel) => {
      onEvent(
        channel,
        (payload: unknown) => setDataPreview(safeStringify(payload)),
        owner
      );
    });
    return () => channels.forEach((channel) => offEvent(channel, owner));
  }, []);

  return (
    <StoryFrame
      testId="story-forms-form"
      title="Form + fields (core)"
      description="Form schema-driven con Field, SelectField, RadioField, CheckboxField y TextareaField; valida, habilita submit y emite change/valid/submit."
    >
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <div className="p-3 border rounded bg-body-tertiary">
            <Form
              key={`form-${JSON.stringify(fieldsConfig)}`}
              name="form-demo"
              fields={fieldsConfig}
              label={label}
              labelClasses={labelClasses}
              classes={classes}
              _props={{ "data-testid": "form-root" }}
            >
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-testid="form-submit"
                >
                  {submitLabel}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  data-testid="form-reset"
                  onClick={() =>
                    emitEvent("update.form-demo", { reset: true })
                  }
                >
                  {resetLabel}
                </button>
              </div>
            </Form>
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="card">
            <div className="card-header small fw-semibold">
              Estado / payload
            </div>
            <div className="card-body">
              <pre
                className="small mb-0 text-break"
                data-testid="form-data-preview"
              >
                {dataPreview}
              </pre>
            </div>
          </div>
        </div>
      </div>
      <EventLog
        title="Eventos de Form"
        testId="form-event-log"
        max={50}
        events={[
          "change.form-demo",
          "valid.form-demo",
          "invalid.form-demo",
          "form-demo",
        ]}
      />
    </StoryFrame>
  );
}
