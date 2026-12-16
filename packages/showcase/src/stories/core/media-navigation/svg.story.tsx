import { Svg } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "starHref",
    label: "Href (icono principal)",
    type: "select",
    default: "#demo-star",
    options: [
      { label: "Estrella (#demo-star)", value: "#demo-star" },
      { label: "Check (#demo-check)", value: "#demo-check" },
    ],
    group: "Icono principal",
  },
  {
    name: "width",
    label: "Ancho",
    type: "number",
    default: 48,
    min: 16,
    max: 96,
    step: 4,
    group: "Icono principal",
  },
  {
    name: "height",
    label: "Alto",
    type: "number",
    default: 48,
    min: 16,
    max: 96,
    step: 4,
    group: "Icono principal",
  },
  {
    name: "classes",
    label: "Clases / color",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "ariaLabel",
    label: "Aria label",
    type: "string",
    default: "Estrella demo",
    group: "Accesibilidad",
  },
  {
    name: "inline",
    label: "Inline",
    type: "boolean",
    default: true,
    group: "Render",
  },
];

export default function SvgStory(props: Record<string, any> = {}) {
  const {
    starHref = "#demo-star",
    width = 48,
    height = 48,
    classes = "text-primary",
    ariaLabel = "Estrella demo",
    inline = true,
  } = props;
  const svgWidth = Number(width) || 48;
  const svgHeight = Number(height) || 48;
  return (
    <StoryFrame
      testId="story-media-svg"
      title="Svg"
      description="Svg renderiza <svg><use href=…/></svg>; el símbolo se define inline para no depender de assets externos."
    >
      <svg
        width={0}
        height={0}
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <symbol id="demo-star" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5z"
            />
          </symbol>
          <symbol id="demo-check" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 12.5l5 5L20 6.5"
            />
          </symbol>
        </defs>
      </svg>

      <div className="d-flex flex-wrap align-items-center gap-3">
        <div
          className={`p-2 border rounded ${classes}`}
          data-testid="svg-star-wrapper"
        >
          <Svg
            href={starHref}
            width={svgWidth}
            height={svgHeight}
            inline={inline}
            classes={classes}
            aria-label={ariaLabel}
          />
        </div>
        <div
          className="p-2 border rounded text-success"
          data-testid="svg-check-wrapper"
        >
          <Svg
            href="#demo-check"
            width={32}
            height={32}
            inline={false}
            classes="text-success"
            aria-label="Check demo"
          />
        </div>
        <code className="small">
          {`<Svg href="${starHref}" width={${svgWidth}} height={${svgHeight}} />`}
        </code>
      </div>
    </StoryFrame>
  );
}
