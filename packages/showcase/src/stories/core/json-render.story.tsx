import { useMemo, useState } from "react";

import {
  JsonRender,
  addComponents,
  emitEvent,
  getComponents,
} from "@dblimp/core";

import { ProjectBadge } from "./demo-components";
import EventLog, { StoryFrame, registerCore } from "./shared";

registerCore();
addComponents({ ProjectBadge });

const basicSchema = {
  name: "jsonRenderRoot",
  component: "Container",
  classes: "p-3 border rounded",
  fullWidth: true,
  content: {
    heading: { tag: "h3", classes: "h5", content: "JsonRender básico" },
    intro: {
      tag: "p",
      classes: "text-muted small",
      content: "Construye árboles React desde objetos JSON plano.",
    },
    list: {
      tag: "ul",
      classes: "mb-2",
      content: {
        one: { tag: "li", content: "Tags nativos (h3, p, ul, li…)" },
        two: { tag: "li", content: "Componentes registrados por nombre" },
        three: { tag: "li", content: "Props, classes, style y _props" },
      },
    },
    badge: {
      name: "jsonRenderBadge",
      component: "ProjectBadge",
      text: "ProjectBadge (schema-first)",
    },
  },
};

export default function JsonRenderStory() {
  const [count, setCount] = useState(0);
  const renderer = useMemo(() => new JsonRender({ name: "jsonRenderStory" }), []);
  const projectRegistered = Boolean(getComponents().ProjectBadge);

  const view = {
    ...basicSchema,
    content: {
      ...basicSchema.content,
      action: {
        name: "json-render-button",
        component: "Component",
        tag: "button",
        type: "button",
        classes: "btn btn-success mt-2",
        content: `Contador local: ${count}`,
        _props: {
          "data-testid": "json-render-button",
          onClick: () => {
            const next = count + 1;
            setCount(next);
            emitEvent("click.json-render-button", { count: next });
          },
        },
      },
    },
  };

  return (
    <StoryFrame
      testId="story-json-render"
      title="JsonRender"
      description="Schema básico con tags nativos, Container de core, botón interactivo y ProjectBadge (componente project schema-first) registrado vía appCtrl/addComponents."
    >
      <span
        className="badge text-bg-light mb-2"
        data-testid="json-render-project-registered"
      >
        ProjectBadge registrado: {String(projectRegistered)}
      </span>
      <span
        className="badge text-bg-primary ms-1 mb-2"
        data-testid="json-render-count"
      >
        Clicks: {count}
      </span>
      <div className="mt-2">{renderer.buildContent(view)}</div>
      <EventLog
        title="Eventos de JsonRender"
        testId="json-render-event-log"
        events={["click.json-render-button", "click.registry-button"]}
      />
    </StoryFrame>
  );
}
