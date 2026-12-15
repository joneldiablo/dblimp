import { MemoryRouter } from "react-router-dom";
import { MenuItem } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

function MenuItemDemo() {
  const selected = useComponentValue<unknown>("select", "profileItem", "");
  const helpSelected = useComponentValue<unknown>("select", "helpItem", "");
  return (
    <div data-testid="story-menu-item" className="p-2">
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-profile"
      >
        <MenuItem
          name="profileItem"
          label="Profile"
          icon="user"
          to="/profile"
          badge={3}
        />
      </div>
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-external"
      >
        <MenuItem
          name="helpItem"
          label="Help"
          icon="info"
          href="/help"
          badge="new"
        />
      </div>
      <div
        className="border rounded d-inline-block me-3"
        data-testid="menu-item-icon-only"
      >
        <MenuItem
          name="iconOnlyItem"
          label="Settings"
          icon="gear"
          iconSize={36}
          activeLabel={false}
          badge={1}
          to="/settings"
        />
      </div>
      <ValuePreview testId="menu-item-selected" value={selected} />
      <ValuePreview
        testId="menu-item-help-selected"
        label="Último select (href)"
        value={helpSelected}
      />
    </div>
  );
}

export default function MenuItemStory() {
  return (
    <MemoryRouter initialEntries={["/profile"]}>
      <MenuItemDemo />
    </MemoryRouter>
  );
}
