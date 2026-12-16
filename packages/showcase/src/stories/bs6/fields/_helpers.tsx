import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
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
  initialRef.current = initial;
  const prevName = useRef(name);
  useEffect(() => {
    if (prevName.current !== name) {
      prevName.current = name;
      setValue(initialRef.current);
    }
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

function serializeValue(value: unknown): string {
  if (value === undefined) return "undefined";
  if (typeof value === "function") return String(value);
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
}

/**
 * Synchronizes attributes changed in the shell with a mounted field instance.
 * Skips the initial mount (the field already receives defaults as props) and
 * only emits the keys whose serialized value actually changed.
 */
export function useFieldPropSync(
  name: string,
  updates: Record<string, unknown>
): void {
  const first = useRef(true);
  const previous = useRef<Record<string, string>>({});
  const latest = useRef(updates);
  latest.current = updates;
  const signature = Object.entries(updates)
    .map(([key, value]) => `${key}:${serializeValue(value)}`)
    .join("|");
  useEffect(() => {
    const current = latest.current;
    const nextPrevious: Record<string, string> = {};
    Object.entries(current).forEach(([key, value]) => {
      nextPrevious[key] = serializeValue(value);
    });
    if (first.current) {
      first.current = false;
      previous.current = nextPrevious;
      return;
    }
    const changed: Record<string, unknown> = {};
    Object.entries(current).forEach(([key, value]) => {
      if (previous.current[key] !== nextPrevious[key]) changed[key] = value;
    });
    previous.current = nextPrevious;
    if (Object.keys(changed).length) emitUpdate(name, changed);
  }, [name, signature]);
}

/** Local state initialized from a prop and re-synced whenever the prop changes. */
export function useSyncedState<T>(
  propValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(propValue);
  useEffect(() => {
    setValue(propValue);
  }, [propValue]);
  return [value, setValue];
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
