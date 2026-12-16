import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import DropdownContainer from "@dblimp/bs5/containers/dropdown-container";
import type { DropdownItem } from "@dblimp/bs5/containers/dropdown-button-container";

import type { StoryAttribute } from "../../../types";

const DEFAULT_MENU = [
  { name: "alpha", label: "Alfa" },
  { name: "beta", label: "Beta" },
  { name: "gamma", label: "Gamma" },
];

const ITEM_TESTIDS: Record<string, string> = {
  alpha: "dropdown-item-alpha",
  beta: "dropdown-item-beta",
  gamma: "dropdown-item-gamma",
};

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Opciones inline",
    group: "Disparador",
  },
  {
    name: "btnClasses",
    label: "Clases",
    type: "string",
    default: "btn btn-outline-primary btn-sm",
    group: "Estilos",
  },
  {
    name: "dropdownClass",
    label: "Clase dropdown-toggle",
    type: "boolean",
    default: true,
    group: "Estilos",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de items { name, label }.",
  },
];

export default function DropdownStory(props: Record<string, any> = {}) {
  const {
    label = "Opciones inline",
    btnClasses = "btn btn-outline-primary btn-sm",
    dropdownClass = true,
    disabled = false,
    menu: menuProp = DEFAULT_MENU,
  } = props;
  const [selected, setSelected] = useState("ninguno");

  const pick = (label: string) => {
    setSelected(label);
    eventHandler.dispatch("bs5DropdownPick", { item: label });
  };

  const rawMenu = Array.isArray(menuProp) ? menuProp : DEFAULT_MENU;
  const menu: DropdownItem[] = rawMenu.map((item: any, index: number) => {
    const itemLabel = String(item?.label ?? "");
    const name = item?.name ? String(item.name) : `item-${index}`;
    return {
      label: (
        <span
          data-testid={
            ITEM_TESTIDS[name] ||
            (item?.name ? `dropdown-item-${name}` : undefined)
          }
        >
          {itemLabel}
        </span>
      ),
      onClick: () => pick(itemLabel),
    };
  });

  return (
    <div data-testid="story-dropdown" className="p-3">
      <div className="d-flex align-items-center gap-3">
        <div data-testid="dropdown-host">
          <DropdownContainer
            name="bs5DropdownDemo"
            label={<span data-testid="dropdown-toggle">{label}</span>}
            btnClasses={btnClasses}
            dropdownClass={dropdownClass}
            disabled={disabled}
            menu={menu}
          />
        </div>
        <span className="small text-muted">
          Seleccionado:{" "}
          <strong data-testid="dropdown-selected">{selected}</strong>
        </span>
      </div>
    </div>
  );
}
