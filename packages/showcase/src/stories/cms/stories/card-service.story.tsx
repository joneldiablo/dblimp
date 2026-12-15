import { MemoryRouter, useNavigate } from "react-router-dom";

import { CardService } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_IMAGE } from "../fixtures";
import "../register";

export const events = ["servicioDemo"];

export const attributes: StoryAttribute[] = [
  {
    name: "imgSrc",
    label: "Imagen",
    type: "string",
    default: DEMO_IMAGE,
    group: "Media",
    description: "URL/data URI de la imagen superior.",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "support",
    group: "Contenido",
  },
  {
    name: "label",
    label: "Título",
    type: "string",
    default: "Soporte técnico",
    group: "Contenido",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: "Tarjeta de servicio con imagen data URI e icono local.",
    group: "Contenido",
  },
  {
    name: "list",
    label: "Lista",
    type: "json",
    default: ["Diagnóstico remoto", "Atención prioritaria", "Reporte semanal"],
    group: "Contenido",
    description: "Lista JSON de características del servicio.",
  },
  {
    name: "btnContent",
    label: "Texto del botón",
    type: "string",
    default: "Solicitar información",
    group: "CTA",
  },
  {
    name: "ctaTo",
    label: "Destino CTA",
    type: "string",
    default: "/servicios",
    group: "CTA",
  },
  {
    name: "iconClasses",
    label: "Clases del icono",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
];

function CardServiceDemo(props: Record<string, any>) {
  const {
    imgSrc = DEMO_IMAGE,
    icon = "support",
    label = "Soporte técnico",
    description = "Tarjeta de servicio con imagen data URI e icono local.",
    list: listProp = [
      "Diagnóstico remoto",
      "Atención prioritaria",
      "Reporte semanal",
    ],
    btnContent = "Solicitar información",
    ctaTo = "/servicios",
    iconClasses = "text-primary",
  } = props;
  const list = Array.isArray(listProp)
    ? listProp
    : ["Diagnóstico remoto", "Atención prioritaria", "Reporte semanal"];
  const navigate = useNavigate();

  return (
    <div data-testid="story-cms" className="p-3" style={{ maxWidth: 340 }}>
      <CardService
        key={JSON.stringify([imgSrc, icon, iconClasses, ctaTo])}
        name="servicioDemo"
        imgSrc={imgSrc}
        icon={icon}
        label={label}
        description={description}
        list={list}
        btnContent={btnContent}
        ctaTo={ctaTo}
        iconClasses={iconClasses}
        navigate={navigate}
      />
    </div>
  );
}

export default function CardServiceStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardServiceDemo {...props} />
    </MemoryRouter>
  );
}
