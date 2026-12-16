import { useMemo, useState } from "react";

import {
  JsonRender,
  addComponents,
  emitEvent,
  getComponents,
} from "@dblimp/core";

import { ProjectBadge } from "./demo-components";
import type { StoryAttribute } from "../../types";
import EventLog, { StoryFrame, registerCore } from "./shared";

registerCore();
addComponents({ ProjectBadge });

const DEFAULT_LIST_ITEMS = [
  "Tags nativos (h3, p, ul, li…)",
  "Componentes registrados por nombre",
  "Props, classes, style y _props",
];

export const attributes: StoryAttribute[] = [
  {
    name: "heading",
    label: "Título",
    type: "string",
    default: "JsonRender básico",
    group: "Contenido",
  },
  {
    name: "intro",
    label: "Intro",
    type: "textarea",
    default: "Construye árboles React desde objetos JSON plano.",
    group: "Contenido",
  },
  {
    name: "listItems",
    label: "Items de lista",
    type: "json",
    default: DEFAULT_LIST_ITEMS,
    group: "Contenido",
  },
  {
    name: "badgeText",
    label: "Texto ProjectBadge",
    type: "string",
    default: "ProjectBadge (schema-first)",
    group: "Componente",
  },
  {
    name: "buttonPrefix",
    label: "Prefijo del botón",
    type: "string",
    default: "Contador local",
    group: "Botón",
  },
  {
    name: "buttonClasses",
    label: "Clases del botón",
    type: "string",
    default: "btn btn-success mt-2",
    group: "Estilos",
  },
  {
    name: "containerClasses",
    label: "Clases del Container",
    type: "string",
    default: "p-3 border rounded",
    group: "Estilos",
  },
];

const buildListContent = (items: unknown) => {
  const list =
    Array.isArray(items) && items.length ? items : DEFAULT_LIST_ITEMS;
  const content: Record<string, any> = {};
  list.forEach((item, index) => {
    content[`item${index}`] = { tag: "li", content: String(item) };
  });
  return content;
};

export default function JsonRenderStory(props: Record<string, any> = {}) {
  const {
    heading = "JsonRender básico",
    intro = "Construye árboles React desde objetos JSON plano.",
    listItems = DEFAULT_LIST_ITEMS,
    badgeText = "ProjectBadge (schema-first)",
    buttonPrefix = "Contador local",
    buttonClasses = "btn btn-success mt-2",
    containerClasses = "p-3 border rounded",
  } = props;
  const [count, setCount] = useState(0);
  const renderer = useMemo(() => new JsonRender({ name: "jsonRenderStory" }), []);
  const projectRegistered = Boolean(getComponents().ProjectBadge);

  const view = {
    name: "jsonRenderRoot",
    component: "Container",
    classes: containerClasses,
    fullWidth: true,
    content: {
      heading: { tag: "h3", classes: "h5", content: heading },
      intro: {
        tag: "p",
        classes: "text-muted small",
        content: intro,
      },
      list: {
        tag: "ul",
        classes: "mb-2",
        content: buildListContent(listItems),
      },
      badge: {
        name: "jsonRenderBadge",
        component: "ProjectBadge",
        text: badgeText,
      },
      action: {
        name: "json-render-button",
        component: "Component",
        tag: "button",
        type: "button",
        classes: buttonClasses,
        content: `${buttonPrefix}: ${count}`,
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
