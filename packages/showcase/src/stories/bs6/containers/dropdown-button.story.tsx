import { useRef, useState } from "react";

import DropdownButtonContainer from "@dblimp/bs6/containers/dropdown-button-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

export default function DropdownButtonStory() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("none");

  const toggleDropdown = () => {
    rootRef.current
      ?.querySelector<HTMLElement>('[data-bs-toggle="menu"]')
      ?.click();
  };

  const menu = [
    {
      label: "Profile",
      value: "profile",
      onClick: () => setSelected("Profile"),
    },
    {
      label: "Settings",
      value: "settings",
      onClick: () => setSelected("Settings"),
    },
    { label: "Disabled action", value: "disabled", disabled: true },
    {
      label: "Sign out",
      value: "logout",
      onClick: () => setSelected("Sign out"),
    },
  ];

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
            className="btn btn-sm btn-outline-secondary"
            data-testid="toggle-dropdown-button"
            onClick={(event) => {
              event.stopPropagation();
              toggleDropdown();
            }}
          >
            Toggle menu
          </button>
          <span className="badge text-bg-light" data-testid="dropdown-button-selected">
            selected: {selected}
          </span>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <DropdownButtonContainer
            name="dropdownButtonDemo"
            menu={menu}
            dropdownOptions={{ placement: "bottom-start" }}
          >
            Actions
          </DropdownButtonContainer>
        </div>

        <p className="small text-muted mb-0" data-testid="dropdown-button-hint">
          Selecting a menu item emits <code>select.dropdownButtonDemo</code>.
          The disabled item does not emit.
        </p>
      </StoryFrame>
    </div>
  );
}
