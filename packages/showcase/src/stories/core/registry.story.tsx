import { useMemo, useState } from "react";

import { JsonRender, addComponents, emitEvent } from "@dblimp/core";

import type { StoryAttribute } from "../../types";
import { ProjectBadge } from "./demo-components";
import { registerCore } from "./shared";

registerCore();
addComponents({ ProjectBadge });

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "Schema-first JsonRender",
    group: "Contenido",
  },
  {
    name: "text",
    label: "Texto",
    type: "textarea",
    default:
      "Rendered from a JSON schema using coreComponents y un componente project schema-first registrado.",
    group: "Contenido",
  },
  {
    name: "badgeText",
    label: "Texto ProjectBadge",
    type: "string",
    default: "ProjectBadge registrado en JsonRender",
    group: "Contenido",
  },
  {
    name: "buttonLabel",
    label: "Etiqueta del botón",
    type: "string",
    default: "Click me",
    group: "Botón",
  },
  {
    name: "buttonClasses",
    label: "Clases del botón",
    type: "string",
    default: "btn btn-primary mt-2",
    group: "Estilos",
  },
  {
    name: "containerClasses",
    label: "Clases del Container",
    type: "string",
    default: "p-3 border rounded bg-light",
    group: "Estilos",
  },
];

export default function RegistryStory(props: Record<string, any> = {}) {
  const {
    title = "Schema-first JsonRender",
    text = "Rendered from a JSON schema using coreComponents y un componente project schema-first registrado.",
    badgeText = "ProjectBadge registrado en JsonRender",
    buttonLabel = "Click me",
    buttonClasses = "btn btn-primary mt-2",
    containerClasses = "p-3 border rounded bg-light",
  } = props;
  const [count, setCount] = useState(0);
  const renderer = useMemo(() => new JsonRender({ name: "registryStory" }), []);

  const view = {
    name: "registryDemo",
    component: "Container",
    classes: containerClasses,
    fullWidth: true,
    content: {
      title: { tag: "h3", classes: "h5", content: title },
      text: {
        tag: "p",
        classes: "text-muted small",
        content: text,
      },
      badge: {
        name: "registryBadge",
        component: "ProjectBadge",
        text: badgeText,
      },
      button: {
        name: "registryButton",
        component: "Component",
        tag: "button",
        type: "button",
        classes: buttonClasses,
        content: `${buttonLabel} (${count})`,
        _props: {
          "data-testid": "increment",
          onClick: () => {
            const next = count + 1;
            setCount(next);
            emitEvent("click.registry-button", { count: next });
          },
        },
      },
    },
  };

  return (
    <div data-testid="story-registry" className="p-2">
      <p className="small text-muted">
        Id histórico <code>core/engine/registry</code> conservado.
      </p>
      {renderer.buildContent(view)}
    </div>
  );
}
