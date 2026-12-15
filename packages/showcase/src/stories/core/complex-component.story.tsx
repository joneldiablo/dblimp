import { ComplexComponent } from "@dblimp/core";

import type { StoryAttribute } from "../../types";
import { StoryFrame, registerCore } from "./shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "userName",
    label: "user.name",
    type: "string",
    default: "Ada Lovelace",
    group: "Datos",
  },
  {
    name: "userRole",
    label: "user.role",
    type: "string",
    default: "Engineer",
    group: "Datos",
  },
  {
    name: "project",
    label: "project",
    type: "string",
    default: "Showcase Core",
    group: "Datos",
  },
  {
    name: "items",
    label: "items",
    type: "json",
    default: ["Schema-first", "Eventos", "Container queries"],
    group: "Datos",
  },
  {
    name: "itemCount",
    label: "items declarados",
    type: "number",
    default: 3,
    min: 0,
    max: 20,
    step: 1,
    group: "Datos",
  },
  {
    name: "cardClasses",
    label: "Clases del card",
    type: "string",
    default: "p-3 border rounded bg-light",
    group: "Estilos",
  },
];

const DEFAULT_ITEMS = ["Schema-first", "Eventos", "Container queries"];

const buildSchema = (config: {
  cardClasses: string;
  itemTotal: number;
}) => ({
  view: {
    card: {
      name: "complexCard",
      component: "Container",
      classes: config.cardClasses,
      fullWidth: true,
      content: {
        title: {
          name: "complexTitle",
          tag: "h3",
          classes: "h5",
          content: "Hola, ${data/user/name}",
          _props: { "data-testid": "complex-title" },
        },
        subtitle: {
          tag: "p",
          classes: "text-muted small",
          content: "Proyecto: $data/project",
        },
        badge: {
          ref: "$definitions/badgeTemplate",
          name: "complexBadge",
          _props: { "data-testid": "complex-badge" },
        },
        items: {
          name: "complexItems",
          tag: "div",
          classes: "d-flex flex-wrap gap-1 mt-2",
          content: {
            item0: {
              tag: "span",
              classes: "badge text-bg-secondary",
              content: "$data/items/0",
            },
            item1: {
              tag: "span",
              classes: "badge text-bg-secondary",
              content: "$data/items/1",
            },
            item2: {
              tag: "span",
              classes: "badge text-bg-secondary",
              content: "$data/items/2",
            },
          },
        },
        counter: {
          name: "complexCounter",
          tag: "p",
          classes: "small mt-2 mb-0",
          content: "Items declarados: $data/itemCount",
          _props: { "data-testid": "complex-item-count" },
        },
      },
    },
  },
  definitions: {
    badgeTemplate: {
      tag: "span",
      classes: "badge text-bg-primary",
      content: "Rol: $data/user/role",
    },
  },
  rules: {},
});

export default function ComplexComponentStory(props: Record<string, any> = {}) {
  const {
    userName = "Ada Lovelace",
    userRole = "Engineer",
    project = "Showcase Core",
    items = DEFAULT_ITEMS,
    itemCount = 3,
    cardClasses = "p-3 border rounded bg-light",
  } = props;
  const itemList = Array.isArray(items) ? items : DEFAULT_ITEMS;
  const itemTotal = Number.isFinite(Number(itemCount)) ? Number(itemCount) : 3;
  const schema = buildSchema({ cardClasses, itemTotal: itemTotal || 0 });
  return (
    <StoryFrame
      testId="story-complex-component"
      title="ComplexComponent"
      description="Resuelve referencias $data/... y plantillas $definitions/... con resolveRefs antes de renderizar con JsonRender."
    >
      <ComplexComponent
        name="complex-component-demo"
        schema={schema}
        user={{ name: userName, role: userRole }}
        project={project}
        items={itemList}
        itemCount={itemTotal}
        _props={{ "data-testid": "complex-component-root" }}
      />
      <div className="small text-muted mt-2" data-testid="complex-data-probe">
        user.name = {userName} · items[0] = {String(itemList[0] ?? "—")}
      </div>
    </StoryFrame>
  );
}
