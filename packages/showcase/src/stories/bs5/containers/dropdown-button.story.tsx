import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import DropdownButtonContainer from "@dblimp/bs5/containers/dropdown-button-container";
import type { DropdownItem } from "@dblimp/bs5/containers/dropdown-button-container";

export default function DropdownButtonStory() {
  const [selected, setSelected] = useState("ninguno");

  const pick = (label: string) => {
    setSelected(label);
    eventHandler.dispatch("bs5DropdownButtonPick", { item: label });
  };

  const menu: DropdownItem[] = [
    {
      label: <span data-testid="dropdown-button-item-profile">Perfil</span>,
      onClick: () => pick("Perfil"),
    },
    {
      label: <span data-testid="dropdown-button-item-settings">Ajustes</span>,
      onClick: () => pick("Ajustes"),
    },
    {
      label: <span data-testid="dropdown-button-item-logout">Salir</span>,
      onClick: () => pick("Salir"),
    },
  ];

  return (
    <div data-testid="story-dropdown-button" className="p-3">
      <div className="d-flex align-items-center gap-3">
        <div data-testid="dropdown-button-host">
          <DropdownButtonContainer
            name="bs5DropdownButtonDemo"
            buttonClasses="btn btn-secondary dropdown-toggle"
            menu={menu}
          >
            <span data-testid="dropdown-button-toggle">Acciones</span>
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
