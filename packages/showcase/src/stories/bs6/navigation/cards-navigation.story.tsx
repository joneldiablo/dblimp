import { MemoryRouter } from "react-router-dom";
import { CardsNavigation } from "@dblimp/bs6";
import type { CardsNavigationItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const DEFAULT_COL_CLASSES = "col-12 sm:col-6 lg:col-4 xl:col-3 2xl:col-3";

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

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro) con name, label, description, path/href, icon, image y clases.",
  },
  {
    name: "colClasses",
    label: "Clases de columna",
    type: "string",
    default: DEFAULT_COL_CLASSES,
    group: "Layout",
    description: "Clases responsive Bootstrap 6 para cada columna.",
  },
  {
    name: "rowClasses",
    label: "Clases de la fila",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "cardClasses",
    label: "Clases de la tarjeta",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "classes",
    label: "Clases raíz",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

function CardsNavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    colClasses = DEFAULT_COL_CLASSES,
    rowClasses = "",
    cardClasses = "",
    classes = "",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  const selected = useComponentValue<unknown>("select", "cardsDemo", "");
  return (
    <div data-testid="story-cards-navigation" className="p-2">
      <CardsNavigation
        name="cardsDemo"
        menu={normalizedMenu}
        colClasses={colClasses}
        rowClasses={rowClasses}
        cardClasses={cardClasses}
        classes={classes}
      />
      <ValuePreview testId="cards-navigation-selected" value={selected} />
    </div>
  );
}

export default function CardsNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardsNavigationDemo {...props} />
    </MemoryRouter>
  );
}
