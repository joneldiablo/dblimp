import { useState } from "react";

import { eventHandler } from "@dblimp/core";
import DropdownContainer from "@dblimp/bs5/containers/dropdown-container";
import type { DropdownItem } from "@dblimp/bs5/containers/dropdown-button-container";

export default function DropdownStory() {
  const [selected, setSelected] = useState("ninguno");

  const pick = (label: string) => {
    setSelected(label);
    eventHandler.dispatch("bs5DropdownPick", { item: label });
  };

  const menu: DropdownItem[] = [
    {
      label: <span data-testid="dropdown-item-alpha">Alfa</span>,
      onClick: () => pick("Alfa"),
    },
    {
      label: <span data-testid="dropdown-item-beta">Beta</span>,
      onClick: () => pick("Beta"),
    },
    {
      label: <span data-testid="dropdown-item-gamma">Gamma</span>,
      onClick: () => pick("Gamma"),
    },
  ];

  return (
    <div data-testid="story-dropdown" className="p-3">
      <div className="d-flex align-items-center gap-3">
        <div data-testid="dropdown-host">
          <DropdownContainer
            name="bs5DropdownDemo"
            label={<span data-testid="dropdown-toggle">Opciones inline</span>}
            btnClasses="btn btn-outline-primary btn-sm"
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
