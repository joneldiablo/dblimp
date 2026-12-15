import { useMemo, useState } from "react";

import { Icons, addIcons, searchIcon } from "@dblimp/icomoon";

import "../register";

const customIcon = {
  icon: {
    paths: [
      "M1024 128l276 580 636 80-468 440 124 628-568-324-568 324 124-628L56 788l636-80z",
    ],
    attrs: [{}],
    isMulticolor: false,
    isMulticolor2: false,
    tags: ["legion", "star"],
    grid: 32,
  },
  attrs: [{}],
  properties: {
    order: 999,
    id: 999,
    name: "legion-star",
    prevSize: 32,
    code: 59777,
  },
};

let customIconRegistered = false;
function ensureCustomIcon(): void {
  if (customIconRegistered) return;
  customIconRegistered = true;
  addIcons({ icons: [customIcon] });
}

export default function IconSearchStory() {
  ensureCustomIcon();
  const [query, setQuery] = useState("legion-star");
  const found = useMemo(() => searchIcon(query), [query]);

  return (
    <div data-testid="story-icomoon" className="p-3">
      <h5>searchIcon / addIcons</h5>
      <p className="text-body-secondary small">
        Icono personalizado agregado con <code>addIcons</code> y resuelto con{" "}
        <code>searchIcon</code>.
      </p>
      <div className="input-group mb-3" style={{ maxWidth: 360 }}>
        <input
          className="form-control"
          data-testid="icomoon-search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nombre de icono"
        />
        <button
          type="button"
          className="btn btn-outline-secondary"
          data-testid="icomoon-search-clear"
          onClick={() => setQuery("")}
        >
          Limpiar
        </button>
      </div>
      <p className="mb-2">
        Resultado: <code data-testid="icomoon-search-result">{found || "no encontrado"}</code>
      </p>
      <div className="d-flex align-items-center gap-2 p-3 border rounded">
        <Icons icon={found || "src-error"} size={40} className="text-warning" />
        <span>Icono renderizado: {found || "src-error"}</span>
      </div>
    </div>
  );
}
