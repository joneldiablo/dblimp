import { useRef, useState } from "react";

import DropdownContainer from "@dblimp/bs6/containers/dropdown-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

export default function DropdownStory() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("none");

  const toggleDropdown = () => {
    rootRef.current
      ?.querySelector<HTMLElement>('[data-bs-toggle="menu"]')
      ?.click();
  };

  const menu = [
    {
      label: "Copy",
      value: "copy",
      onClick: () => setSelected("Copy"),
    },
    {
      label: "Rename",
      value: "rename",
      onClick: () => setSelected("Rename"),
    },
    { label: "Archived", value: "archived", disabled: true },
    {
      label: "Delete",
      value: "delete",
      onClick: () => setSelected("Delete"),
    },
  ];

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
            className="btn btn-sm btn-outline-secondary"
            data-testid="toggle-dropdown"
            onClick={(event) => {
              event.stopPropagation();
              toggleDropdown();
            }}
          >
            Toggle menu
          </button>
          <span className="badge text-bg-light" data-testid="dropdown-selected">
            selected: {selected}
          </span>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <DropdownContainer
            name="dropdownDemo"
            label="Inline menu"
            menu={menu}
            btnClasses="btn btn-outline-primary btn-sm"
            dropdownOptions={{ placement: "bottom-start" }}
          />
        </div>

        <p className="small text-muted mb-0" data-testid="dropdown-hint">
          Selecting an item emits <code>select.dropdownDemo</code>; the menu
          bridge emits open/close lifecycle events.
        </p>
      </StoryFrame>
    </div>
  );
}
