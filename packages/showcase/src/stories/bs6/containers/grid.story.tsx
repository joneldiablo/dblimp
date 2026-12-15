import { useEffect, useState } from "react";

import GridContainer from "@dblimp/bs6/containers/grid-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const BASE_ITEMS = ["Alpha", "Beta", "Gamma", "Delta"];
const DEFAULT_COL_CLASSES = "col-12 md:col-6";
const EXTRA_ITEM = "Epsilon";

const normalizeItems = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [...BASE_ITEMS];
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
    name: "rowClasses",
    label: "Row classes",
    type: "string",
    default: "row g-3",
    group: "Estilos",
    description: "Clases de la fila (.row).",
  },
  {
    name: "colClasses",
    label: "Column classes",
    type: "string",
    default: DEFAULT_COL_CLASSES,
    group: "Estilos",
    description: "Clases aplicadas a cada columna (col-12 md:col-6, col-12 md:col-4…).",
  },
  {
    name: "classes",
    label: "Clases wrapper",
    type: "string",
    default: "p-2 border rounded",
    group: "Estilos",
    description: "Clases del contenedor grid.",
  },
  {
    name: "items",
    label: "Items (JSON)",
    type: "json",
    default: BASE_ITEMS,
    group: "Contenido",
    description: "Array de elementos (strings u objetos con label/title).",
  },
];

export default function GridStory(props: Record<string, any> = {}) {
  const {
    rowClasses = "row g-3",
    colClasses: colClassesProp = DEFAULT_COL_CLASSES,
    classes = "p-2 border rounded",
    items: itemsProp = BASE_ITEMS,
  } = props;
  const [colClasses, setColClasses] = useState(
    String(colClassesProp ?? DEFAULT_COL_CLASSES)
  );
  const [items, setItems] = useState<string[]>(() => normalizeItems(itemsProp));
  const itemsSignature = JSON.stringify(itemsProp);

  useEffect(() => {
    setColClasses(String(colClassesProp ?? DEFAULT_COL_CLASSES));
  }, [colClassesProp]);

  useEffect(() => {
    setItems(normalizeItems(itemsProp));
    // Only reset local items when the actual JSON content changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsSignature]);

  const columns = colClasses === "col-12 md:col-4" ? 3 : 2;
  const extra = items.includes(EXTRA_ITEM);

  const toggleExtra = () => {
    setItems((current) => {
      const index = current.lastIndexOf(EXTRA_ITEM);
      if (index < 0) return [...current, EXTRA_ITEM];
      return [...current.slice(0, index), ...current.slice(index + 1)];
    });
  };

  return (
    <StoryFrame
      testId="story-grid"
      title="GridContainer"
      description="CSS-first Bootstrap 6 grid: wraps children in columns with responsive BS6 class prefixes."
    >
      <ControlBar>
        <button
          type="button"
          className={`btn btn-sm ${
            columns === 2 ? "btn-solid theme-primary" : "btn-outline theme-secondary"
          }`}
          data-testid="grid-cols-2"
          onClick={() => setColClasses("col-12 md:col-6")}
        >
          2 columns
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            columns === 3 ? "btn-solid theme-primary" : "btn-outline theme-secondary"
          }`}
          data-testid="grid-cols-3"
          onClick={() => setColClasses("col-12 md:col-4")}
        >
          3 columns
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-extra-column"
          onClick={toggleExtra}
        >
          {extra ? "Remove column" : "Add column"}
        </button>
      </ControlBar>

      <GridContainer
        name="gridDemo"
        childrenIn="gridDemo-slot"
        rowClasses={rowClasses}
        colClasses={colClasses}
        classes={classes}
      >
        {items.map((item, index) => (
          <div
            className="border rounded bg-light p-3 h-100"
            key={`${item}-${index}`}
            data-testid={`grid-item-${index + 1}`}
          >
            <strong>{item}</strong>
            <div className="small text-body-secondary">column cell</div>
          </div>
        ))}
      </GridContainer>
    </StoryFrame>
  );
}
