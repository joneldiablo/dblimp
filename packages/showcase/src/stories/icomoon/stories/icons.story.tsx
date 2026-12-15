import { useState } from "react";

import { Icons } from "@dblimp/icomoon";

import "../register";

export default function IconsStory() {
  const [inline, setInline] = useState(true);
  const [size, setSize] = useState(28);

  return (
    <div data-testid="story-icomoon" className="p-3">
      <h5>Icons</h5>
      <p className="text-body-secondary small">
        Iconos del set por defecto, con control de tamaño e inline.
      </p>

      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="icomoon-toggle-inline"
          onClick={() => setInline((value) => !value)}
        >
          inline: {String(inline)}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="icomoon-size-16"
          onClick={() => setSize(16)}
        >
          16
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="icomoon-size-28"
          onClick={() => setSize(28)}
        >
          28
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="icomoon-size-48"
          onClick={() => setSize(48)}
        >
          48
        </button>
      </div>

      <div
        data-testid="icomoon-inline-row"
        data-inline={String(inline)}
        className="d-flex flex-wrap align-items-center gap-3 p-3 border rounded mb-3"
      >
        {["support", "check-circle", "x-circle", "search", "bell", "circle-info"].map(
          (name) => (
            <span
              key={name}
              data-testid={`icomoon-icon-${name}`}
              className="d-inline-flex align-items-center gap-1"
            >
              <Icons
                icon={name}
                inline={inline}
                size={size}
                title={name}
                className="text-primary"
              />
              <small>{name}</small>
            </span>
          )
        )}
      </div>

      <div
        data-testid="icomoon-block-row"
        className="d-flex flex-wrap align-items-center gap-3 p-3 border rounded"
      >
        <Icons icon="support" inline={false} width={40} height={40} />
        <Icons icon="loop" inline={false} width={40} height={40} />
        <Icons icon="filter" inline className="text-secondary" size={32} />
        <Icons icon="icon-inexistente" size={24} title="Fallback src-error" />
      </div>
    </div>
  );
}
