import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { HeaderNavigation } from "@dblimp/bs6";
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
    itemProps: { "data-testid": "header-nav-home" },
  },
  {
    name: "guides",
    label: "Guides",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      { name: "start", label: "Getting started", path: "/start", icon: "circle" },
      { name: "advanced", label: "Advanced", path: "/advanced", icon: "circle" },
    ],
  },
  { name: "api", label: "API", path: "/api", icon: "info" },
];

function HeaderNavigationDemo() {
  const location = useLocation();
  const openState = useComponentValue<Record<string, unknown>>(
    "change",
    "headerDemo",
    { open: true }
  );
  const selected = useComponentValue<unknown>("select", "headerDemo", "");
  return (
    <div data-testid="story-header-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-2"
        data-testid="header-nav-toggle"
        onClick={() => emitEvent("toggleHeader.headerDemo", {})}
      >
        Toggle header navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 320 }}>
        <HeaderNavigation
          name="headerDemo"
          menu={MENU}
          location={location}
          toggle="toggleHeader"
        />
      </div>
      <ValuePreview
        testId="header-navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="header-navigation-selected" value={selected} />
    </div>
  );
}

export default function HeaderNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <HeaderNavigationDemo />
    </MemoryRouter>
  );
}
