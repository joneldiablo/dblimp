import { useEffect, useRef, useState, type ReactNode } from "react";

import { addComponents, coreComponents, offEvent, onEvent } from "@dblimp/core";

let registered = false;

export function registerCore(): void {
  if (registered) return;
  registered = true;
  addComponents(coreComponents);
}

export interface StoryFrameProps {
  testId: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}

export function StoryFrame({
  testId,
  title,
  description,
  children,
}: StoryFrameProps) {
  return (
    <div data-testid={testId} className="p-2">
      <h2 className="h4 mb-1">{title}</h2>
      {description ? (
        <p className="text-muted small mb-3">{description}</p>
      ) : null}
      {children}
    </div>
  );
}

export const safeStringify = (value: unknown): string => {
  try {
    return JSON.stringify(value, (_key, val) => {
      if (typeof val === "function") return "[Function]";
      if (val instanceof Set) return Array.from(val);
      if (val instanceof Map) return Object.fromEntries(val);
      return val;
    });
  } catch {
    return String(value);
  }
};

export const unwrapEnvelope = <T,>(payload: any, name: string): T =>
  payload && typeof payload === "object" && name in payload
    ? (payload[name] as T)
    : (payload as T);

export interface EventLogProps {
  title?: string;
  events: string[];
  testId?: string;
  max?: number;
}

interface LogEntry {
  id: number;
  event: string;
  payload: string;
}

/**
 * Visible event log local to a story. Subscriptions use explicit channels so
 * the log works even with event-handler cache semantics.
 */
export default function EventLog({
  title = "Eventos",
  events,
  testId = "core-event-log",
  max = 40,
}: EventLogProps) {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const ownerRef = useRef(`core-log-${Math.random().toString(36).slice(2)}`);
  const idRef = useRef(1);
  const channelsKey = events.join("\n");

  useEffect(() => {
    const owner = ownerRef.current;
    const channels = channelsKey ? channelsKey.split("\n") : [];
    channels.forEach((channel) => {
      onEvent(
        channel,
        (payload: unknown) => {
          setEntries((prev) => [
            ...prev.slice(-(max - 1)),
            {
              id: idRef.current++,
              event: channel,
              payload: safeStringify(payload),
            },
          ]);
        },
        owner
      );
    });
    return () => {
      channels.forEach((channel) => offEvent(channel, owner));
    };
  }, [channelsKey, max]);

  return (
    <div className="card mt-3" data-testid={testId}>
      <div className="card-header d-flex align-items-center justify-content-between gap-2">
        <span className="fw-semibold small">{title}</span>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid={`${testId}-clear`}
          onClick={() => setEntries([])}
        >
          Limpiar
        </button>
      </div>
      <ul
        className="list-group list-group-flush"
        style={{ maxHeight: 220, overflowY: "auto" }}
      >
        {entries.length === 0 && (
          <li className="list-group-item text-muted small">
            Sin eventos todavía.
          </li>
        )}
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="list-group-item small"
            data-testid="local-event-entry"
            data-event-name={entry.event}
          >
            <code>{entry.event}</code>
            <div
              className="text-break font-monospace"
              style={{ fontSize: "0.72rem" }}
            >
              {entry.payload}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
