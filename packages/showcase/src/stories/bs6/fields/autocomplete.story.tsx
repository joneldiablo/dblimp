import { AutocompleteField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  useComponentValue,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const CITIES = [
  { value: "mx", label: "México" },
  { value: "co", label: "Bogotá" },
  { value: "ar", label: "Buenos Aires" },
  { value: "cl", label: "Santiago" },
  { value: "pe", label: "Lima" },
  { value: "es", label: "Madrid" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "City",
    group: "Autocomplete local",
    description: "Etiqueta del campo local.",
  },
  {
    name: "value",
    label: "Valor inicial",
    type: "string",
    default: "",
    group: "Autocomplete local",
    description: "Valor inicial (puede ser value de una opción).",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Type or focus to filter",
    group: "Autocomplete local",
    description: "Placeholder del input.",
  },
  {
    name: "options",
    type: "json",
    default: CITIES,
    group: "Datos",
    description: "Array JSON de opciones { value, label }.",
  },
  {
    name: "maxItems",
    label: "Máximo de items",
    type: "number",
    default: 4,
    min: 1,
    max: 20,
    step: 1,
    group: "Datos",
    description: "Cantidad máxima de opciones visibles antes de mostrar '...'.",
  },
  {
    name: "forceUseFilter",
    label: "Forzar filtro remoto",
    type: "boolean",
    default: false,
    group: "Comportamiento",
    description: "Cuando está activo emite filter.<name> en lugar de filtrar localmente.",
  },
  {
    name: "message",
    type: "textarea",
    default:
      "Focus opens the dropdown; selecting emits select.city and change.city.",
    group: "General",
  },
  {
    name: "remoteLabel",
    label: "Label campo remoto",
    type: "string",
    default: "Remote city",
    group: "Autocomplete remoto",
    description: "Etiqueta del campo con forceUseFilter activo.",
  },
];

export default function AutocompleteFieldStory(
  props: Record<string, any> = {}
) {
  const {
    label = "City",
    value: initialValue = "",
    placeholder = "Type or focus to filter",
    options = CITIES,
    maxItems = 4,
    forceUseFilter = false,
    message = "Focus opens the dropdown; selecting emits select.city and change.city.",
    remoteLabel = "Remote city",
  } = props;

  const normalizedOptions = Array.isArray(options) ? options : CITIES;
  const value = useFieldValue("city", initialValue);
  const selected = useComponentValue("select", "city", "");
  const remoteValue = useFieldValue("remoteCity", "");
  const filtered = useComponentValue("filter", "remoteCity", "");

  useFieldPropSync("city", {
    value: initialValue,
    options: normalizedOptions,
  });

  return (
    <div data-testid="story-autocomplete" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Local filtering</h6>
          <AutocompleteField
            name="city"
            label={label}
            value={initialValue}
            placeholder={placeholder}
            options={normalizedOptions}
            maxItems={maxItems}
            forceUseFilter={forceUseFilter}
            message={message}
            _propsControl={{ "data-testid": "autocomplete-input" }}
          />
          <ValuePreview testId="autocomplete-value" value={value} />
          <ValuePreview
            testId="autocomplete-selected"
            label="Último select"
            value={selected}
          />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Remote filtering (forceUseFilter)</h6>
          <AutocompleteField
            name="remoteCity"
            label={remoteLabel}
            placeholder="Type to emit filter event"
            forceUseFilter
            options={CITIES.slice(0, 3)}
            message="Typing emits filter.remoteCity after 300ms."
            _propsControl={{ "data-testid": "autocomplete-remote-input" }}
          />
          <ValuePreview testId="autocomplete-remote-value" value={remoteValue} />
          <ValuePreview
            testId="autocomplete-filter-value"
            label="Último filter"
            value={filtered}
          />
        </div>
      </div>
    </div>
  );
}
