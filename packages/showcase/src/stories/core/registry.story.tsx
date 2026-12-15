import { useMemo, useState } from "react";

import { JsonRender, addComponents, emitEvent } from "@dblimp/core";

import { ProjectBadge } from "./demo-components";
import { registerCore } from "./shared";

registerCore();
addComponents({ ProjectBadge });

export default function RegistryStory() {
  const [count, setCount] = useState(0);
  const renderer = useMemo(() => new JsonRender({ name: "registryStory" }), []);

  const view = {
    name: "registryDemo",
    component: "Container",
    classes: "p-3 border rounded bg-light",
    fullWidth: true,
    content: {
      title: { tag: "h3", classes: "h5", content: "Schema-first JsonRender" },
      text: {
        tag: "p",
        classes: "text-muted small",
        content:
          "Rendered from a JSON schema using coreComponents y un componente project schema-first registrado.",
      },
      badge: {
        name: "registryBadge",
        component: "ProjectBadge",
        text: "ProjectBadge registrado en JsonRender",
      },
      button: {
        name: "registryButton",
        component: "Component",
        tag: "button",
        type: "button",
        classes: "btn btn-primary mt-2",
        content: `Click me (${count})`,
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
