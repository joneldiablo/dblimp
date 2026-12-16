import { useState } from "react";

import Container from "@dblimp/bs5/containers/container";

import type { StoryAttribute } from "../../../types";

export const attributes: StoryAttribute[] = [
  {
    name: "fluid",
    label: "Fluid",
    type: "boolean",
    default: false,
    group: "Layout",
    description: "Usa container-fluid en lugar de container.",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: false,
    group: "Layout",
    description: "Omite las clases container/container-fluid.",
  },
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Container responsivo",
    group: "Contenido",
  },
  {
    name: "text",
    label: "Texto",
    type: "textarea",
    default:
      "El contenedor mide su ancho al montar y aplica clases de Bootstrap 5 según el breakpoint activo.",
    group: "Contenido",
  },
];

export default function ContainerStory(props: Record<string, any> = {}) {
  const {
    fluid = false,
    fullWidth = false,
    title = "Container responsivo",
    text = "El contenedor mide su ancho al montar y aplica clases de Bootstrap 5 según el breakpoint activo.",
  } = props;
  const [breakpoint, setBreakpoint] = useState("pending");
  const [size, setSize] = useState("0x0");

  return (
    <div data-testid="story-container" className="p-3">
      <Container
        name="bs5ContainerDemo"
        fluid={fluid}
        fullWidth={fullWidth}
        onResize={(resp: {
          width: number;
          height: number;
          breakpoint?: string;
        }) => {
          setBreakpoint(resp.breakpoint ?? "unknown");
          setSize(`${resp.width}x${resp.height}`);
        }}
        _props={{ "data-testid": "container-box" }}
      >
        <div
          className="p-3 border rounded bg-light"
          data-testid="container-content"
        >
          <h6 className="mb-2">{title}</h6>
          <p className="mb-2 small">{text}</p>
          <div className="d-flex gap-3 small">
            <span>
              Breakpoint:{" "}
              <code data-testid="container-breakpoint">{breakpoint}</code>
            </span>
            <span>
              Tamaño: <code data-testid="container-size">{size}</code>
            </span>
          </div>
        </div>
      </Container>
    </div>
  );
}
