import { MemoryRouter } from "react-router-dom";
import { CardNavigation } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import { useComponentValue, ValuePreview } from "./_helpers";

const MENU = [
  { name: "docs", label: "Documentation", to: "/docs", icon: "info" },
  { name: "components", label: "Components", to: "/components", icon: "gears" },
  { name: "settings", label: "Settings", to: "/settings", icon: "gear" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "menu",
    type: "json",
    default: MENU,
    group: "Datos",
    description:
      "Menú JSON (array o registro) con name, label, to, icon, background y clases.",
  },
  {
    name: "cardClasses",
    label: "Clases de tarjeta",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "containerClasses",
    label: "Clases del contenedor",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "colClasses",
    label: "Clases de columna",
    type: "string",
    default: "",
    group: "Layout",
  },
  {
    name: "iconClasses",
    label: "Clases del icono",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "labelClasses",
    label: "Clases del label",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

function CardNavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    cardClasses = "",
    containerClasses = "",
    colClasses = "",
    iconClasses = "",
    labelClasses = "",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  const selected = useComponentValue<unknown>("select", "cardNavDemo", "");
  return (
    <div data-testid="story-card-navigation" className="p-2">
      <CardNavigation
        key={`${containerClasses}|${colClasses}`}
        name="cardNavDemo"
        menu={normalizedMenu}
        cardClasses={cardClasses}
        containerClasses={containerClasses}
        colClasses={colClasses}
        iconClasses={iconClasses}
        labelClasses={labelClasses}
      />
      <ValuePreview testId="card-navigation-selected" value={selected} />
    </div>
  );
}

export default function CardNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardNavigationDemo {...props} />
    </MemoryRouter>
  );
}
