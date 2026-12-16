import { useEffect, useMemo, useState } from "react";

import { Icons, addIcons, searchIcon } from "@dblimp/icomoon";

import type { StoryAttribute } from "../../../types";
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

export const attributes: StoryAttribute[] = [
  {
    name: "query",
    label: "Consulta",
    type: "string",
    default: "legion-star",
    group: "Búsqueda",
    description: "Nombre de icono que se busca con searchIcon.",
  },
  {
    name: "fallbackIcon",
    label: "Icono fallback",
    type: "string",
    default: "src-error",
    group: "Búsqueda",
    description: "Icono mostrado cuando la búsqueda no encuentra resultados.",
  },
  {
    name: "size",
    label: "Tamaño",
    type: "range",
    default: 40,
    min: 16,
    max: 96,
    step: 1,
    group: "Presentación",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "text-warning",
    group: "Estilos",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Nombre de icono",
    group: "Búsqueda",
  },
  {
    name: "heading",
    label: "Título",
    type: "string",
    default: "searchIcon / addIcons",
    group: "General",
  },
];

export default function IconSearchStory(props: Record<string, any> = {}) {
  ensureCustomIcon();
  const {
    query: queryProp = "legion-star",
    fallbackIcon = "src-error",
    size = 40,
    classes = "text-warning",
    placeholder = "Nombre de icono",
    heading = "searchIcon / addIcons",
  } = props;
  const [query, setQuery] = useState(queryProp);

  useEffect(() => {
    setQuery(queryProp);
  }, [queryProp]);

  const found = useMemo(() => searchIcon(query), [query]);
  const shownIcon = found || fallbackIcon;

  return (
    <div data-testid="story-icomoon" className="p-3">
      <h5>{heading}</h5>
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
          placeholder={placeholder}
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
        Resultado:{" "}
        <code data-testid="icomoon-search-result">
          {found || "no encontrado"}
        </code>
      </p>
      <div className="d-flex align-items-center gap-2 p-3 border rounded">
        <Icons icon={shownIcon} size={size} className={classes} />
        <span>Icono renderizado: {shownIcon}</span>
      </div>
    </div>
  );
}
