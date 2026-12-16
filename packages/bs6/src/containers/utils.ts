import type { CSSProperties } from "react";

import {
  DEFAULT_BREAKPOINTS,
  containerStyle,
  tokenStyle,
  type StyleContract,
} from "@dblimp/core";

/** Joins any mix of strings/arrays/objects into a single class attribute. */
export const joinClasses = (...values: unknown[]): string => {
  const out: string[] = [];
  values.forEach((value) => {
    if (!value) return;
    if (typeof value === "string") {
      out.push(value);
    } else if (Array.isArray(value)) {
      const nested = joinClasses(...value);
      if (nested) out.push(nested);
    } else if (typeof value === "object") {
      Object.entries(value as Record<string, unknown>).forEach(([key, val]) => {
        if (key === "." || !val) return;
        out.push(key);
      });
    }
  });
  return out.join(" ").replace(/\s+/g, " ").trim();
};

/**
 * Unwraps the canonical `{ [componentName]: detail }` envelope emitted by
 * `emitComponentEvent`. Raw payloads are accepted as a compatibility fallback
 * for legacy `eventHandler.dispatch` callers.
 */
export const extractEventDetail = <T = any>(
  payload: any,
  componentName: string
): T => {
  if (
    payload &&
    typeof payload === "object" &&
    Object.prototype.hasOwnProperty.call(payload, componentName)
  ) {
    return payload[componentName] as T;
  }
  return payload as T;
};

/** Resolves a JsonRender section name to its short key. */
export const sectionKey = (
  sectionName: string,
  componentName: string
): string => {
  const prefix = `${componentName}-`;
  return sectionName.startsWith(prefix)
    ? sectionName.slice(prefix.length)
    : sectionName;
};

/** Inline style object from a component style contract (container + tokens). */
export const contractStyle = (
  contract: StyleContract | undefined,
  instanceName: string,
  extra: CSSProperties = {}
): CSSProperties => {
  if (!contract) return { ...extra };
  return {
    ...containerStyle(contract, instanceName),
    ...tokenStyle(contract.tokens),
    ...extra,
  };
};

/** Resolves a breakpoint name from a width using the BS6 breakpoints by default. */
export const resolveBreakpoint = (
  width: number,
  breakpoints: Record<string, number> = DEFAULT_BREAKPOINTS
): string | undefined =>
  Object.keys(breakpoints)
    .filter((key) => width >= (breakpoints[key] ?? 0))
    .sort((a, b) => (breakpoints[a] ?? 0) - (breakpoints[b] ?? 0))
    .pop();

/** Ignores rejected promises returned by Bootstrap 6 async plugin lifecycle calls. */
export const swallowAsync = (result: unknown): void => {
  if (result && typeof (result as Promise<void>).catch === "function") {
    (result as Promise<void>).catch(() => undefined);
  }
};
