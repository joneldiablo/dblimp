import { resolveRefs } from "@dblimp/core";

const NON_PRIMITIVE_FIELDS = ["label", "description", "title", "content"];

/**
 * Resolves a data item against a schema definition while preserving ReactNode
 * fields (labels/descriptions) that `resolveRefs` would otherwise serialize.
 */
export const resolveItemSchema = (
  template: any,
  context: {
    props: any;
    state: any;
    data: Record<string, any>;
    eval?: Record<string, any>;
  }
): any => {
  const { data, eval: evalBag, ...rest } = context;
  const tokens: Record<string, any> = {};
  const safeData: Record<string, any> = { ...data };
  const key = data?.name ?? "item";

  NON_PRIMITIVE_FIELDS.forEach((field) => {
    const value = data?.[field];
    if (value !== null && typeof value === "object") {
      const token = `__dbl_${field}_${key}__`;
      tokens[token] = value;
      safeData[field] = token;
    }
  });

  const section = resolveRefs(template, {
    ...rest,
    data: safeData,
    eval: evalBag || {},
  });

  const lookup = (root: any, path: string): any =>
    path.split("/").reduce((value, part) => value?.[part], root);

  const restore = (node: any): any => {
    if (typeof node === "string") {
      if (Object.prototype.hasOwnProperty.call(tokens, node)) {
        return tokens[node];
      }
      if (node.startsWith("$data/")) {
        return lookup(data, node.slice(6));
      }
      if (node.startsWith("$eval/")) {
        return lookup(evalBag || {}, node.slice(6));
      }
      if (node.startsWith("$props/")) {
        return lookup(context.props, node.slice(6));
      }
      return node;
    }
    if (Array.isArray(node)) return node.map(restore);
    if (node && typeof node === "object") {
      Object.keys(node).forEach((prop) => {
        node[prop] = restore(node[prop]);
      });
    }
    return node;
  };

  return restore(section);
};
