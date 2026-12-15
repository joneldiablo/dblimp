import { useState } from "react";

import Container from "@dblimp/bs5/containers/container";

export default function ContainerStory() {
  const [breakpoint, setBreakpoint] = useState("pending");
  const [size, setSize] = useState("0x0");

  return (
    <div data-testid="story-container" className="p-3">
      <Container
        name="bs5ContainerDemo"
        fluid={false}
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
          <h6 className="mb-2">Container responsivo</h6>
          <p className="mb-2 small">
            El contenedor mide su ancho al montar y aplica clases de Bootstrap
            5 según el breakpoint activo.
          </p>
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
