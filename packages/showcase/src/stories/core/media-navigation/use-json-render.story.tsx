import { addComponents, useJsonRender, type ComponentProps } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { CounterCard, ProjectBadge } from "../demo-components";
import EventLog, { StoryFrame, registerCore } from "../shared";

registerCore();
addComponents({ ProjectBadge, CounterCard });

export const attributes: StoryAttribute[] = [
  {
    name: "user",
    label: "data/user",
    type: "string",
    default: "Ada",
    group: "Datos",
  },
  {
    name: "role",
    label: "data/role",
    type: "string",
    default: "Engineer",
    group: "Datos",
  },
  {
    name: "headingPrefix",
    label: "Prefijo del título",
    type: "string",
    default: "useJsonRender",
    group: "Schema",
  },
  {
    name: "note",
    label: "Nota",
    type: "string",
    default:
      "Hook funcional: resuelve el schema con data/definitions y lo entrega a JsonRender.",
    group: "Schema",
  },
  {
    name: "badgeText",
    label: "Texto ProjectBadge",
    type: "string",
    default: "ProjectBadge dentro del hook",
    group: "Schema",
  },
  {
    name: "counterTitle",
    label: "Título CounterCard",
    type: "string",
    default: "CounterCard dentro del hook",
    group: "Schema",
  },
  {
    name: "counterStart",
    label: "start CounterCard",
    type: "number",
    default: 3,
    group: "Schema",
  },
  {
    name: "rootClasses",
    label: "Clases del Container",
    type: "string",
    default: "p-3 border rounded",
    group: "Estilos",
  },
];

const buildHookSchema = (config: Record<string, any>) => ({
  view: {
    root: {
      name: "ujrRoot",
      component: "Container",
      classes: config.rootClasses,
      fullWidth: true,
      _props: { "data-testid": "ujr-schema-root" },
      content: {
        title: {
          name: "ujrTitle",
          tag: "h3",
          classes: "h5",
          content: config.headingPrefix + ": ${data/user} (${data/role})",
          _props: { "data-testid": "ujr-title" },
        },
        note: {
          tag: "p",
          classes: "text-muted small",
          content: config.note,
        },
        badge: {
          name: "ujrBadge",
          component: "ProjectBadge",
          text: config.badgeText,
        },
        counter: {
          name: "ujr-counter",
          component: "CounterCard",
          title: config.counterTitle,
          start: config.counterStart,
        },
      },
    },
  },
  definitions: {},
});

interface HarnessProps extends ComponentProps {
  user: string;
  role: string;
  schema: any;
}

function HookHarness(props: HarnessProps) {
  const content = useJsonRender(props, props.schema, {
    data: { user: props.user, role: props.role },
  });
  return <>{content}</>;
}

export default function UseJsonRenderStory(props: Record<string, any> = {}) {
  const {
    user = "Ada",
    role = "Engineer",
    headingPrefix = "useJsonRender",
    note = "Hook funcional: resuelve el schema con data/definitions y lo entrega a JsonRender.",
    badgeText = "ProjectBadge dentro del hook",
    counterTitle = "CounterCard dentro del hook",
    counterStart = 3,
    rootClasses = "p-3 border rounded",
  } = props;
  const hookSchema = buildHookSchema({
    headingPrefix,
    note,
    badgeText,
    counterTitle,
    counterStart,
    rootClasses,
  });
  return (
    <StoryFrame
      testId="story-media-use-json-render"
      title="useJsonRender"
      description="Hook para componentes funcionales: recibe props+nombre, resuelve referencias y devuelve nodos React."
    >
      <div data-testid="ujr-root-wrapper">
        <HookHarness
          key={`ujr-${counterStart}`}
          name="ujr-root"
          user={user}
          role={role}
          schema={hookSchema}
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
