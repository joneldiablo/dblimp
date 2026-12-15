import { ComplexComponent } from "@dblimp/core";

import { StoryFrame, registerCore } from "./shared";

registerCore();

const schema = {
  view: {
    card: {
      name: "complexCard",
      component: "Container",
      classes: "p-3 border rounded bg-light",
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
};

export default function ComplexComponentStory() {
  return (
    <StoryFrame
      testId="story-complex-component"
      title="ComplexComponent"
      description="Resuelve referencias $data/... y plantillas $definitions/... con resolveRefs antes de renderizar con JsonRender."
    >
      <ComplexComponent
        name="complex-component-demo"
        schema={schema}
        user={{ name: "Ada Lovelace", role: "Engineer" }}
        project="Showcase Core"
        items={["Schema-first", "Eventos", "Container queries"]}
        itemCount={3}
        _props={{ "data-testid": "complex-component-root" }}
      />
      <div className="small text-muted mt-2" data-testid="complex-data-probe">
        user.name = Ada Lovelace · items[0] = Schema-first
      </div>
    </StoryFrame>
  );
}
