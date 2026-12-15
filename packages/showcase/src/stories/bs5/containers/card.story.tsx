import type { ReactNode } from "react";

import CardContainer from "@dblimp/bs5/containers/card-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "headerTitle",
    label: "Título",
    type: "string",
    default: "Resumen semanal",
    group: "Contenido",
  },
  {
    name: "bodyText",
    label: "Cuerpo",
    type: "textarea",
    default:
      "CardContainer divides header, body and footer children using the container semantics of the bs5 component.",
    group: "Contenido",
  },
  {
    name: "badge",
    label: "Badge",
    type: "string",
    default: "Activo",
    group: "Contenido",
  },
  {
    name: "footerText",
    label: "Pie",
    type: "string",
    default: "Actualizado hace 5 min",
    group: "Contenido",
  },
  {
    name: "headerClasses",
    label: "Clases header",
    type: "string",
    default: "bg-light",
    group: "Estilos",
  },
  {
    name: "bodyClasses",
    label: "Clases body",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "footerClasses",
    label: "Clases footer",
    type: "string",
    default: "text-muted",
    group: "Estilos",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Layout",
    description: "Si es false usa el contenedor responsivo de Bootstrap.",
  },
];

function CardFlag({
  children,
}: {
  header?: boolean;
  footer?: boolean;
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function CardStory(props: Record<string, any> = {}) {
  const {
    headerTitle = "Resumen semanal",
    bodyText = "CardContainer divides header, body and footer children using the container semantics of the bs5 component.",
    badge = "Activo",
    footerText = "Actualizado hace 5 min",
    headerClasses = "bg-light",
    bodyClasses = "",
    footerClasses = "text-muted",
    fullWidth = true,
  } = props;

  return (
    <div data-testid="story-card" className="p-3">
      <div style={{ maxWidth: 440 }}>
        <CardContainer
          name="bs5CardDemo"
          fullWidth={fullWidth}
          headerClasses={headerClasses}
          bodyClasses={bodyClasses}
          footerClasses={footerClasses}
          _props={{ "data-testid": "card-box" }}
        >
          <CardFlag header>
            <h5 className="card-title mb-0">{headerTitle}</h5>
          </CardFlag>
          <CardFlag>
            <p className="card-text mb-2" data-testid="card-body-text">
              {bodyText}
            </p>
            <span className="badge text-bg-primary">{badge}</span>
          </CardFlag>
          <CardFlag footer>
            <small data-testid="card-footer-text">{footerText}</small>
          </CardFlag>
        </CardContainer>
      </div>
    </div>
  );
}
