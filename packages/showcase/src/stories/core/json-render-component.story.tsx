import type { StoryAttribute } from "../../types";
import { CounterCard } from "./demo-components";
import EventLog, { StoryFrame, registerCore } from "./shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "CounterCard (JsonRenderComponent)",
    group: "CounterCard",
  },
  {
    name: "start",
    label: "Valor inicial",
    type: "range",
    default: 0,
    min: 0,
    max: 20,
    step: 1,
    group: "CounterCard",
  },
  {
    name: "counterName",
    label: "name",
    type: "string",
    default: "jrc-demo",
    group: "CounterCard",
    description: "Sufijo del canal increment.<name>.",
  },
  {
    name: "metaHeading",
    label: "Título del panel de contrato",
    type: "string",
    default: "Contrato estático",
    group: "Contrato",
  },
];

export default function JsonRenderComponentStory(props: Record<string, any> = {}) {
  const {
    title = "CounterCard (JsonRenderComponent)",
    start = 0,
    counterName = "jrc-demo",
    metaHeading = "Contrato estático",
  } = props;
  const startValue = Number.isFinite(Number(start)) ? Number(start) : 0;
  const contract = CounterCard.styleContract;
  const eventNames = Object.keys(CounterCard.events ?? {});

  return (
    <StoryFrame
      testId="story-json-render-component"
      title="JsonRenderComponent"
      description="Clase schema-first con static template, defaultProps, styleContract, mutations y eventos canónicos."
    >
      <div className="row g-3">
        <div className="col-12 col-md-7">
          <CounterCard
            key={`jrc-${counterName}-${startValue}`}
            name={counterName}
            title={title}
            start={startValue}
            _props={{ "data-testid": "json-render-component-demo" }}
          />
        </div>
        <div className="col-12 col-md-5">
          <div
            className="card h-100"
            data-testid="jrc-contract-meta"
          >
            <div className="card-header small fw-semibold">
              {metaHeading}
            </div>
            <div className="card-body small">
              <div>
                <strong>jsClass:</strong> {CounterCard.jsClass}
              </div>
              <div>
                <strong>Slots:</strong> {(CounterCard.slots ?? []).join(", ")}
              </div>
              <div data-testid="jrc-events-meta">
                <strong>Events:</strong> {eventNames.join(", ")}
              </div>
              <div>
                <strong>styleContract.container:</strong>{" "}
                {String(contract?.container)}
              </div>
              <div>
                <strong>styleContract.tokens:</strong>{" "}
                {Object.keys(contract?.tokens ?? {}).join(", ")}
              </div>
              <div>
                <strong>styleContract.slots:</strong>{" "}
                {(contract?.slots ?? []).join(", ")}
              </div>
              <div>
                <strong>template sections:</strong>{" "}
                {Object.keys(CounterCard.template?.view ?? {}).join(", ")}
              </div>
            </div>
          </div>
        </div>
      </div>
      <EventLog
        title="Eventos increment.*"
        testId="jrc-event-log"
        events={[`increment.${counterName}`]}
      />
    </StoryFrame>
  );
}
