import { useMemo, type ReactNode } from "react";

import {
  Component,
  JsonRender,
  addComponents,
  collectSchemaComponents,
  getComponent,
  getComponents,
  validateSchemaComponents,
  type ComponentProps,
} from "@dblimp/core";

import { StoryFrame, registerCore } from "./shared";

registerCore();

class DependencyLeaf extends Component<ComponentProps> {
  static jsClass = "DependencyLeaf";

  protected content(children: ReactNode = this.props.children): ReactNode {
    return (
      <span
        data-testid="registry-leaf-rendered"
        className="badge text-bg-success"
      >
        {children}
      </span>
    );
  }
}

class DependencyParent extends Component<ComponentProps> {
  static jsClass = "DependencyParent";

  static dependencies = { DependencyLeaf };

  protected content(children: ReactNode = this.props.children): ReactNode {
    return (
      <div
        data-testid="registry-parent-rendered"
        className="p-3 border rounded bg-light"
      >
        {children}
      </div>
    );
  }
}

addComponents({ DependencyParent });

const probeSchema = {
  view: {
    name: "registryProbe",
    component: "DependencyParent",
    content: {
      badge: {
        name: "registryProbeBadge",
        component: "DependencyLeaf",
        content: "Leaf resuelto vía dependencies",
      },
    },
  },
};

export default function ComponentRegistryStory() {
  const renderer = useMemo(() => new JsonRender({ name: "registryStory" }), []);
  const registry = getComponents();
  const names = Object.keys(registry).sort();
  const refs = collectSchemaComponents(probeSchema);
  const issues = validateSchemaComponents(probeSchema, registry);
  const missingDepIssues = validateSchemaComponents(probeSchema, [
    "DependencyParent",
  ]);

  return (
    <StoryFrame
      testId="story-contracts-component-registry"
      title="Component registry & static dependencies"
      description="addComponent/addComponents registra explícitamente y resuelve static dependencies sin auto-registro por import."
    >
      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div className="card h-100">
            <div className="card-header d-flex justify-content-between">
              <span className="fw-semibold">Registry</span>
              <span className="badge text-bg-secondary" data-testid="registry-count">
                {names.length}
              </span>
            </div>
            <div className="card-body small">
              <div data-testid="registry-parent-check">
                DependencyParent registrado:{" "}
                {String(getComponent("DependencyParent") === DependencyParent)}
              </div>
              <div data-testid="registry-leaf-check">
                DependencyLeaf auto-registrado:{" "}
                {String(getComponent("DependencyLeaf") === DependencyLeaf)}
              </div>
              <div data-testid="registry-static-deps">
                static dependencies:{" "}
                {Object.keys(DependencyParent.dependencies).join(", ")}
              </div>
              <details className="mt-2">
                <summary>Componentes registrados</summary>
                <div
                  className="mt-1 text-break font-monospace"
                  style={{ fontSize: "0.72rem" }}
                  data-testid="registry-names"
                >
                  {names.join(", ")}
                </div>
              </details>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-7">
          <div className="card h-100">
            <div className="card-header fw-semibold">
              JsonRender con dependencias
            </div>
            <div className="card-body">
              <div data-testid="registry-render">
                {renderer.buildContent(probeSchema.view)}
              </div>
              <div className="small text-muted mt-2" data-testid="registry-refs">
                refs:{" "}
                {refs.map((ref) => `${ref.component}@${ref.path}`).join(" | ")}
              </div>
              <div className="small text-success" data-testid="registry-issues">
                issues vs registry: {issues.length}
              </div>
              <div
                className="small text-danger"
                data-testid="registry-issue-missing-dep"
              >
                issues whitelist solo DependencyParent:{" "}
                {missingDepIssues.map((issue) => issue.component).join(", ")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </StoryFrame>
  );
}
