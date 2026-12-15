import { Children, useCallback, useState } from "react";

import { GridSwitchContainer, type ResizeResponse } from "@dblimp/core";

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

export default function GridSwitchContainerStory() {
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
        fluid
        rowClasses="row g-2"
        colClasses="col-6"
        onResize={onResize}
        classes="p-2 border rounded"
        _props={{ "data-testid": "grid-switch-container-root" }}
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="card p-2 text-center"
            data-testid={`grid-switch-item-${index + 1}`}
          >
            <strong>Item {index + 1}</strong>
          </div>
        ))}
      </SafeGridSwitchContainer>
    </StoryFrame>
  );
}
