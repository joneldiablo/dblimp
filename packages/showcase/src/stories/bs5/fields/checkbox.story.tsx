import CheckboxFieldComp from "@dblimp/bs5/fields/checkbox-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_OPTIONS = [
  { value: "React", label: "React" },
  { value: "Vue", label: "Vue" },
  { value: "Svelte", label: "Svelte" },
];

const OPTION_TESTIDS: Record<string, string> = {
  React: "checkbox-opt-react",
  Vue: "checkbox-opt-vue",
  Svelte: "checkbox-opt-svelte",
};

export const attributes: StoryAttribute[] = [
  {
    name: "singleLabel",
    label: "Etiqueta individual",
    type: "string",
    default: "Acepto los términos y condiciones",
    group: "Checkbox individual",
  },
  {
    name: "singleDefault",
    label: "Valor individual",
    type: "boolean",
    default: false,
    group: "Checkbox individual",
  },
  {
    name: "singleMessage",
    label: "Mensaje individual",
    type: "string",
    default: "Checkbox individual: emite booleano.",
    group: "Checkbox individual",
  },
  {
    name: "groupLabel",
    label: "Etiqueta grupo",
    type: "string",
    default: "Tecnologías",
    group: "Grupo",
  },
  {
    name: "groupDefault",
    label: "Valores grupo",
    type: "json",
    default: ["React"],
    group: "Grupo",
  },
  {
    name: "options",
    label: "Opciones grupo",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Grupo",
    description: "Array de { value, label, disabled }.",
  },
  {
    name: "groupMessage",
    label: "Mensaje grupo",
    type: "string",
    default: "Grupo: emite un arreglo con los valores marcados.",
    group: "Grupo",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
];

export default function CheckboxStory(props: Record<string, any> = {}) {
  const {
    singleLabel = "Acepto los términos y condiciones",
    singleDefault = false,
    singleMessage = "Checkbox individual: emite booleano.",
    groupLabel = "Tecnologías",
    groupDefault = ["React"],
    options = DEFAULT_OPTIONS,
    groupMessage = "Grupo: emite un arreglo con los valores marcados.",
    disabled = false,
  } = props;
  const opts = Array.isArray(options) ? options : DEFAULT_OPTIONS;
  const groupValue = Array.isArray(groupDefault) ? groupDefault : ["React"];
  const mappedOptions = opts.map((opt: any, index: number) => {
    const value = String(opt?.value ?? index);
    const label = String(opt?.label ?? value);
    const testId =
      opt?.testId ||
      OPTION_TESTIDS[value] ||
      (opt?.name ? `checkbox-opt-${opt.name}` : undefined);
    return {
      ...opt,
      value: opt?.value ?? value,
      label: testId ? <span data-testid={testId}>{label}</span> : label,
    };
  });

  return (
    <div data-testid="story-checkbox" className="p-3">
      <div className="mb-4">
        <CheckboxFieldComp
          key={`single-${String(singleDefault)}`}
          name="bs5CheckboxSingle"
          type="checkbox"
          label={singleLabel}
          default={singleDefault}
          message={singleMessage}
          disabled={disabled}
          _propsControl={{ "data-testid": "checkbox-input" }}
        />
      </div>
      <div data-testid="checkbox-group">
        <CheckboxFieldComp
          key={`group-${JSON.stringify(groupValue)}-${JSON.stringify(opts)}`}
          name="bs5CheckboxGroup"
          type="checkbox"
          label={groupLabel}
          default={groupValue}
          options={mappedOptions}
          message={groupMessage}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
