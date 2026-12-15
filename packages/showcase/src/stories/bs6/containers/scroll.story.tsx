import { useEffect, useRef, useState } from "react";

import ScrollContainer from "@dblimp/bs6/containers/scroll-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const INITIAL_ITEMS = Array.from({ length: 12 }, (_, index) => `Item ${index + 1}`);

const normalizeItems = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [...INITIAL_ITEMS];
  return value.map((item, index) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object" && !Array.isArray(item)) {
      const entry = item as Record<string, any>;
      if (entry.label !== undefined) return String(entry.label);
      if (entry.title !== undefined) return String(entry.title);
    }
    if (item === null || item === undefined) return `Item ${index + 1}`;
    return String(item);
  });
};

export const attributes: StoryAttribute[] = [
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "border rounded p-2 overflow-auto",
    group: "Estilos",
    description: "Clases del contenedor scrollable.",
  },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Omite las clases de ancho de Bootstrap.",
  },
  {
    name: "maxHeight",
    label: "Max height (px)",
    type: "number",
    default: 180,
    min: 40,
    max: 1000,
    step: 10,
    group: "Estilos",
    description: "Altura máxima del viewport de scroll en píxeles.",
  },
  {
    name: "items",
    label: "Items (JSON)",
    type: "json",
    default: INITIAL_ITEMS,
    group: "Contenido",
    description: "Lista de elementos renderizados dentro del scroll.",
  },
];

export default function ScrollStory(props: Record<string, any> = {}) {
  const {
    classes = "border rounded p-2 overflow-auto",
    fullWidth = true,
    maxHeight = 180,
    items: itemsProp = INITIAL_ITEMS,
  } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<string[]>(() => normalizeItems(itemsProp));
  const itemsSignature = JSON.stringify(itemsProp);

  useEffect(() => {
    setItems(normalizeItems(itemsProp));
    // Only reset local items when the actual JSON content changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsSignature]);

  const parsedHeight = Number(maxHeight);
  const height =
    Number.isFinite(parsedHeight) && parsedHeight > 0 ? parsedHeight : 180;

  const getViewport = () =>
    rootRef.current?.querySelector<HTMLElement>(
      ".ScrollContainer [data-dbl-slot]"
    );

  const scrollTo = (edge: "top" | "bottom") => {
    const viewport = getViewport();
    if (!viewport) return;
    viewport.scrollTo({
      top: edge === "top" ? 0 : viewport.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-scroll"
        title="ScrollContainer"
        description="Overflow container with CSS tokens, max-height and programmatic scroll controls."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-testid="scroll-append"
            onClick={() =>
              setItems((current) => [
                ...current,
                `Item ${current.length + 1} (added)`,
              ])
            }
          >
            Append item
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="scroll-top"
            onClick={() => scrollTo("top")}
          >
            Scroll top
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="scroll-bottom"
            onClick={() => scrollTo("bottom")}
          >
            Scroll bottom
          </button>
          <span className="badge text-bg-light" data-testid="scroll-count">
            {items.length} items
          </span>
        </ControlBar>

        <ScrollContainer
          key={items.length}
          name="scrollDemo"
          childrenIn="scrollDemo-slot"
          fullWidth={!!fullWidth}
          classes={classes}
          style={{ maxHeight: `${height}px` }}
        >
          <ul className="list-group list-group-flush" data-testid="scroll-list">
            {items.map((item, index) => (
              <li
                className="list-group-item"
                key={`${item}-${index}`}
                data-testid={`scroll-item-${index}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </ScrollContainer>
      </StoryFrame>
    </div>
  );
}
