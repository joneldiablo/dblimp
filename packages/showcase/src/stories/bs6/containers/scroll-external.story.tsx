import { useEffect, useMemo, useRef, useState } from "react";

import ScrollContainer from "@dblimp/bs6/containers/scroll-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

export const attributes: StoryAttribute[] = [
  {
    name: "items",
    label: "Cantidad de tarjetas",
    type: "number",
    default: 10,
    min: 2,
    max: 30,
    step: 1,
    group: "Contenido",
  },
  {
    name: "itemWidth",
    label: "Ancho de tarjeta (px)",
    type: "number",
    default: 190,
    min: 100,
    max: 420,
    step: 10,
    group: "Contenido",
  },
  {
    name: "cardText",
    label: "Texto de tarjeta",
    type: "string",
    default: "Contenido arbitrario en un ScrollContainer horizontal.",
    group: "Contenido",
  },
  {
    name: "barHeight",
    label: "Altura de barra (px)",
    type: "number",
    default: 18,
    min: 10,
    max: 40,
    step: 2,
    group: "Estilos",
  },
  {
    name: "maxHeight",
    label: "Max height (px)",
    type: "number",
    default: 220,
    min: 120,
    max: 600,
    step: 10,
    group: "Estilos",
  },
];

const VIEWPORT_ID = "scrollExternalDemo";
const TARGET_ID = "scroll-external-target";

export default function ScrollExternalStory(props: Record<string, any> = {}) {
  const {
    items = 10,
    itemWidth = 190,
    cardText = "Contenido arbitrario en un ScrollContainer horizontal.",
    barHeight = 18,
    maxHeight = 220,
  } = props;
  const count = Math.max(2, Math.min(30, Number(items) || 10));
  const width = Math.max(100, Math.min(420, Number(itemWidth) || 190));
  const height = Math.max(120, Math.min(600, Number(maxHeight) || 220));
  const barSize = Math.max(10, Math.min(40, Number(barHeight) || 18));
  const rootRef = useRef<HTMLDivElement>(null);
  const [barMounted, setBarMounted] = useState(false);

  useEffect(() => {
    setBarMounted(true);
  }, []);

  const cards = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        title: `Tarjeta ${index + 1}`,
      })),
    [count]
  );

  const moveViewport = (position: "prev" | "next" | "reset") => {
    const el =
      rootRef.current?.querySelector<HTMLElement>(`.ScrollContainer`) ??
      document.getElementById(VIEWPORT_ID);
    if (!el) return;
    if (position === "reset") {
      el.scrollLeft = 0;
      return;
    }
    el.scrollLeft += position === "next" ? 220 : -220;
  };

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-scroll-external"
        title="ScrollContainer (barra externa)"
        description="ScrollContainer en modo external: el root sigue siendo el viewport programático, oculta su barra nativa y renderiza un ScrollBar enlazado dentro del target externo."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="scroll-external-prev"
            onClick={() => moveViewport("prev")}
          >
            Anterior
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-primary"
            data-testid="scroll-external-next"
            onClick={() => moveViewport("next")}
          >
            Siguiente
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="scroll-external-reset"
            onClick={() => moveViewport("reset")}
          >
            Reset
          </button>
          <span className="badge bg-body-tertiary text-body" data-testid="scroll-external-count">
            {cards.length} tarjetas
          </span>
        </ControlBar>

        <ScrollContainer
          name={VIEWPORT_ID}
          fullWidth
          scrollBarMode="external"
          scrollBehavior="smooth"
          scrollBarTarget={barMounted ? TARGET_ID : undefined}
          scrollBarOrientation="horizontal"
          scrollBarAriaLabel="Scroll horizontal del ejemplo"
          scrollBarStyle={{ height: `${barSize}px` }}
          classes="border rounded p-2 overflow-auto"
          style={{ maxHeight: `${height}px` }}
          _props={{ "data-testid": "scroll-external-viewport" }}
        >
          <div
            className="d-flex gap-3"
            style={{ width: "max-content" }}
            data-testid="scroll-external-track"
          >
            {cards.map((card) => (
              <div
                key={card.id}
                className="card p-3 flex-shrink-0"
                style={{ width, minWidth: width }}
                data-testid={`scroll-external-card-${card.id}`}
              >
                <strong>{card.title}</strong>
                <p className="small text-body-secondary mb-0">{cardText}</p>
              </div>
            ))}
          </div>
        </ScrollContainer>

        <div
          id={TARGET_ID}
          className="border rounded p-1"
          data-testid="scroll-external-target"
        />
      </StoryFrame>
    </div>
  );
}
