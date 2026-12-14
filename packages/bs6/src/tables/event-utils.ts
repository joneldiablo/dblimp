/**
 * Unwraps the canonical `{ [componentName]: detail }` envelope emitted by
 * `emitComponentEvent`. Raw payloads are accepted for compatibility with
 * field-style `update.<name>` / legacy dispatches.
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

/** Returns the first key of a payload envelope when present. */
export const payloadKey = (payload: any): string | undefined => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return undefined;
  }
  const keys = Object.keys(payload);
  return keys.length ? keys[0] : undefined;
};

/** Returns a boolean/primitive slot content check that treats []/false as empty. */
export const hasSlotContent = (value: any): boolean => {
  if (value === false || value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.some((item) => hasSlotContent(item));
  return true;
};

/** True when a filter value should be considered active (0 is active). */
export const isFilterValueActive = (value: any): boolean => {
  if (value === null || value === undefined || value === "") return false;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

/**
 * Parses row checkbox cell component event names:
 * `checkbox-<id>.cell`, optionally namespaced (`<table>-checkbox-<id>.cell`).
 */
export const parseCheckboxCellName = (
  cellName?: string
): string | undefined => {
  if (!cellName) return undefined;
  const match = /(?:^|-)?checkbox-(.+)\.cell$/.exec(cellName);
  return match ? match[1] : undefined;
};

/** Joins arbitrary class values (strings, arrays, conditional objects). */
export const joinClasses = (...values: any[]): string => {
  const out: string[] = [];
  const add = (value: any) => {
    if (!value) return;
    if (typeof value === "string") {
      out.push(...value.split(/\s+/).filter(Boolean));
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(add);
      return;
    }
    if (typeof value === "object") {
      Object.entries(value).forEach(([key, active]) => {
        if (key === "." || !active) return;
        add(key);
      });
    }
  };
  values.forEach(add);
  return Array.from(new Set(out)).join(" ");
};
