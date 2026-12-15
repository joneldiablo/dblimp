import { MemoryRouter } from "react-router-dom";
import { CardsNavigation } from "@dblimp/bs6";
import type { CardsNavigationItem } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: CardsNavigationItem[] = [
  {
    name: "profile",
    label: "Profile",
    description: "Account settings and preferences",
    path: "/profile",
    icon: "info",
  },
  {
    name: "dashboard",
    label: "Dashboard",
    description: "Metrics and recent activity",
    path: "/dashboard",
    icon: "gears",
  },
  {
    name: "settings",
    label: "Settings",
    description: "Workspace configuration",
    path: "/settings",
    icon: "gear",
  },
];

function CardsNavigationDemo() {
  const selected = useComponentValue<unknown>("select", "cardsDemo", "");
  return (
    <div data-testid="story-cards-navigation" className="p-2">
      <CardsNavigation name="cardsDemo" menu={MENU} />
      <ValuePreview testId="cards-navigation-selected" value={selected} />
    </div>
  );
}

export default function CardsNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardsNavigationDemo />
    </MemoryRouter>
  );
}
