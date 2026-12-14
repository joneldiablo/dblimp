import React from "react";

export interface SlotBuckets {
  header: React.ReactNode[];
  body: React.ReactNode[];
  footer: React.ReactNode[];
  content: React.ReactNode[];
}

/**
 * Splits children into header/body/footer/content buckets using the bs5
 * `container` prop convention. Strings and numbers go to `body`. Children
 * without a recognized container prop fall back to `fallback`.
 */
export const splitChildren = (
  children: React.ReactNode,
  fallback: "body" | "content" = "body"
): SlotBuckets => {
  const buckets: SlotBuckets = {
    header: [],
    body: [],
    footer: [],
    content: [],
  };

  React.Children.forEach(children, (child) => {
    if (
      child === null ||
      child === undefined ||
      typeof child === "boolean"
    ) {
      return;
    }
    if (typeof child === "string" || typeof child === "number") {
      buckets.body.push(child);
      return;
    }
    const element = child as React.ReactElement<any>;
    const childProps: any = element.props ?? {};
    const wrappedBySection = !!childProps.style?.["--component-name"];
    const childConf = wrappedBySection
      ? childProps.children?.props
      : childProps;
    const containerKey = childConf?.container;
    if (containerKey && (buckets as any)[containerKey]) {
      (buckets as any)[containerKey].push(child);
      return;
    }
    buckets[fallback].push(child);
  });

  return buckets;
};
