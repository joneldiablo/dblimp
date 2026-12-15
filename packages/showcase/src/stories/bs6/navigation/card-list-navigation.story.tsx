import { useState } from "react";
import { MemoryRouter } from "react-router-dom";
import { CardListNavigation } from "@dblimp/bs6";
import type { CardListNavigationItem } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU: CardListNavigationItem[] = [
  {
    name: "profile",
    label: "Profile",
    description: "Account settings and preferences",
    path: "/profile",
    icon: "info",
  },
  {
    name: "settings",
    label: "Settings",
    description: "Workspace configuration",
    path: "/settings",
    icon: "gear",
  },
  {
    name: "plain",
    label: "Plain entry",
    description: "Item without a path",
    icon: "circle",
  },
];

function CardListNavigationDemo() {
  const [viewType, setViewType] = useState<"list" | "cards">("list");
  const selected = useComponentValue<unknown>("select", "cardListDemo", "");
  const changed = useComponentValue<unknown>("change", "cardListDemo", "");
  return (
    <div data-testid="story-card-list-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-2"
        data-testid="card-list-toggle"
        onClick={() =>
          setViewType((current) => (current === "list" ? "cards" : "list"))
        }
      >
        Switch view ({viewType})
      </button>
      <CardListNavigation
        name="cardListDemo"
        menu={MENU}
        viewType={viewType}
      />
      <ValuePreview testId="card-list-selected" value={selected} />
      <ValuePreview
        testId="card-list-changed"
        label="Último change"
        value={changed}
      />
    </div>
  );
}

export default function CardListNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardListNavigationDemo />
    </MemoryRouter>
  );
}
