import { MemoryRouter } from "react-router-dom";

import { CardNavigation } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_MENU } from "../fixtures";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Navegación",
    group: "Contenido",
    description: "Título de la navegación.",
  },
  {
    name: "description",
    label: "Descripción",
    type: "string",
    default: "Tarjetas de ejemplo",
    group: "Contenido",
  },
  {
    name: "menu",
    label: "Menú",
    type: "json",
    default: DEMO_MENU,
    group: "Datos",
    description: "Elementos JSON con name, label, icon, to/path y background.",
  },
  {
    name: "imageSrc",
    label: "Image src",
    type: "string",
    default: "",
    group: "Media",
  },
  {
    name: "backgroundImageSrc",
    label: "Imagen de fondo",
    type: "string",
    default: "",
    group: "Media",
  },
  {
    name: "cardClasses",
    label: "Clases de tarjeta",
    type: "string",
    default: "shadow-sm",
    group: "Estilos",
  },
  {
    name: "iconClasses",
    label: "Clases de icono",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "labelClasses",
    label: "Clases de etiqueta",
    type: "string",
    default: "fw-semibold",
    group: "Estilos",
  },
];

export default function CardNavigationStory(props: Record<string, any> = {}) {
  const {
    title = "Navegación",
    description = "Tarjetas de ejemplo",
    menu: menuProp = DEMO_MENU,
    imageSrc = "",
    backgroundImageSrc = "",
    cardClasses = "shadow-sm",
    iconClasses = "text-primary",
    labelClasses = "fw-semibold",
  } = props;
  const menu = Array.isArray(menuProp) ? menuProp : DEMO_MENU;

  return (
    <MemoryRouter initialEntries={["/"]}>
      <div data-testid="story-cms" className="p-3">
        <CardNavigation
          key={JSON.stringify([menu, cardClasses, iconClasses, labelClasses])}
          name="cardNav"
          title={title}
          description={description}
          imageSrc={imageSrc}
          backgroundImageSrc={backgroundImageSrc}
          menu={menu}
          cardClasses={cardClasses}
          iconClasses={iconClasses}
          labelClasses={labelClasses}
        />
      </div>
    </MemoryRouter>
  );
}
