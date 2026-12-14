import { getComponents } from "./component-registry";

export interface SchemaComponentReference {
  component: string;
  path: string;
}

export interface SchemaValidationIssue extends SchemaComponentReference {
  message: string;
}

/**
 * Walks a schema/template object and collects every registered component name
 * referenced through a string `component` property.
 */
export const collectSchemaComponents = (
  node: any,
  path: string[] = [],
  acc: SchemaComponentReference[] = [],
  seen: WeakSet<object> = new WeakSet()
): SchemaComponentReference[] => {
  if (!node || typeof node !== "object") return acc;
  if (seen.has(node)) return acc;
  seen.add(node);

  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      if (typeof item === "string") return;
      collectSchemaComponents(item, [...path, String(index)], acc, seen);
    });
    return acc;
  }

  if (typeof node.component === "string") {
    acc.push({
      component: node.component,
      path: path.length ? path.join(".") : "$",
    });
  }

  Object.entries(node).forEach(([key, value]) => {
    if (key === "component" || value === null || typeof value !== "object") {
      return;
    }
    collectSchemaComponents(value, [...path, key], acc, seen);
  });

  return acc;
};

const toNameSet = (
  components?: Record<string, unknown> | Iterable<string>
): Set<string> => {
  if (!components) return new Set(Object.keys(getComponents()));
  if (typeof (components as any)[Symbol.iterator] === "function") {
    return new Set(components as Iterable<string>);
  }
  return new Set(Object.keys(components as Record<string, unknown>));
};

/**
 * Validates that every component referenced by a schema is registered.
 * Useful in tests/CI and dev diagnostics.
 */
export const validateSchemaComponents = (
  schema: any,
  components?: Record<string, unknown> | Iterable<string>
): SchemaValidationIssue[] => {
  const registered = toNameSet(components);
  return collectSchemaComponents(schema)
    .filter((reference) => !registered.has(reference.component))
    .map((reference) => ({
      ...reference,
      message: `Component "${reference.component}" is not registered (at ${reference.path})`,
    }));
};
