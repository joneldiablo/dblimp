import { useRef, useState } from "react";

import DropdownContainer from "@dblimp/bs6/containers/dropdown-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const DEFAULT_MENU = [
  { label: "Copy", value: "copy" },
  { label: "Rename", value: "rename" },
  { label: "Archived", value: "archived", disabled: true },
  { label: "Delete", value: "delete" },
];

const DEFAULT_DROPDOWN_OPTIONS = { placement: "bottom-start" };

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    label: "Menu (JSON)",
    type: "json",
    default: DEFAULT_MENU,
    group: "Contenido",
    description: "Array de items { label, value, disabled }.",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "Inline menu",
    group: "Contenido",
    description: "Texto visible del trigger inline.",
  },
  {
    name: "value",
    label: "Value",
    type: "string",
    default: "",
    group: "Contenido",
    description: "Valor alternativo del trigger cuando no hay label.",
  },
  {
    name: "btnClasses",
    label: "Btn classes",
    type: "string",
    default: "btn btn-outline theme-primary btn-sm",
    group: "Estilos",
    description: "Clases Bootstrap 6 del trigger.",
  },
  {
    name: "dropdownClass",
    label: "Dropdown class",
    type: "boolean",
    default: true,
    group: "Estilos",
    description: "Añade la clase dropdown-toggle al trigger.",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
    description: "Deshabilita visualmente el trigger.",
  },
  {
    name: "dropdownOptions",
    label: "Opciones (JSON)",
    type: "json",
    default: DEFAULT_DROPDOWN_OPTIONS,
    group: "Opciones",
    description: "Opciones pasadas al plugin Menu de Bootstrap 6 (placement, etc.).",
  },
];

export default function DropdownStory(props: Record<string, any> = {}) {
  const {
    menu: menuProp = DEFAULT_MENU,
    label = "Inline menu",
    value = "",
    btnClasses = "btn btn-outline theme-primary btn-sm",
    dropdownClass = true,
    disabled = false,
    dropdownOptions: dropdownOptionsProp = DEFAULT_DROPDOWN_OPTIONS,
  } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("none");

  const toggleDropdown = () => {
    rootRef.current
      ?.querySelector<HTMLElement>('[data-bs-toggle="menu"]')
      ?.click();
  };

  const rawMenu = Array.isArray(menuProp) ? menuProp : DEFAULT_MENU;
  const menu = rawMenu.map((item, index) => {
    const entry =
      item && typeof item === "object" && !Array.isArray(item)
        ? (item as Record<string, any>)
        : { label: String(item ?? `Item ${index + 1}`), value: String(index) };
    const itemLabel = entry.label ?? entry.value ?? `Item ${index + 1}`;
    const itemValue = entry.value ?? entry.label ?? index;
    const itemDisabled = !!entry.disabled;
    return {
      label: itemLabel,
      value: itemValue,
      disabled: itemDisabled,
      onClick: itemDisabled
        ? undefined
        : () => setSelected(String(itemLabel)),
    };
  });
  const dropdownOptions =
    dropdownOptionsProp &&
    typeof dropdownOptionsProp === "object" &&
    !Array.isArray(dropdownOptionsProp)
      ? dropdownOptionsProp
      : DEFAULT_DROPDOWN_OPTIONS;

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-dropdown"
        title="DropdownContainer"
        description="Inline span-triggered Bootstrap 6 Menu with label, value and select events."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="toggle-dropdown"
            onClick={(event) => {
              event.stopPropagation();
              toggleDropdown();
            }}
          >
            Toggle menu
          </button>
          <span className="badge bg-body-tertiary text-body" data-testid="dropdown-selected">
            selected: {selected}
          </span>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <DropdownContainer
            name="dropdownDemo"
            label={label}
            value={value}
            menu={menu}
            btnClasses={btnClasses}
            dropdownClass={dropdownClass}
            disabled={disabled}
            dropdownOptions={dropdownOptions}
          />
        </div>

        <p className="small text-body-secondary mb-0" data-testid="dropdown-hint">
          Selecting an item emits <code>select.dropdownDemo</code>; the menu
          bridge emits open/close lifecycle events.
        </p>
      </StoryFrame>
    </div>
  );
}
