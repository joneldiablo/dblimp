import { CounterCard } from "./demo-components";
import EventLog, { StoryFrame, registerCore } from "./shared";

registerCore();

export default function JsonRenderComponentStory() {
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
            name="jrc-demo"
            title="CounterCard (JsonRenderComponent)"
            start={0}
            _props={{ "data-testid": "json-render-component-demo" }}
          />
        </div>
        <div className="col-12 col-md-5">
          <div
            className="card h-100"
            data-testid="jrc-contract-meta"
          >
            <div className="card-header small fw-semibold">
              Contrato estático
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
        events={["increment.jrc-demo"]}
      />
    </StoryFrame>
  );
}
