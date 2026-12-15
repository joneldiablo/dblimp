import { useEffect, useState } from "react";

import FooterContainer from "@dblimp/bs6/containers/footer-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

export const attributes: StoryAttribute[] = [
  {
    name: "year",
    label: "Año",
    type: "number",
    default: 2026,
    min: 2000,
    max: 2100,
    step: 1,
    group: "Contenido",
    description: "Año mostrado en el footer.",
  },
  {
    name: "brand",
    label: "Marca",
    type: "string",
    default: "DBLimp",
    group: "Contenido",
    description: "Texto de marca a la izquierda.",
  },
  {
    name: "tagline",
    label: "Tagline",
    type: "string",
    default: "schema-first Bootstrap 6 footer",
    group: "Contenido",
    description: "Texto descriptivo junto a la marca.",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Omite las clases de ancho de Bootstrap.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "border rounded p-3 bg-light",
    group: "Estilos",
    description: "Clases aplicadas al footer.",
  },
];

export default function FooterStory(props: Record<string, any> = {}) {
  const {
    year: yearProp = 2026,
    brand = "DBLimp",
    tagline = "schema-first Bootstrap 6 footer",
    fullWidth = true,
    classes = "border rounded p-3 bg-light",
  } = props;
  const parsedYear =
    typeof yearProp === "number" && Number.isFinite(yearProp)
      ? yearProp
      : typeof yearProp === "string" &&
        yearProp.trim() !== "" &&
        Number.isFinite(Number(yearProp))
      ? Number(yearProp)
      : 2026;
  const [year, setYear] = useState(parsedYear);

  useEffect(() => {
    setYear(parsedYear);
  }, [parsedYear]);

  return (
    <StoryFrame
      testId="story-footer"
      title="FooterContainer"
      description="Semantic footer container rendered as a <footer> with CSS-token styling."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="footer-next-year"
          onClick={() => setYear((value) => value + 1)}
        >
          Increment year
        </button>
      </ControlBar>

      <FooterContainer
        key={year}
        name="footerDemo"
        childrenIn="footerDemo-slot"
        fullWidth={fullWidth}
        classes={classes}
      >
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <strong>{brand}</strong>{" "}
            <span className="text-body-secondary small">
              {tagline}
            </span>
          </div>
          <div className="small text-body-secondary" data-testid="footer-year">
            © {year} DBLimp Showcase
          </div>
        </div>
      </FooterContainer>
    </StoryFrame>
  );
}
