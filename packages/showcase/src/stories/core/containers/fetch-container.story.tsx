import { useEffect, useMemo, useRef } from "react";

import { FetchContainer } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

const htmlPayload = `
  <div data-testid="fetch-html-content" class="alert alert-success mb-2">
    <strong>Contenido remoto simulado:</strong>
    <span>HTML cargado desde un Blob URL local (sin red).</span>
  </div>
`;

export default function FetchContainerStory() {
  const containerRef = useRef<FetchContainer | null>(null);
  const objectUrl = useMemo(
    () => URL.createObjectURL(new Blob([htmlPayload], { type: "text/html" })),
    []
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
        ref={containerRef}
        name="fetch-demo"
        url={objectUrl}
        fetchProps={{ method: "GET" }}
        classes="p-3 border rounded"
        _props={{ "data-testid": "fetch-container-root" }}
      >
        <div className="small text-muted" data-testid="fetch-child">
          Hijo React renderizado debajo del HTML inyectado por children.
        </div>
      </FetchContainer>
    </StoryFrame>
  );
}
