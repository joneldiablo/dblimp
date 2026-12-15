import { MemoryRouter } from "react-router-dom";
import { CardNavigation } from "@dblimp/bs6";

import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU = [
  { name: "docs", label: "Documentation", to: "/docs", icon: "info" },
  { name: "components", label: "Components", to: "/components", icon: "gears" },
  { name: "settings", label: "Settings", to: "/settings", icon: "gear" },
];

function CardNavigationDemo() {
  const selected = useComponentValue<unknown>("select", "cardNavDemo", "");
  return (
    <div data-testid="story-card-navigation" className="p-2">
      <CardNavigation name="cardNavDemo" menu={MENU} />
      <ValuePreview testId="card-navigation-selected" value={selected} />
    </div>
  );
}

export default function CardNavigationStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardNavigationDemo />
    </MemoryRouter>
  );
}
