import { useRef, useState } from "react";

import DropdownButtonContainer from "@dblimp/bs6/containers/dropdown-button-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const DEFAULT_MENU = [
  { label: "Profile", value: "profile" },
  { label: "Settings", value: "settings" },
  { label: "Disabled action", value: "disabled", disabled: true },
  { label: "Sign out", value: "logout" },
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
    default: "Actions",
    group: "Contenido",
    description: "Texto del botón que dispara el menú.",
  },
  {
    name: "buttonClasses",
    label: "Button classes",
    type: "string",
    default: "btn btn-solid theme-secondary",
    group: "Estilos",
    description: "Clases Bootstrap 6 del botón trigger.",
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

export default function DropdownButtonStory(props: Record<string, any> = {}) {
  const {
    menu: menuProp = DEFAULT_MENU,
    label = "Actions",
    buttonClasses = "btn btn-solid theme-secondary",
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
        testId="story-dropdown-button"
        title="DropdownButtonContainer"
        description="Button-triggered Bootstrap 6 Menu with open/close/select events."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="toggle-dropdown-button"
            onClick={(event) => {
              event.stopPropagation();
              toggleDropdown();
            }}
          >
            Toggle menu
          </button>
          <span className="badge bg-body-tertiary text-body" data-testid="dropdown-button-selected">
            selected: {selected}
          </span>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <DropdownButtonContainer
            name="dropdownButtonDemo"
            menu={menu}
            buttonClasses={buttonClasses}
            disabled={disabled}
            dropdownOptions={dropdownOptions}
          >
            {label}
          </DropdownButtonContainer>
        </div>

        <p className="small text-body-secondary mb-0" data-testid="dropdown-button-hint">
          Selecting a menu item emits <code>select.dropdownButtonDemo</code>.
          The disabled item does not emit.
        </p>
      </StoryFrame>
    </div>
  );
}
