import { useEffect, useState } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";

import CardNavigation from "@dblimp/bs5/navigation/card-navigation/card-navigation";

import type { StoryAttribute } from "../../../types";
import { BACKGROUND_SVG, ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_MENU = [
  {
    name: "dashboard",
    to: "/dashboard",
    label: "Dashboard",
    icon: "home",
  },
  {
    name: "catalog",
    to: "/catalog",
    label: "Catálogo",
    icon: "images",
  },
  {
    name: "settings",
    to: "/settings",
    label: "Ajustes",
    icon: "gear",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Panel principal",
    group: "Contenido",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: "Accesos rápidos a las secciones",
    group: "Contenido",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEFAULT_MENU,
    group: "Datos",
    description: "Array de { name, to, label, icon }.",
  },
  {
    name: "cardClasses",
    label: "Clases card",
    type: "string",
    default: "p-3 text-center",
    group: "Estilos",
  },
  {
    name: "iconClasses",
    label: "Clases icono",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "labelClasses",
    label: "Clases label",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "containerClasses",
    label: "Clases contenedor",
    type: "string",
    default: "g-3",
    group: "Estilos",
  },
  {
    name: "colClasses",
    label: "Clases columna",
    type: "json",
    default: ["col-12", "col-md-4"],
    group: "Estilos",
    description: "Array o string de clases para cada columna.",
  },
];

function CardNavigationDemo(props: Record<string, any>) {
  const {
    title = "Panel principal",
    description = "Accesos rápidos a las secciones",
    menu = DEFAULT_MENU,
    cardClasses = "p-3 text-center",
    iconClasses = "text-primary",
    labelClasses = "",
    containerClasses = "g-3",
    colClasses = ["col-12", "col-md-4"],
  } = props;
  const location = useLocation();
  const [tick, setTick] = useState(0);

  const rawMenu = Array.isArray(menu) ? menu : DEFAULT_MENU;
  const mappedMenu = rawMenu.map((item: any) => ({
    ...item,
    background: item?.background || BACKGROUND_SVG,
  }));
  const columnClasses = Array.isArray(colClasses)
    ? colClasses
    : [String(colClasses)];
  const settingsKey = JSON.stringify({
    title,
    description,
    mappedMenu,
    cardClasses,
    iconClasses,
    labelClasses,
    containerClasses,
    columnClasses,
  });

  // CardNavigation resolves its template in componentDidMount without forcing
  // a render; a parent re-render exposes the resolved cards.
  useEffect(() => {
    const timer = setTimeout(() => setTick((value) => value + 1), 150);
    return () => clearTimeout(timer);
  }, [settingsKey]);

  return (
    <>
      <div
        className="border rounded p-2"
        data-testid="card-navigation-shell"
        data-tick={tick}
      >
        <CardNavigation
          key={settingsKey}
          {...({
            name: "bs5CardNavDemo",
            title,
            description,
            imageSrc: "",
            backgroundImageSrc: "",
            menu: mappedMenu,
            cardClasses,
            iconClasses,
            labelClasses,
            containerClasses,
            colClasses: columnClasses,
            location,
          } as any)}
          _props={{ "data-testid": "card-navigation-root" }}
        />
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="card-nav-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function CardNavigationStory(
  props: Record<string, any> = {}
) {
  return (
    <div data-testid="story-card-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <CardNavigationDemo {...props} />
      </MemoryRouter>
    </div>
  );
}
