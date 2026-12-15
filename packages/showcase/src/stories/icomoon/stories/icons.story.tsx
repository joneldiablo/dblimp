import { useEffect, useState } from "react";

import { Icons, getList } from "@dblimp/icomoon";

import type { StoryAttribute } from "../../../types";
import "../register";

// Catálogo completo del set default (incluye todos los iconos importados de
// dbl-components; `addIcons` deduplica por nombre).
const DEFAULT_ICONS = getList();

export const attributes: StoryAttribute[] = [
  {
    name: "icon",
    label: "Icono destacado",
    type: "string",
    default: "support",
    group: "Iconos",
    description: "Icono grande de la fila de bloque.",
  },
  {
    name: "icons",
    label: "Lista de iconos",
    type: "json",
    default: DEFAULT_ICONS,
    group: "Iconos",
    description: "Nombres JSON renderizados en la fila inline.",
  },
  {
    name: "inline",
    label: "Inline",
    type: "boolean",
    default: true,
    group: "Presentación",
  },
  {
    name: "size",
    label: "Tamaño",
    type: "range",
    default: 28,
    min: 8,
    max: 96,
    step: 1,
    group: "Presentación",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "width",
    label: "Ancho bloque",
    type: "number",
    default: 40,
    group: "Dimensiones",
  },
  {
    name: "height",
    label: "Alto bloque",
    type: "number",
    default: 40,
    group: "Dimensiones",
  },
];

export default function IconsStory(props: Record<string, any> = {}) {
  const {
    icon = "support",
    icons: iconsProp = DEFAULT_ICONS,
    inline: inlineProp = true,
    size: sizeProp = 28,
    classes = "text-primary",
    width = 40,
    height = 40,
  } = props;
  const iconNames = Array.isArray(iconsProp)
    ? iconsProp.filter((name: any) => typeof name === "string")
    : DEFAULT_ICONS;
  const [inline, setInline] = useState(inlineProp);
  const [size, setSize] = useState(sizeProp);

  useEffect(() => {
    setInline(inlineProp);
  }, [inlineProp]);

  useEffect(() => {
    setSize(sizeProp);
  }, [sizeProp]);

  return (
    <div data-testid="story-icomoon" className="p-3">
      <h5>Icons</h5>
      <p className="text-body-secondary small">
        Catálogo completo del set por defecto ({iconNames.length} iconos), con
        control de tamaño e inline.
      </p>

      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="icomoon-toggle-inline"
          onClick={() => setInline((value: boolean) => !value)}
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
        {iconNames.map((name: string) => (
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
              className={classes}
            />
            <small>{name}</small>
          </span>
        ))}
      </div>

      <div
        data-testid="icomoon-block-row"
        className="d-flex flex-wrap align-items-center gap-3 p-3 border rounded"
      >
        <Icons icon={icon} inline={false} width={width} height={height} />
        <Icons icon="loop" inline={false} width={width} height={height} />
        <Icons icon="filter" inline className="text-secondary" size={32} />
        <Icons icon="icon-inexistente" size={24} title="Fallback src-error" />
      </div>
    </div>
  );
}
