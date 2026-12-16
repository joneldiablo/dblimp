import { useEffect, useRef, useState } from "react";

import { emitEvent, offEvent, onEvent } from "@dblimp/core";
import Field from "@dblimp/core/forms/fields/field";
import SelectField from "@dblimp/core/forms/fields/select-field";
import TextareaField from "@dblimp/core/forms/fields/textarea-field";
import CheckboxField from "@dblimp/core/forms/fields/checkbox-field";
import RadioField from "@dblimp/core/forms/fields/radio-field";

import type { StoryAttribute } from "../../../types";
import EventLog, { StoryFrame, registerCore, safeStringify } from "../shared";

registerCore();

const watchedChannels = [
  "field-demo",
  "select-demo",
  "textarea-demo",
  "checkbox-demo",
  "radio-demo",
];

export const attributes: StoryAttribute[] = [
  {
    name: "textLabel",
    label: "Label Field",
    type: "string",
    default: "Field",
    group: "Field",
  },
  {
    name: "textPlaceholder",
    label: "Placeholder Field",
    type: "string",
    default: "Escribe algo",
    group: "Field",
  },
  {
    name: "textDefault",
    label: "Default Field",
    type: "string",
    default: "Hola",
    group: "Field",
  },
  {
    name: "selectLabel",
    label: "Label SelectField",
    type: "string",
    default: "SelectField",
    group: "SelectField",
  },
  {
    name: "selectDefault",
    label: "Default SelectField",
    type: "string",
    default: "a",
    group: "SelectField",
  },
  {
    name: "textareaLabel",
    label: "Label TextareaField",
    type: "string",
    default: "TextareaField",
    group: "TextareaField",
  },
  {
    name: "textareaRows",
    label: "Filas TextareaField",
    type: "number",
    default: 3,
    min: 1,
    max: 8,
    step: 1,
    group: "TextareaField",
  },
  {
    name: "checkboxLabel",
    label: "Label CheckboxField",
    type: "string",
    default: "CheckboxField",
    group: "CheckboxField",
  },
];

export default function FieldsStory(props: Record<string, any> = {}) {
  const {
    textLabel = "Field",
    textPlaceholder = "Escribe algo",
    textDefault = "Hola",
    selectLabel = "SelectField",
    selectDefault = "a",
    textareaLabel = "TextareaField",
    textareaRows = 3,
    checkboxLabel = "CheckboxField",
  } = props;
  const ownerRef = useRef(`fields-story-${Math.random().toString(36).slice(2)}`);
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const owner = ownerRef.current;
    watchedChannels.forEach((channel) => {
      onEvent(
        channel,
        (payload: unknown) => {
          const data = (payload ?? {}) as Record<string, unknown>;
          setValues((prev) => ({
            ...prev,
            [channel]: safeStringify(data[channel] ?? payload),
          }));
        },
        owner
      );
    });
    return () =>
      watchedChannels.forEach((channel) => offEvent(channel, owner));
  }, []);

  return (
    <StoryFrame
      testId="story-forms-fields"
      title="Fields (core)"
      description="Campos de @dblimp/core independientes: emiten su canal crudo <name> (debounced 300ms) y responden a update.<name>."
    >
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fields-update-programmatic"
          onClick={() => {
            emitEvent("update.field-demo", { value: "Valor programático" });
            emitEvent("update.select-demo", { value: "b" });
            emitEvent("update.textarea-demo", { value: "Texto actualizado" });
            emitEvent("update.checkbox-demo", { value: true });
            emitEvent("update.radio-demo", { value: "two" });
          }}
        >
          update.* programático
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fields-reset"
          onClick={() => {
            emitEvent("update.field-demo", { reset: true });
            emitEvent("update.select-demo", { reset: true });
            emitEvent("update.textarea-demo", { reset: true });
            emitEvent("update.checkbox-demo", { reset: true });
            emitEvent("update.radio-demo", { reset: true });
          }}
        >
          reset
        </button>
      </div>

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <Field
            key={`text-${textDefault}`}
            name="field-demo"
            type="text"
            label={textLabel}
            placeholder={textPlaceholder}
            floating={false}
            default={textDefault}
            message="Campo de texto base"
            _propsControl={{ "data-testid": "field-input" }}
          />
        </div>
        <div className="col-12 col-md-6">
          <SelectField
            key={`select-${selectDefault}`}
            name="select-demo"
            type="text"
            label={selectLabel}
            floating={false}
            default={selectDefault}
            options={[
              { label: "Opción A", value: "a" },
              { label: "Opción B", value: "b" },
              { label: "Opción C", value: "c" },
            ]}
            _propsControl={{ "data-testid": "select-input" }}
          />
        </div>
        <div className="col-12 col-md-6">
          <TextareaField
            name="textarea-demo"
            type="text"
            label={textareaLabel}
            floating={false}
            rows={Math.max(1, Number(textareaRows) || 3)}
            default="Notas iniciales"
            _propsControl={{ "data-testid": "textarea-input" }}
          />
        </div>
        <div className="col-12 col-md-6">
          <CheckboxField
            name="checkbox-demo"
            type="checkbox"
            label={checkboxLabel}
            labelInline
            default={false}
            _propsControl={{ "data-testid": "checkbox-input" }}
          />
          <div className="mt-3">
            <RadioField
              name="radio-demo"
              type="radio"
              label="RadioField"
              inline
              options={[
                { label: "Uno", value: "one" },
                { label: "Dos", value: "two" },
                { label: "Tres", value: "three" },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header small fw-semibold">
          Valores recibidos por canal crudo &lt;name&gt; (editar o
          update.*; update.* solo cambia el input)
        </div>
        <div className="card-body">
          <pre
            className="small mb-0 text-break"
            data-testid="fields-values-preview"
          >
            {JSON.stringify(values, null, 2)}
          </pre>
        </div>
      </div>

      <EventLog
        title="Eventos crudos de fields"
        testId="fields-event-log"
        events={watchedChannels}
      />
    </StoryFrame>
  );
}
