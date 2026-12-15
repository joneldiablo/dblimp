import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  Component,
  emitComponentEvent,
  emitEvent,
  eventChannel,
  offComponentEvent,
  onComponentEvent,
  type ComponentProps,
} from "@dblimp/core";

import EventLog, { StoryFrame, registerCore, unwrapEnvelope } from "./shared";

registerCore();

class EchoProbe extends Component<ComponentProps> {
  static jsClass = "EchoProbe";

  static events = {
    ping: {
      description: "Emitted from Component.emit with canonical envelope.",
      payload: { message: "string", at: "string" },
    },
  };

  ping(message: string): boolean {
    return this.emit("ping", { message, at: new Date().toISOString() });
  }

  protected content(): ReactNode {
    return (
      <span className="badge text-bg-secondary" data-testid="echo-probe">
        EchoProbe:{this.props.name}
      </span>
    );
  }
}

export default function EventsStory() {
  const probeRef = useRef<EchoProbe | null>(null);
  const ownerRef = useRef(`events-story-${Math.random().toString(36).slice(2)}`);
  const [subscribed, setSubscribed] = useState(true);
  const [received, setReceived] = useState<string[]>([]);
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    if (!subscribed) return;
    const owner = ownerRef.current;
    onComponentEvent(
      "ping",
      "events-demo",
      (payload: any) => {
        const detail = unwrapEnvelope<{ message?: string }>(
          payload,
          "events-demo"
        );
        setReceived((prev) => [
          ...prev.slice(-9),
          detail?.message ?? "(sin mensaje)",
        ]);
      },
      owner
    );
    return () => offComponentEvent("ping", "events-demo", owner);
  }, [subscribed]);

  const sendPing = () => {
    const message = `ping #${counter}`;
    setCounter((value) => value + 1);
    probeRef.current?.ping(message);
  };

  return (
    <StoryFrame
      testId="story-contracts-events"
      title="Eventos: emit / on / off"
      description="Canal canónico <evento>.<name> con envelope { [name]: detail }. Suscripción activa controlable y log visible."
    >
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <EchoProbe ref={probeRef} name="events-demo" />
        <button
          type="button"
          className="btn btn-sm btn-primary"
          data-testid="contracts-emit"
          onClick={sendPing}
        >
          EchoProbe.emit("ping")
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="contracts-emit-direct"
          onClick={() =>
            emitComponentEvent("ping", "events-demo", {
              message: "emitComponentEvent directo",
              at: new Date().toISOString(),
            })
          }
        >
          emitComponentEvent("ping")
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="contracts-emit-raw"
          onClick={() =>
            emitEvent("custom.event", {
              hello: "mundo",
              at: new Date().toISOString(),
            })
          }
        >
          emitEvent("custom.event")
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="contracts-toggle-subscription"
          onClick={() => setSubscribed((value) => !value)}
        >
          {subscribed ? "offComponentEvent" : "onComponentEvent"}
        </button>
      </div>

      <div className="row g-2">
        <div className="col-12 col-md-6">
          <div className="card">
            <div className="card-header small fw-semibold">
              Metadatos y suscripción
            </div>
            <div className="card-body small">
              <div>
                <strong>Channel:</strong>{" "}
                <code data-testid="contracts-channel">
                  {eventChannel("ping", "events-demo")}
                </code>
              </div>
              <div>
                <strong>Evento declarado:</strong>{" "}
                {Object.keys(EchoProbe.events).join(", ")}
              </div>
              <div className="mt-1">
                <strong>Suscripción:</strong>{" "}
                <span
                  className={`badge ${subscribed ? "text-bg-success" : "text-bg-secondary"}`}
                  data-testid="contracts-subscription-state"
                >
                  {subscribed ? "ON" : "OFF"}
                </span>
              </div>
              <div className="mt-2">
                <strong>Recibidos por onComponentEvent:</strong>{" "}
                <span data-testid="contracts-received-count">
                  {received.length}
                </span>
              </div>
              <ul
                className="list-group list-group-flush mt-2"
                data-testid="contracts-received-list"
              >
                {received.length === 0 && (
                  <li className="list-group-item small text-muted">
                    Sin mensajes recibidos.
                  </li>
                )}
                {received.map((message, index) => (
                  <li key={`${message}-${index}`} className="list-group-item small">
                    {message}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <EventLog
            title="Event log (canales explícitos)"
            testId="contracts-event-log"
            events={["ping.events-demo", "custom.event"]}
          />
        </div>
      </div>
    </StoryFrame>
  );
}
