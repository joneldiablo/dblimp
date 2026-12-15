import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import DropdownButtonContainer from "@dblimp/bs5/containers/dropdown-button-container";
import type { DropdownItem } from "@dblimp/bs5/containers/dropdown-button-container";

import type { StoryAttribute } from "../../../types";

const DEFAULT_MENU = [
  { name: "profile", label: "Perfil" },
  { name: "settings", label: "Ajustes" },
  { name: "logout", label: "Salir" },
];

const ITEM_TESTIDS: Record<string, string> = {
  profile: "dropdown-button-item-profile",
  settings: "dropdown-button-item-settings",
  logout: "dropdown-button-item-logout",
};

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Acciones",
    group: "Botón",
  },
  {
    name: "buttonClasses",
    label: "Clases botón",
    type: "string",
    default: "btn btn-secondary dropdown-toggle",
    group: "Estilos",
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

export default function DropdownButtonStory(props: Record<string, any> = {}) {
  const {
    label = "Acciones",
    buttonClasses = "btn btn-secondary dropdown-toggle",
    menu: menuProp = DEFAULT_MENU,
  } = props;
  const [selected, setSelected] = useState("ninguno");

  const pick = (label: string) => {
    setSelected(label);
    eventHandler.dispatch("bs5DropdownButtonPick", { item: label });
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
            (item?.name ? `dropdown-button-item-${name}` : undefined)
          }
        >
          {itemLabel}
        </span>
      ),
      onClick: () => pick(itemLabel),
    };
  });

  return (
    <div data-testid="story-dropdown-button" className="p-3">
      <div className="d-flex align-items-center gap-3">
        <div data-testid="dropdown-button-host">
          <DropdownButtonContainer
            name="bs5DropdownButtonDemo"
            buttonClasses={buttonClasses}
            menu={menu}
          >
            <span data-testid="dropdown-button-toggle">{label}</span>
          </DropdownButtonContainer>
        </div>
        <span className="small text-muted">
          Seleccionado:{" "}
          <strong data-testid="dropdown-button-selected">{selected}</strong>
        </span>
      </div>
    </div>
  );
}
