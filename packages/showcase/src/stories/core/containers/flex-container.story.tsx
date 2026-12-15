import { useEffect, useState } from "react";

import { FlexContainer } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "colClassNames",
    label: "colClassNames",
    type: "json",
    default: ["flex-fill", "flex-fill", "flex-fill"],
    group: "Layout",
    description: "String o array de clases por hijo.",
  },
  {
    name: "className",
    label: "Clases FlexContainer",
    type: "string",
    default: "flex-wrap gap-2",
    group: "Estilos",
  },
  {
    name: "itemCount",
    label: "Cantidad de items",
    type: "number",
    default: 3,
    min: 1,
    max: 8,
    step: 1,
    group: "Contenido",
  },
  {
    name: "itemPrefix",
    label: "Prefijo de items",
    type: "string",
    default: "Item",
    group: "Contenido",
  },
];

export default function FlexContainerStory(props: Record<string, any> = {}) {
  const {
    colClassNames: colClassNamesProp = ["flex-fill", "flex-fill", "flex-fill"],
    className = "flex-wrap gap-2",
    itemCount = 3,
    itemPrefix = "Item",
  } = props;
  const [colClassNames, setColClassNames] = useState<string | string[]>(
    colClassNamesProp
  );
  const colKey = JSON.stringify(colClassNamesProp);
  useEffect(() => {
    setColClassNames(colClassNamesProp);
  }, [colKey]);
  const isFilled =
    typeof colClassNames === "string"
      ? colClassNames === "flex-fill"
      : colClassNames.every((name) => name === "flex-fill");
  const itemTotal = Math.max(1, Number(itemCount) || 1);

  return (
    <StoryFrame
      testId="story-containers-flex-container"
      title="FlexContainer"
      description="FlexContainer renderiza un div d-flex y envuelve cada hijo con colClassNames (string o array por índice)."
    >
      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="flex-toggle"
          onClick={() =>
            setColClassNames(
              isFilled
                ? Array.from({ length: itemTotal }, () => "w-100")
                : Array.from({ length: itemTotal }, () => "flex-fill")
            )
          }
        >
          colClassNames: {isFilled ? "flex-fill" : "w-100"}
        </button>
        <code className="small" data-testid="flex-col-classes">
          {JSON.stringify(colClassNames)}
        </code>
      </div>
      <div className="p-2 border rounded" data-testid="flex-container-root">
        <FlexContainer
          className={className}
          colClassNames={colClassNames}
        >
          {Array.from({ length: itemTotal }, (_, index) => (
            <div
              key={index}
              className="card p-2"
              data-testid={`flex-item-${index + 1}`}
            >
              {itemPrefix} {index + 1}
            </div>
          ))}
        </FlexContainer>
      </div>
    </StoryFrame>
  );
}
