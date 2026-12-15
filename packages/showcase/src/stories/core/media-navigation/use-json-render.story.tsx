import { addComponents, useJsonRender, type ComponentProps } from "@dblimp/core";

import { CounterCard, ProjectBadge } from "../demo-components";
import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();
addComponents({ ProjectBadge, CounterCard });

const hookSchema = {
  view: {
    root: {
      name: "ujrRoot",
      component: "Container",
      classes: "p-3 border rounded",
      fullWidth: true,
      _props: { "data-testid": "ujr-schema-root" },
      content: {
        title: {
          name: "ujrTitle",
          tag: "h3",
          classes: "h5",
          content: "useJsonRender: ${data/user} (${data/role})",
          _props: { "data-testid": "ujr-title" },
        },
        note: {
          tag: "p",
          classes: "text-muted small",
          content:
            "Hook funcional: resuelve el schema con data/definitions y lo entrega a JsonRender.",
        },
        badge: {
          name: "ujrBadge",
          component: "ProjectBadge",
          text: "ProjectBadge dentro del hook",
        },
        counter: {
          name: "ujr-counter",
          component: "CounterCard",
          title: "CounterCard dentro del hook",
          start: 3,
        },
      },
    },
  },
  definitions: {},
};

interface HarnessProps extends ComponentProps {
  user: string;
  role: string;
}

function HookHarness(props: HarnessProps) {
  const content = useJsonRender(props, hookSchema, {
    data: { user: props.user, role: props.role },
  });
  return <>{content}</>;
}

export default function UseJsonRenderStory() {
  return (
    <StoryFrame
      testId="story-media-use-json-render"
      title="useJsonRender"
      description="Hook para componentes funcionales: recibe props+nombre, resuelve referencias y devuelve nodos React."
    >
      <div data-testid="ujr-root-wrapper">
        <HookHarness
          name="ujr-root"
          user="Ada"
          role="Engineer"
          _props={{ "data-testid": "ujr-harness-root" }}
        />
      </div>
      <EventLog
        title="Eventos del CounterCard embebido"
        testId="ujr-event-log"
        events={["increment.ujr-counter"]}
      />
    </StoryFrame>
  );
}
