import { describe, expect, it } from "vitest";

import {
  collectSchemaComponents,
  validateSchemaComponents,
} from "../schema-utils";

describe("schema-utils", () => {
  const schema = {
    view: {
      name: "root",
      component: "GridContainer",
      content: {
        title: { tag: "h2", content: "Hello" },
        nested: {
          component: "Image",
          src: "/a.png",
        },
        list: [
          { component: "Icons", icon: "check" },
          { tag: "span", content: "plain" },
        ],
      },
    },
    definitions: {
      card: { component: "CardContainer" },
    },
  };

  it("collects component references with paths", () => {
    expect(collectSchemaComponents(schema)).toEqual([
      { component: "GridContainer", path: "view" },
      { component: "Image", path: "view.content.nested" },
      { component: "Icons", path: "view.content.list.0" },
      { component: "CardContainer", path: "definitions.card" },
    ]);
  });

  it("reports unregistered components", () => {
    const issues = validateSchemaComponents(schema, [
      "GridContainer",
      "Icons",
      "CardContainer",
    ]);
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatchObject({
      component: "Image",
      path: "view.content.nested",
    });
  });

  it("accepts a component map as registry", () => {
    const issues = validateSchemaComponents(schema, {
      GridContainer: {},
      Image: {},
      Icons: {},
      CardContainer: {},
    });
    expect(issues).toEqual([]);
  });
});
