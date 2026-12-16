import { MemoryRouter } from "react-router-dom";
import { CardListNavigation } from "@dblimp/bs6";
import type { CardListNavigationItem } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  useComponentValue,
  useSyncedState,
  ValuePreview,
} from "./_helpers";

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
    name: "viewType",
    label: "Tipo de vista",
    type: "select",
    default: "list",
    options: [
      { label: "Lista", value: "list" },
      { label: "Tarjetas", value: "cards" },
    ],
    group: "Estado",
  },
  {
    name: "listClasses",
    label: "Clases de la lista",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "rowClasses",
    label: "Clases de la fila",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "itemClasses",
    label: "Clases del item",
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
];

function CardListNavigationDemo(props: Record<string, any>) {
  const {
    menu = MENU,
    viewType: viewTypeProp = "list",
    listClasses = "",
    rowClasses = "",
    itemClasses = "",
    cardClasses = "",
  } = props;
  const normalizedMenu =
    Array.isArray(menu) || (menu && typeof menu === "object") ? menu : MENU;
  const initialView = viewTypeProp === "cards" ? "cards" : "list";
  const [viewType, setViewType] = useSyncedState<"list" | "cards">(
    initialView
  );
  const selected = useComponentValue<unknown>("select", "cardListDemo", "");
  const changed = useComponentValue<unknown>("change", "cardListDemo", "");
  return (
    <div data-testid="story-card-list-navigation" className="p-2">
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm mb-2"
        data-testid="card-list-toggle"
        onClick={() =>
          setViewType((current) => (current === "list" ? "cards" : "list"))
        }
      >
        Switch view ({viewType})
      </button>
      <CardListNavigation
        name="cardListDemo"
        menu={normalizedMenu}
        viewType={viewType}
        listClasses={listClasses}
        rowClasses={rowClasses}
        itemClasses={itemClasses}
        cardClasses={cardClasses}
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

export default function CardListNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardListNavigationDemo {...props} />
    </MemoryRouter>
  );
}
