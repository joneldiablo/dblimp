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

import type { StoryAttribute } from "../../types";
import { StoryFrame, registerCore } from "./shared";

registerCore();

class DependencyLeaf extends Component<ComponentProps> {
  static jsClass = "DependencyLeaf";

  protected content(children: ReactNode = this.props.children): ReactNode {
    const tone = String((this.props as any).tone ?? "text-bg-success");
    return (
      <span
        data-testid="registry-leaf-rendered"
        className={`badge ${tone}`}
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
        className={String((this.props as any).panelClasses ?? "p-3 border rounded bg-light")}
      >
        {children}
      </div>
    );
  }
}

addComponents({ DependencyParent });

export const attributes: StoryAttribute[] = [
  {
    name: "leafText",
    label: "Texto del leaf",
    type: "string",
    default: "Leaf resuelto vía dependencies",
    group: "Schema",
  },
  {
    name: "leafTone",
    label: "Tono del badge",
    type: "select",
    default: "text-bg-success",
    options: [
      { label: "Success", value: "text-bg-success" },
      { label: "Info", value: "text-bg-info" },
      { label: "Warning", value: "text-bg-warning" },
      { label: "Danger", value: "text-bg-danger" },
    ],
    group: "Estilos",
  },
  {
    name: "panelClasses",
    label: "Clases del panel",
    type: "string",
    default: "p-3 border rounded bg-light",
    group: "Estilos",
  },
];

const buildProbeSchema = (config: {
  leafText: string;
  leafTone: string;
  panelClasses: string;
}) => ({
  view: {
    name: "registryProbe",
    component: "DependencyParent",
    panelClasses: config.panelClasses,
    content: {
      badge: {
        name: "registryProbeBadge",
        component: "DependencyLeaf",
        tone: config.leafTone,
        content: config.leafText,
      },
    },
  },
});

export default function ComponentRegistryStory(props: Record<string, any> = {}) {
  const {
    leafText = "Leaf resuelto vía dependencies",
    leafTone = "text-bg-success",
    panelClasses = "p-3 border rounded bg-light",
  } = props;
  const probeSchema = buildProbeSchema({ leafText, leafTone, panelClasses });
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
