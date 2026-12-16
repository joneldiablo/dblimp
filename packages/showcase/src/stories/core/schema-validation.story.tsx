import {
  collectSchemaComponents,
  getComponents,
  validateSchemaComponents,
} from "@dblimp/core";

import type { StoryAttribute } from "../../types";
import { StoryFrame, registerCore } from "./shared";

registerCore();

const DEFAULT_WHITELIST = ["Container", "GridContainer", "Image"];

export const attributes: StoryAttribute[] = [
  {
    name: "ghostCard",
    label: "Componente faltante 1",
    type: "string",
    default: "GhostCard",
    group: "Schema",
  },
  {
    name: "ghostTable",
    label: "Componente faltante 2",
    type: "string",
    default: "GhostTable",
    group: "Schema",
  },
  {
    name: "definitionComponent",
    label: "Componente en definitions",
    type: "string",
    default: "GhostDefinition",
    group: "Schema",
  },
  {
    name: "whitelist",
    label: "Whitelist explícita",
    type: "json",
    default: DEFAULT_WHITELIST,
    group: "Validación",
  },
  {
    name: "validItemComponent",
    label: "Componente item válido",
    type: "string",
    default: "Later",
    group: "Schema",
  },
];

const buildSchema = (config: {
  ghostCard: string;
  ghostTable: string;
  definitionComponent: string;
  validItemComponent: string;
}) => {
  const sampleSchema = {
    view: {
      name: "validationRoot",
      component: "Container",
      content: {
        grid: {
          name: "validationGrid",
          component: "GridContainer",
          content: {
            image: {
              name: "validationImage",
              component: "Image",
              src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E",
            },
            missingCard: {
              name: "validationMissingCard",
              component: config.ghostCard,
            },
            missingTable: {
              name: "validationMissingTable",
              component: config.ghostTable,
            },
          },
        },
      },
    },
    definitions: {
      ghost: {
        name: "validationGhost",
        component: config.definitionComponent,
      },
    },
  };

  const validSchema = {
    view: {
      name: "validRoot",
      component: "Container",
      content: {
        list: {
          name: "validList",
          component: "ListContainer",
          content: {
            item: {
              name: "validLater",
              component: config.validItemComponent,
            },
          },
        },
      },
    },
  };
  return { sampleSchema, validSchema };
};

export default function SchemaValidationStory(props: Record<string, any> = {}) {
  const {
    ghostCard = "GhostCard",
    ghostTable = "GhostTable",
    definitionComponent = "GhostDefinition",
    whitelist = DEFAULT_WHITELIST,
    validItemComponent = "Later",
  } = props;
  const whitelistList = Array.isArray(whitelist)
    ? whitelist.map(String)
    : DEFAULT_WHITELIST;
  const { sampleSchema, validSchema } = buildSchema({
    ghostCard,
    ghostTable,
    definitionComponent,
    validItemComponent,
  });
  const registry = getComponents();
  const references = collectSchemaComponents(sampleSchema);
  const issues = validateSchemaComponents(sampleSchema, registry);
  const issuesWithList = validateSchemaComponents(sampleSchema, whitelistList);
  const validIssues = validateSchemaComponents(validSchema, [
    "Container",
    "ListContainer",
  ]);

  return (
    <StoryFrame
      testId="story-contracts-schema-validation"
      title="Schema validation"
      description="collectSchemaComponents recorre todo el árbol y validateSchemaComponents reporta componentes no registrados con su ruta."
    >
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-header d-flex justify-content-between">
              <span className="fw-semibold">Referencias encontradas</span>
              <span
                className="badge text-bg-secondary"
                data-testid="validation-reference-count"
              >
                {references.length}
              </span>
            </div>
            <ul
              className="list-group list-group-flush"
              data-testid="validation-reference-list"
            >
              {references.map((reference) => (
                <li
                  key={`${reference.component}-${reference.path}`}
                  className="list-group-item small d-flex justify-content-between gap-2"
                  data-testid="validation-reference"
                  data-component={reference.component}
                >
                  <code>{reference.component}</code>
                  <span className="text-muted">{reference.path}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-header d-flex justify-content-between">
              <span className="fw-semibold">Issues vs registry</span>
              <span
                className="badge text-bg-danger"
                data-testid="validation-issues-count"
              >
                {issues.length}
              </span>
            </div>
            <ul
              className="list-group list-group-flush"
              data-testid="validation-issue-list"
            >
              {issues.map((issue) => (
                <li
                  key={`${issue.component}-${issue.path}`}
                  className="list-group-item small"
                  data-testid="validation-issue"
                  data-component={issue.component}
                >
                  <div className="text-danger">{issue.message}</div>
                  <div className="text-muted">
                    path: {issue.path} · component: {issue.component}
                  </div>
                </li>
              ))}
              {issues.length === 0 && (
                <li className="list-group-item small text-success">
                  Todos los componentes están registrados.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header fw-semibold small">
          Validación con whitelist explícita
        </div>
        <div className="card-body small">
          <div data-testid="validation-whitelist-count">
            Whitelist [{whitelistList.join(", ")}] → issues:{" "}
            {issuesWithList.length}
          </div>
          <div data-testid="validation-whitelist-components">
            {issuesWithList.map((issue) => issue.component).join(", ")}
          </div>
          <div className="mt-2 text-success" data-testid="validation-valid-result">
            Valid schema issues: {validIssues.length}
          </div>
        </div>
      </div>
    </StoryFrame>
  );
}
