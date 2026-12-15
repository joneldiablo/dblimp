import { useRef } from "react";
import { MemoryRouter } from "react-router-dom";
import { SideNavigation } from "@dblimp/bs6";
import type { SideNavigationItem } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: SideNavigationItem[] = [
  { path: "/", label: "Dashboard", icon: "home", exact: true },
  { path: "/users", label: "Users", icon: "info" },
  { path: "/settings", label: "Settings", icon: "gear" },
];

function SideNavigationDemo() {
  const sideRef = useRef<SideNavigation>(null);
  const stick = useComponentValue<Record<string, unknown>>(
    "change",
    "sideDemo",
    { stick: false }
  );
  const selected = useComponentValue<unknown>("select", "sideDemo", "");
  return (
    <div data-testid="story-side-navigation" className="p-2">
      <div
        className="border rounded p-2 mb-2"
        style={{ maxWidth: 280 }}
      >
        <SideNavigation
          ref={sideRef}
          name="sideDemo"
          menu={MENU}
          iconSize={36}
        />
      </div>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        data-testid="side-nav-toggle"
        onClick={() => sideRef.current?.stick()}
      >
        Toggle stick
      </button>
      <ValuePreview
        testId="side-navigation-stick"
        label="Estado stick"
        value={stick}
      />
      <ValuePreview testId="side-navigation-selected" value={selected} />
    </div>
  );
}

export default function SideNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <SideNavigationDemo />
    </MemoryRouter>
  );
}
