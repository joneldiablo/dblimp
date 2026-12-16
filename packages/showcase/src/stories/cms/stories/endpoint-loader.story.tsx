import { eventHandler } from "@dblimp/core";
import { EndpointLoader } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

export const events = [
  "loading.endpointLoader",
  "done.endpointLoader",
  "error.endpointLoader",
  "reload.endpointLoader",
];

const DEFAULT_PLACEHOLDER_DATA = [
  { id: 1, name: "item-a", label: "Elemento A" },
  { id: 2, name: "item-b", label: "Elemento B" },
  { id: 3, name: "item-c", label: "Elemento C" },
];

const DEFAULT_TEMPLATE = {
  name: "$element/name",
  tag: "div",
  classes: "badge text-bg-secondary me-2",
  content: "$element/label",
};

export const attributes: StoryAttribute[] = [
  {
    name: "endpoint",
    label: "Endpoint",
    type: "string",
    default: "",
    group: "Carga",
    description: "URL o ruta de appCtrl; vacío usa los datos placeholder.",
  },
  {
    name: "method",
    label: "Método",
    type: "select",
    default: "GET",
    options: [
      { label: "GET", value: "GET" },
      { label: "POST", value: "POST" },
      { label: "PUT", value: "PUT" },
      { label: "PATCH", value: "PATCH" },
      { label: "DELETE", value: "DELETE" },
    ],
    group: "Carga",
  },
  {
    name: "dataPath",
    label: "dataPath",
    type: "string",
    default: "$data",
    group: "Carga",
  },
  {
    name: "loading",
    label: "Loading",
    type: "boolean",
    default: false,
    group: "Carga",
  },
  {
    name: "placeholderData",
    label: "Datos placeholder",
    type: "json",
    default: DEFAULT_PLACEHOLDER_DATA,
    group: "Datos",
    description: "Lista JSON usada mientras no hay endpoint o datos.",
  },
  {
    name: "template",
    label: "Template",
    type: "json",
    default: DEFAULT_TEMPLATE,
    group: "Datos",
    description: "Template JSON de cada elemento.",
  },
  {
    name: "gridClasses",
    label: "Clases de grid",
    type: "string",
    default: "gy-3",
    group: "Estilos",
  },
];

export default function EndpointLoaderStory(props: Record<string, any> = {}) {
  const {
    endpoint = "",
    method = "GET",
    dataPath = "$data",
    loading = false,
    placeholderData: placeholderProp = DEFAULT_PLACEHOLDER_DATA,
    template: templateProp = DEFAULT_TEMPLATE,
    gridClasses = "gy-3",
  } = props;
  const placeholderData = Array.isArray(placeholderProp)
    ? placeholderProp
    : DEFAULT_PLACEHOLDER_DATA;
  const template =
    templateProp &&
    typeof templateProp === "object" &&
    !Array.isArray(templateProp)
      ? templateProp
      : DEFAULT_TEMPLATE;

  return (
    <div data-testid="story-cms" className="p-3">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <h5 className="mb-0">EndpointLoader</h5>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="endpoint-reload"
          onClick={() => eventHandler.dispatch("reload.endpointLoader")}
        >
          Disparar reload
        </button>
      </div>
      <div className="border rounded p-2">
        <EndpointLoader
          key={JSON.stringify([
            endpoint,
            method,
            dataPath,
            loading,
            placeholderData,
            template,
            gridClasses,
          ])}
          name="endpointLoader"
          endpoint={endpoint}
          method={method}
          dataPath={dataPath}
          loading={loading}
          placeholderData={placeholderData}
          template={template}
          gridClasses={gridClasses}
        />
      </div>
    </div>
  );
}
