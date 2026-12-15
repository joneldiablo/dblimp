import { useEffect, useState, type ComponentType } from "react";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function FileStory() {
  const [FileFieldComp, setFileFieldComp] = useState<ComponentType<any> | null>(
    null
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("@dblimp/bs5/fields/file-field")
      .then((mod) => {
        if (cancelled) return;
        setFileFieldComp(() => mod.default as ComponentType<any>);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div data-testid="story-file" className="p-3">
      <div className="col-12 col-md-6">
        {loadError ? (
          <div
            className="alert alert-warning mb-0"
            data-testid="file-unavailable"
          >
            FileField no pudo cargarse en este navegador: {loadError}
          </div>
        ) : FileFieldComp ? (
          <FileFieldComp
            name="bs5FileDemo"
            type="file"
            label="Archivo"
            accept=".txt,.json"
            format="text"
            message="FileField lee el archivo (texto/base64) y emite su contenido."
            _propsControl={{ "data-testid": "file-input" }}
          />
        ) : (
          <p className="small text-muted mb-0" data-testid="file-loading">
            Cargando FileField…
          </p>
        )}
      </div>
    </div>
  );
}
