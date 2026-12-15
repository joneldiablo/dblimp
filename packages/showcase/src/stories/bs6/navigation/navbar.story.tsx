import { MemoryRouter } from "react-router-dom";
import { Navbar } from "@dblimp/bs6";

import "./_register";
import {
  DEMO_LOGO,
  useComponentValue,
  ValuePreview,
} from "./_helpers";

function NavbarDemo() {
  const state = useComponentValue<Record<string, unknown>>(
    "change",
    "navbarDemo",
    { open: false }
  );
  const selected = useComponentValue<unknown>("select", "navbarDemo", "");
  return (
    <div data-testid="story-navbar" className="p-2">
      <Navbar
        name="navbarDemo"
        logo={DEMO_LOGO}
        site={<span>DBLimp</span>}
        background="dark"
        textOverColor="light"
        expand=""
        shadow="sm"
        menu={{
          home: { path: "/", label: "Home", icon: "home", exact: true },
          about: { path: "/about", label: "About", icon: "info" },
          docs: { path: "/docs", label: "Docs", icon: "info" },
        }}
      />
      <ValuePreview
        testId="navbar-state"
        label="Estado collapse"
        value={state}
      />
      <ValuePreview testId="navbar-selected" value={selected} />
    </div>
  );
}

export default function NavbarStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <NavbarDemo />
    </MemoryRouter>
  );
}
