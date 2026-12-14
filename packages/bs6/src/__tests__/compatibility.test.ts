import { describe, expect, it } from "vitest";

import { addComponents, getComponents, resetComponents } from "@dblimp/core";
import { bs5Components } from "@dblimp/bs5";
import { bs6Components } from "../index";

describe("bs6 compatibility contract (D-07)", () => {
  it("covers every public bs5 component key", () => {
    const missing = Object.keys(bs5Components).filter(
      (name) => !(name in bs6Components)
    );
    expect(missing).toEqual([]);
  });

  it("names the new table family and field aliases", () => {
    expect(bs6Components).toHaveProperty("Action");
    expect(bs6Components).toHaveProperty("GridContainer");
    expect(bs6Components).toHaveProperty("SelectField");
    expect(bs6Components).toHaveProperty("select");
    expect(bs6Components).toHaveProperty("Navigation");
    expect(bs6Components).toHaveProperty("Table");
    expect(bs6Components).toHaveProperty("AioTable");
    expect(bs6Components).toHaveProperty("GroupField");
    expect(bs6Components).not.toHaveProperty("Group");
    expect(bs6Components).not.toHaveProperty("CardGroup");
    expect(bs6Components).not.toHaveProperty("GridGroup");
  });

  it("registers through the explicit component map", () => {
    resetComponents();
    addComponents(bs6Components);
    const registry = getComponents();
    expect(registry.GridContainer).toBe(bs6Components.GridContainer);
    expect(registry.AioTable).toBe(bs6Components.AioTable);
    expect(registry.select).toBe(bs6Components.select);
    resetComponents();
  });
});
