import { useEffect, useRef, useState } from "react";

import { offEvent, onEvent } from "@dblimp/core";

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

const safeStringify = (value: unknown): string => {
  try {
    return JSON.stringify(value, (_key, val) => {
      if (typeof val === "function") return "[Function]";
      if (val instanceof Set) return Array.from(val);
      return val;
    });
  } catch {
    return String(value);
  }
};

/**
 * Local, visible event log for showcase stories. The shell also mirrors every
 * event that crosses the preview postMessage bridge; this component keeps the
 * feedback readable inside the iframe itself.
 */
export default function EventLog({
  title = "Eventos",
  events,
  testId = "table-event-log",
  max = 40,
}: EventLogProps) {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const ownerRef = useRef(`table-log-${Math.random().toString(36).slice(2)}`);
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
      <div className="card-header d-flex items-center justify-content-between gap-2">
        <span className="fw-semibold small">{title}</span>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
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
          <li className="list-group-item text-body-secondary small">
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
