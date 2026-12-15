import { Children, useCallback, useState } from "react";

import { GridSwitchContainer, type ResizeResponse } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

/**
 * Local workaround for a core bug: `GridSwitchContainer.content` assigns
 * `lc.key = count++` on React elements, which throws in React 19 dev because
 * element keys are read-only. This subclass keeps the exact ordering algorithm
 * without mutating keys (the keys produced by `grid()` are already unique).
 */
class SafeGridSwitchContainer extends GridSwitchContainer {
  override content(children: any = this.props.children): any {
    if (!this.breakpoint) return this.waitBreakpoint;

    const original: any[] = Children.toArray(children);
    let leftChildren: any[] = [];
    let rightChildren: any[] = [];

    while (original.length) {
      leftChildren.push(original.shift(), null);
      rightChildren.push(null, original.shift());
    }

    leftChildren = this.grid(leftChildren).filter((c: any) => !!c);
    rightChildren = this.grid(rightChildren).filter((c: any) => !!c);

    let toggler = false;
    while (leftChildren.length) {
      const lc = leftChildren.shift();
      const rc = rightChildren.shift();
      if (toggler && rc) original.push(rc);
      if (lc) original.push(lc);
      if (!toggler && rc) original.push(rc);
      toggler = !toggler;
    }

    return original.filter((c: any) => !!c);
  }
}

export const attributes: StoryAttribute[] = [
  {
    name: "itemCount",
    label: "Cantidad de items",
    type: "number",
    default: 6,
    min: 1,
    max: 12,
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
  {
    name: "colClasses",
    label: "Clases de columna",
    type: "string",
    default: "col-6",
    group: "Layout",
  },
  {
    name: "rowClasses",
    label: "Clases de fila",
    type: "string",
    default: "row g-2",
    group: "Layout",
  },
  { name: "fluid", label: "Fluid", type: "boolean", default: true, group: "Layout" },
  {
    name: "fullWidth",
    label: "Full width",
    type: "boolean",
    default: false,
    group: "Layout",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-2 border rounded",
    group: "Estilos",
  },
];

export default function GridSwitchContainerStory(props: Record<string, any> = {}) {
  const {
    itemCount = 6,
    itemPrefix = "Item",
    colClasses = "col-6",
    rowClasses = "row g-2",
    fluid = true,
    fullWidth = false,
    classes = "p-2 border rounded",
  } = props;
  const itemTotal = Math.max(1, Number(itemCount) || 1);
  const [info, setInfo] = useState<ResizeResponse | null>(null);
  const onResize = useCallback((response: ResizeResponse) => {
    setInfo(response);
  }, []);

  return (
    <StoryFrame
      testId="story-containers-grid-switch-container"
      title="GridSwitchContainer"
      description="GridContainer que alterna el orden de columnas en zig-zag (pares/impar) al construir el contenido. Bug de core documentado: asigna key read-only sobre elementos React; el story usa subclase local sin mutar keys."
    >
      <div
        className="alert alert-warning small py-2"
        data-testid="grid-switch-bug-note"
      >
        Workaround local: <code>lc.key = count++</code> lanza
        &quot;Cannot assign to read only property 'key'&quot; en React 19;
        SafeGridSwitchContainer conserva el orden sin mutar <code>key</code>.
      </div>
      <div className="d-flex flex-wrap gap-2 mb-2 small">
        <span
          className="badge text-bg-light"
          data-testid="grid-switch-breakpoint"
        >
          breakpoint: {info?.breakpoint ?? "…"}
        </span>
        <span className="badge text-bg-light" data-testid="grid-switch-width">
          width: {info?.width ?? "…"}px
        </span>
      </div>
      <SafeGridSwitchContainer
        name="grid-switch-demo"
        fluid={fluid}
        fullWidth={fullWidth}
        rowClasses={rowClasses}
        colClasses={colClasses}
        onResize={onResize}
        classes={classes}
        _props={{ "data-testid": "grid-switch-container-root" }}
      >
        {Array.from({ length: itemTotal }, (_, index) => (
          <div
            key={index}
            className="card p-2 text-center"
            data-testid={`grid-switch-item-${index + 1}`}
          >
            <strong>{itemPrefix} {index + 1}</strong>
          </div>
        ))}
      </SafeGridSwitchContainer>
    </StoryFrame>
  );
}
