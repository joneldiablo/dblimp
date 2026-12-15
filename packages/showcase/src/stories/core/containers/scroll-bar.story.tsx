import { useMemo } from "react";

import { ScrollBar } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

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
    name: "labelPrefix",
    label: "Prefijo de tarjeta",
    type: "string",
    default: "Contenido",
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
];

const TARGET_ID = "scrollbar-standalone-target";

export default function ScrollBarStory(props: Record<string, any> = {}) {
  const {
    items = 10,
    itemWidth = 190,
    labelPrefix = "Contenido",
    barHeight = 18,
  } = props;
  const count = Math.max(2, Math.min(30, Number(items) || 10));
  const width = Math.max(100, Math.min(420, Number(itemWidth) || 190));
  const barSize = Math.max(10, Math.min(40, Number(barHeight) || 18));

  const cards = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        title: `${labelPrefix} ${index + 1}`,
      })),
    [count, labelPrefix]
  );

  const moveTarget = (position: "prev" | "next" | "reset") => {
    const el = document.getElementById(TARGET_ID);
    if (!el) return;
    if (position === "reset") {
      el.scrollLeft = 0;
      return;
    }
    el.scrollLeft += position === "next" ? 220 : -220;
  };

  return (
    <StoryFrame
      testId="story-scroll-bar"
      title="ScrollBar (independiente)"
      description="Barra de scroll nativa desacoplada. Se conecta a cualquier elemento scrollable con target; el contenido y la barra viven en lugares distintos del layout."
    >
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="scroll-bar-prev"
          onClick={() => moveTarget("prev")}
        >
          Anterior
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="scroll-bar-next"
          onClick={() => moveTarget("next")}
        >
          Siguiente
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="scroll-bar-reset"
          onClick={() => moveTarget("reset")}
        >
          Reset
        </button>
        <span className="badge text-bg-light" data-testid="scroll-bar-count">
          {cards.length} tarjetas
        </span>
      </div>

      <div
        id={TARGET_ID}
        data-testid="scroll-bar-target"
        className="border rounded p-2"
        style={{ overflowX: "hidden", scrollBehavior: "smooth" }}
      >
        <div
          className="d-flex gap-3"
          style={{ width: "max-content", paddingBottom: "0.25rem" }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className="card p-3 flex-shrink-0"
              style={{ width, minWidth: width }}
              data-testid={`scroll-bar-card-${card.id}`}
            >
              <strong>{card.title}</strong>
              <p className="small text-muted mb-0">
                Contenido arbitrario dentro de un elemento nativo con overflow
                horizontal oculto; la barra externa controla su scrollLeft.
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-2 p-1 border rounded"
        data-testid="scroll-bar-slot"
      >
        <ScrollBar
          target={TARGET_ID}
          orientation="horizontal"
          ariaLabel="Scroll del contenido independiente"
          ariaControls={TARGET_ID}
          testId="standalone-scrollbar"
          style={{ height: `${barSize}px` }}
        />
      </div>
    </StoryFrame>
  );
}
