import { useEffect, useRef, useState } from "react";

import { emitEvent, offEvent, onEvent } from "@dblimp/core";
import { FormContainer } from "@dblimp/core";
import Field from "@dblimp/core/forms/fields/field";
import SelectField from "@dblimp/core/forms/fields/select-field";

import type { StoryAttribute } from "../../../types";
import EventLog, { StoryFrame, registerCore, safeStringify } from "../shared";

registerCore();

const DEFAULT_ROLE_OPTIONS = [
  { label: "Selecciona…", value: "" },
  { label: "Engineer", value: "engineer" },
  { label: "Designer", value: "designer" },
  { label: "PM", value: "pm" },
];

const DEFAULT_FIELDS = [
  { name: "fcName", default: "Ada Lovelace" },
  { name: "fcRole", default: "engineer" },
  { name: "fcEmail" },
];

const DEFAULT_FIELD_LABELS = { name: "Nombre", role: "Rol", email: "Email" };

export const attributes: StoryAttribute[] = [
  {
    name: "fields",
    label: "Fields (defaults)",
    type: "json",
    default: DEFAULT_FIELDS,
    group: "Formulario",
    description: "Array de definiciones con name/default para el FormContainer.",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "",
    group: "Formulario",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-3 border rounded bg-body-tertiary",
    group: "Estilos",
  },
  {
    name: "fieldLabels",
    label: "Labels de campos",
    type: "json",
    default: DEFAULT_FIELD_LABELS,
    group: "Campos",
  },
  {
    name: "roleOptions",
    label: "Opciones de rol",
    type: "json",
    default: DEFAULT_ROLE_OPTIONS,
    group: "Campos",
  },
];

export default function FormContainerStory(props: Record<string, any> = {}) {
  const {
    fields: fieldsProp = DEFAULT_FIELDS,
    label = "",
    classes = "p-3 border rounded bg-body-tertiary",
    fieldLabels: labelsProp = DEFAULT_FIELD_LABELS,
    roleOptions: roleOptionsProp = DEFAULT_ROLE_OPTIONS,
  } = props;
  const fieldsConfig = Array.isArray(fieldsProp) ? fieldsProp : DEFAULT_FIELDS;
  const labels =
    labelsProp && typeof labelsProp === "object"
      ? labelsProp
      : DEFAULT_FIELD_LABELS;
  const roleOptions = Array.isArray(roleOptionsProp)
    ? roleOptionsProp
    : DEFAULT_ROLE_OPTIONS;
  const ownerRef = useRef(`fc-story-${Math.random().toString(36).slice(2)}`);
  const [dataPreview, setDataPreview] = useState("{}");

  useEffect(() => {
    const owner = ownerRef.current;
    const updatePreview = (payload: unknown) =>
      setDataPreview(safeStringify(payload));
    onEvent("change.formcontainer-demo", updatePreview, owner);
    onEvent("valid.formcontainer-demo", updatePreview, owner);
    return () => {
      offEvent("change.formcontainer-demo", owner);
      offEvent("valid.formcontainer-demo", owner);
    };
  }, []);

  return (
    <StoryFrame
      testId="story-containers-form-container"
      title="FormContainer"
      description="FormContainer coordina fields por eventHandler (update/change/valid/invalid) y renderiza el <form> contenedor."
    >
      <div className="d-flex flex-wrap gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fc-fill"
          onClick={() =>
            emitEvent("update.formcontainer-demo", {
              data: {
                fcName: "Grace Hopper",
                fcRole: "engineer",
                fcEmail: "grace@example.com",
              },
            })
          }
        >
          Actualizar datos (update)
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fc-reset"
          onClick={() =>
            emitEvent("update.formcontainer-demo", { reset: true })
          }
        >
          Reset
        </button>
        <span className="badge text-bg-light" data-testid="fc-data-preview">
          {dataPreview}
        </span>
      </div>

      <FormContainer
        key={`formcontainer-${JSON.stringify(fieldsConfig)}`}
        name="formcontainer-demo"
        label={label || undefined}
        fields={fieldsConfig}
        classes={classes}
        _props={{ "data-testid": "form-container-root" }}
      >
        <div className="row g-2">
          <div className="col-12 col-md-6">
            <Field
              name="fcName"
              type="text"
              label={labels.name ?? "Nombre"}
              placeholder="Nombre"
              floating={false}
              required
              errorMessage="Nombre requerido"
            />
          </div>
          <div className="col-12 col-md-6">
            <SelectField
              name="fcRole"
              type="text"
              label={labels.role ?? "Rol"}
              placeholder="Rol"
              floating={false}
              options={roleOptions}
            />
          </div>
          <div className="col-12">
            <Field
              name="fcEmail"
              type="email"
              label={labels.email ?? "Email"}
              placeholder="nombre@ejemplo.com"
              floating={false}
              required
              errorMessage="Email inválido"
            />
          </div>
          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary"
              data-testid="fc-submit"
            >
              Enviar
            </button>
          </div>
        </div>
      </FormContainer>

      <EventLog
        title="Eventos de FormContainer"
        testId="fc-event-log"
        events={[
          "formcontainer-demo",
          "change.formcontainer-demo",
          "valid.formcontainer-demo",
          "invalid.formcontainer-demo",
        ]}
      />
    </StoryFrame>
  );
}
