import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import {
  offComponentEvent,
  onComponentEvent,
} from "@dblimp/core";

/** Subscribes to a component event and returns the last emitted detail. */
export function useComponentValue<T = unknown>(
  event: string,
  name: string,
  initial: T
): T {
  const [value, setValue] = useState<T>(initial);
  const initialRef = useRef(initial);
  initialRef.current = initial;
  const prevName = useRef(name);
  useEffect(() => {
    if (prevName.current !== name) {
      prevName.current = name;
      setValue(initialRef.current);
    }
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

export function formatValue(value: unknown): string {
  if (value === undefined) return "—";
  if (typeof value === "string") return value;
  if (typeof value === "boolean" || typeof value === "number") {
    return String(value);
  }
  if (value && typeof value === "object") {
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
  label = "Último evento",
  value,
}: ValuePreviewProps) {
  return (
    <p className="mt-3 mb-0 small text-body-secondary" data-testid={testId}>
      {label}: <code data-testid={`${testId}-code`}>{formatValue(value)}</code>
    </p>
  );
}

// Inline SVG data URI avoids any external asset dependency in stories.
export const DEMO_LOGO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%232563eb'/%3E%3Cpath d='M8 20h24M20 8v24' stroke='white' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E";
