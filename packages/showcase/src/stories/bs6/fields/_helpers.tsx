import { useEffect, useRef, useState } from "react";
import {
  emitEvent,
  offComponentEvent,
  offEvent,
  onComponentEvent,
  onEvent,
} from "@dblimp/core";

/** Subscribes to a component event and returns the last emitted detail. */
export function useComponentValue<T = unknown>(
  event: string,
  name: string,
  initial: T
): T {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const owner = `story-${event}-${name}`;
    onComponentEvent(
      event,
      name,
      (payload) => {
        const detail =
          payload && typeof payload === "object" && name in payload
            ? (payload as Record<string, unknown>)[name]
            : payload;
        setValue(detail as T);
      },
      owner
    );
    return () => offComponentEvent(event, name, owner);
  }, [event, name]);
  return value;
}

/**
 * Tracks both outgoing `change.<name>` and incoming `update.<name>` events
 * so the story preview reflects local typing and external updates.
 */
export function useFieldValue<T = unknown>(name: string, initial: T): T {
  const [value, setValue] = useState<T>(initial);
  const initialRef = useRef(initial);
  useEffect(() => {
    const owner = `story-field-${name}`;
    const onChange = (payload: unknown) => {
      const detail =
        payload && typeof payload === "object" && name in payload
          ? (payload as Record<string, unknown>)[name]
          : payload;
      setValue(detail as T);
    };
    const onUpdate = (update: unknown) => {
      if (update && typeof update === "object") {
        const updateObj = update as Record<string, unknown>;
        if ("value" in updateObj) {
          if (updateObj.value !== undefined) setValue(updateObj.value as T);
          return;
        }
        if (updateObj.reset) {
          setValue(initialRef.current);
        }
        return;
      }
      if (update !== undefined) setValue(update as T);
    };
    onComponentEvent("change", name, onChange, owner);
    onEvent(`update.${name}`, onUpdate, owner);
    return () => {
      offComponentEvent("change", name, owner);
      offEvent(`update.${name}`, owner);
    };
  }, [name]);
  return value;
}

/** Sends an incoming `update.<name>` payload to a field instance. */
export function emitUpdate(
  name: string,
  update: Record<string, unknown>
): void {
  emitEvent(`update.${name}`, update);
}

/** Formats values for the small state preview shown under each story. */
export function formatValue(value: unknown): string {
  if (value === undefined) return "—";
  if (value === null) return "null";
  if (typeof value === "string") return value === "" ? "(vacío)" : value;
  if (typeof value === "boolean" || typeof value === "number") {
    return String(value);
  }
  if (typeof File !== "undefined" && value instanceof File) return value.name;
  if (Array.isArray(value)) {
    return `[${value.map((item) => formatValue(item)).join(", ")}]`;
  }
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

interface ValuePreviewProps {
  testId: string;
  label?: string;
  value: unknown;
}

export function ValuePreview({
  testId,
  label = "Valor actual",
  value,
}: ValuePreviewProps) {
  return (
    <p className="mt-3 mb-0 small text-body-secondary" data-testid={testId}>
      {label}: <code data-testid={`${testId}-code`}>{formatValue(value)}</code>
    </p>
  );
}
