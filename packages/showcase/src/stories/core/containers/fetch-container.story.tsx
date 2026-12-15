import { useEffect, useMemo, useRef } from "react";

import { FetchContainer } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

const htmlPayload = `
  <div data-testid="fetch-html-content" class="alert alert-success mb-2">
    <strong>Contenido remoto simulado:</strong>
    <span>HTML cargado desde un Blob URL local (sin red).</span>
  </div>
`;

export const attributes: StoryAttribute[] = [
  {
    name: "htmlContent",
    label: "HTML remoto (blob)",
    type: "textarea",
    default: htmlPayload,
    group: "Contenido",
    description: "HTML que se sirve desde un Blob URL local (sin red).",
  },
  {
    name: "childText",
    label: "Texto hijo React",
    type: "string",
    default: "Hijo React renderizado debajo del HTML inyectado por children.",
    group: "Contenido",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-3 border rounded",
    group: "Estilos",
  },
  {
    name: "fetchProps",
    label: "fetchProps",
    type: "json",
    default: { method: "GET" },
    group: "Petición",
  },
];

export default function FetchContainerStory(props: Record<string, any> = {}) {
  const {
    htmlContent = htmlPayload,
    childText = "Hijo React renderizado debajo del HTML inyectado por children.",
    classes = "p-3 border rounded",
    fetchProps: fetchPropsProp = { method: "GET" },
  } = props;
  const containerRef = useRef<FetchContainer | null>(null);
  const fetchProps =
    fetchPropsProp && typeof fetchPropsProp === "object"
      ? fetchPropsProp
      : { method: "GET" };
  const objectUrl = useMemo(
    () =>
      URL.createObjectURL(
        new Blob([String(htmlContent ?? "")], { type: "text/html" })
      ),
    [htmlContent]
  );

  useEffect(() => {
    return () => URL.revokeObjectURL(objectUrl);
  }, [objectUrl]);

  return (
    <StoryFrame
      testId="story-containers-fetch-container"
      title="FetchContainer"
      description="FetchContainer hace fetch(url).text() y lo inyecta con dangerouslySetInnerHTML; aquí la URL es un Blob local para evitar red."
    >
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span className="badge text-bg-light" data-testid="fetch-url-kind">
          URL: blob local
        </span>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="fetch-reload"
          onClick={() => void containerRef.current?.fetchData()}
        >
          Re-fetch
        </button>
      </div>
      <FetchContainer
        key={`fetch-${objectUrl}-${JSON.stringify(fetchProps)}`}
        ref={containerRef}
        name="fetch-demo"
        url={objectUrl}
        fetchProps={fetchProps}
        classes={classes}
        _props={{ "data-testid": "fetch-container-root" }}
      >
        <div className="small text-muted" data-testid="fetch-child">
          {childText}
        </div>
      </FetchContainer>
    </StoryFrame>
  );
}
