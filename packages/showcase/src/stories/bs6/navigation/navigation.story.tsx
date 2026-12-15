import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { Navigation } from "@dblimp/bs6";
import type { NavigationItem } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: NavigationItem[] = [
  {
    name: "home",
    label: "Home",
    path: "/",
    icon: "home",
    end: true,
    itemProps: { "data-testid": "nav-item-home" },
  },
  {
    name: "parent",
    label: "Components",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      {
        name: "buttons",
        label: "Buttons",
        path: "/buttons",
        icon: "circle",
        itemProps: { "data-testid": "nav-item-buttons" },
      },
      {
        name: "nested",
        label: "Nested group",
        icon: "gears",
        itemProps: { "data-testid": "open-nested-submenu" },
        menu: [
          {
            name: "forms",
            label: "Forms",
            path: "/forms",
            icon: "circle",
          },
        ],
      },
    ],
  },
  {
    name: "disabled",
    label: "Disabled item",
    path: "/disabled",
    icon: "blocked",
    disabled: true,
  },
  {
    name: "docs",
    label: "Docs link",
    href: "#docs",
    icon: "info",
  },
];

function NavigationDemo() {
  const location = useLocation();
  const openState = useComponentValue<Record<string, unknown>>(
    "change",
    "navDemo",
    { open: true }
  );
  const selected = useComponentValue<unknown>("select", "navDemo", "");
  return (
    <div data-testid="story-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-2"
        data-testid="nav-toggle"
        onClick={() => emitEvent("toggleNav.navDemo", {})}
      >
        Toggle navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 320 }}>
        <Navigation
          name="navDemo"
          menu={MENU}
          location={location}
          toggle="toggleNav"
        />
      </div>
      <ValuePreview
        testId="navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="navigation-selected" value={selected} />
    </div>
  );
}

export default function NavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <NavigationDemo />
    </MemoryRouter>
  );
}
