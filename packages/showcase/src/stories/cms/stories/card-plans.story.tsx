import { MemoryRouter, useNavigate } from "react-router-dom";

import { CardPlans } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

export const events = ["planBasico"];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Nombre del plan",
    type: "string",
    default: "Plan Básico",
    group: "Contenido",
  },
  {
    name: "price",
    label: "Precio",
    type: "string",
    default: "$199 / mes",
    group: "Contenido",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: "Plan de ejemplo con beneficios estáticos.",
    group: "Contenido",
  },
  {
    name: "list",
    label: "Beneficios",
    type: "json",
    default: ["Sitio CMS", "Soporte por correo", "Respaldos diarios"],
    group: "Contenido",
    description: "Lista JSON de beneficios del plan.",
  },
  {
    name: "ctaContent",
    label: "Texto CTA",
    type: "string",
    default: "Elegir plan",
    group: "CTA",
  },
  {
    name: "ctaTo",
    label: "Destino CTA",
    type: "string",
    default: "/planes",
    group: "CTA",
  },
  {
    name: "ctaClasses",
    label: "Clases CTA",
    type: "string",
    default: "btn btn-primary w-100",
    group: "Estilos",
  },
];

function CardPlansDemo(props: Record<string, any>) {
  const {
    label = "Plan Básico",
    price = "$199 / mes",
    description = "Plan de ejemplo con beneficios estáticos.",
    list: listProp = ["Sitio CMS", "Soporte por correo", "Respaldos diarios"],
    ctaContent = "Elegir plan",
    ctaTo = "/planes",
    ctaClasses = "btn btn-primary w-100",
  } = props;
  const list = Array.isArray(listProp)
    ? listProp
    : ["Sitio CMS", "Soporte por correo", "Respaldos diarios"];
  const navigate = useNavigate();

  return (
    <div data-testid="story-cms" className="p-3" style={{ maxWidth: 340 }}>
      <CardPlans
        name="planBasico"
        label={label}
        price={price}
        description={description}
        list={list}
        ctaContent={ctaContent}
        ctaTo={ctaTo}
        ctaClasses={ctaClasses}
        navigate={navigate}
      />
    </div>
  );
}

export default function CardPlansStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardPlansDemo {...props} />
    </MemoryRouter>
  );
}
