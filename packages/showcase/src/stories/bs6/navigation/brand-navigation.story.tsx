import { MemoryRouter, useLocation } from "react-router-dom";
import { emitEvent } from "@dblimp/core";
import { BrandNavigation } from "@dblimp/bs6";
import type { NavigationItem } from "@dblimp/bs6";

import "./_register";
import {
  DEMO_LOGO,
  useComponentValue,
  ValuePreview,
} from "./_helpers";

const MENU: NavigationItem[] = [
  {
    name: "home",
    label: "Home",
    path: "/",
    icon: "home",
    end: true,
    itemProps: { "data-testid": "brand-nav-home" },
  },
  {
    name: "docs",
    label: "Docs",
    icon: "gears",
    itemProps: { "data-testid": "open-submenu" },
    menu: [
      { name: "guide", label: "Guide", path: "/docs/guide", icon: "circle" },
      { name: "reference", label: "Reference", path: "/docs/reference" },
    ],
  },
  { name: "support", label: "Support", path: "/support", icon: "support" },
];

function BrandNavigationDemo() {
  const location = useLocation();
  const openState = useComponentValue<Record<string, unknown>>(
    "change",
    "brandDemo",
    { open: true }
  );
  const selected = useComponentValue<unknown>("select", "brandDemo", "");
  return (
    <div data-testid="story-brand-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-2"
        data-testid="brand-nav-toggle"
        onClick={() => emitEvent("toggleBrand.brandDemo", {})}
      >
        Toggle brand navigation
      </button>
      <div className="border rounded p-2" style={{ maxWidth: 360 }}>
        <BrandNavigation
          name="brandDemo"
          logoSrc={DEMO_LOGO}
          brandName="DBLimp"
          slogan="Schema-first UI"
          path="/"
          menu={MENU}
          location={location}
          toggle="toggleBrand"
        />
      </div>
      <ValuePreview
        testId="brand-navigation-open"
        label="Estado open"
        value={openState}
      />
      <ValuePreview testId="brand-navigation-selected" value={selected} />
    </div>
  );
}

export default function BrandNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <BrandNavigationDemo />
    </MemoryRouter>
  );
}
