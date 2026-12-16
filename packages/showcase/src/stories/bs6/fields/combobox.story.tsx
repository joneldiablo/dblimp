import { ComboboxField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

const OPTIONS = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
];

const MULTI_OPTIONS = [
  { value: "design", label: "Design" },
  { value: "music", label: "Music" },
  { value: "engineering", label: "Engineering" },
  { value: "sports", label: "Sports" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    type: "string",
    default: "Language",
    group: "General",
  },
  {
    name: "placeholder",
    type: "string",
    default: "Choose a language",
    group: "General",
  },
  {
    name: "multiple",
    label: "Múltiple (chips)",
    type: "boolean",
    default: false,
    group: "Comportamiento",
  },
  {
    name: "search",
    label: "Búsqueda integrada",
    type: "boolean",
    default: false,
    group: "Comportamiento",
  },
  {
    name: "allowCustom",
    label: "Permitir valores custom",
    type: "boolean",
    default: false,
    group: "Comportamiento",
  },
  {
    name: "options",
    type: "json",
    default: OPTIONS,
    group: "Datos",
    description: "Array JSON de { value, label, disabled? }.",
  },
];

export default function ComboboxFieldStory(props: Record<string, any> = {}) {
  const {
    label = "Language",
    placeholder = "Choose a language",
    multiple = false,
    search = false,
    allowCustom = false,
    options = OPTIONS,
  } = props;
  const normalizedOptions = Array.isArray(options) ? options : OPTIONS;
  const initialValue = multiple ? ["design"] : "";
  const value = useFieldValue("comboboxDemo", initialValue as any);
  useFieldPropSync("comboboxDemo", { value: initialValue });
  const multiValue = useFieldValue("comboboxMulti", ["design", "engineering"]);

  return (
    <div data-testid="story-combobox" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Attribute-driven combobox</h6>
          <ComboboxField
            key={`combobox-main-${multiple ? "multi" : "single"}`}
            name="comboboxDemo"
            label={label}
            placeholder={placeholder}
            multiple={multiple}
            search={search}
            allowCustom={allowCustom}
            options={normalizedOptions}
            default={initialValue}
            message="Selecting emits change.comboboxDemo (and select.comboboxDemo)."
            _propsControl={{ "data-testid": "combobox-demo-input" }}
          />
          <ValuePreview testId="combobox-value" value={value} />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Multiple with chip selections</h6>
          <ComboboxField
            name="comboboxMulti"
            label="Interests"
            placeholder="Add an interest"
            multiple
            options={MULTI_OPTIONS}
            default={["design", "engineering"]}
            message="Removing/adding options emits change.comboboxMulti."
            _propsControl={{ "data-testid": "combobox-multi-input" }}
          />
          <ValuePreview testId="combobox-multi-value" value={multiValue} />
          <button
            type="button"
            className="btn btn-outline theme-secondary btn-sm mt-3"
            data-testid="combobox-update"
            onClick={() => {
              emitUpdate("comboboxMulti", { value: ["music"] });
            }}
          >
            Update multiple value
          </button>
        </div>
      </div>
    </div>
  );
}
