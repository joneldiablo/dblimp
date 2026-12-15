import AutocompleteFieldComp from "@dblimp/bs5/fields/autocomplete-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "cherry", label: "Cherry" },
  { value: "coconut", label: "Coconut" },
  { value: "date", label: "Date" },
  { value: "dragonfruit", label: "Dragonfruit" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Fruta",
    group: "General",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Escribe para filtrar",
    group: "General",
  },
  {
    name: "options",
    label: "Opciones",
    type: "json",
    default: fruitOptions,
    group: "Datos",
    description: "Array de { value, label, disabled }.",
  },
  {
    name: "maxItems",
    label: "Máximo items",
    type: "number",
    default: 4,
    min: 1,
    max: 20,
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default: "Al enfocar se abre el dropdown; al elegir se emite el valor.",
    group: "General",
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
    name: "controlClasses",
    label: "Clases control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function AutocompleteStory(props: Record<string, any> = {}) {
  const {
    label = "Fruta",
    placeholder = "Escribe para filtrar",
    options = fruitOptions,
    maxItems = 4,
    message = "Al enfocar se abre el dropdown; al elegir se emite el valor.",
    required = false,
    disabled = false,
    controlClasses = "",
  } = props;
  const opts = Array.isArray(options) ? options : fruitOptions;

  return (
    <div data-testid="story-autocomplete" className="p-3">
      <div className="col-12 col-md-6">
        <AutocompleteFieldComp
          key={`${JSON.stringify(opts)}-${maxItems}`}
          name="bs5AutocompleteDemo"
          type="text"
          label={label}
          placeholder={placeholder}
          options={opts}
          maxItems={maxItems}
          message={message}
          required={required}
          disabled={disabled}
          controlClasses={controlClasses || undefined}
          _propsControl={{ "data-testid": "autocomplete-input" }}
        />
      </div>
    </div>
  );
}
