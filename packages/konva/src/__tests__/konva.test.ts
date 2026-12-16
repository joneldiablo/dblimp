import { describe, expect, it, vi } from "vitest";

vi.mock("react-konva", () => ({
  Stage: () => null,
  Layer: "Layer",
  Group: "Group",
  Rect: "Rect",
  Circle: "Circle",
  Text: "Text",
  Transformer: "Transformer",
}));

import konvaComponents, {
  kComponents,
  konvaComponents as namedComponents,
} from "../index";

const EXPECTED_WRAPPERS = [
  "StageKonva",
  "LayerKonva",
  "GroupKonva",
  "RectKonva",
  "CircleKonva",
  "TextKonva",
  "TransformerKonva",
];

describe("@dblimp/konva component map", () => {
  it("wraps react-konva stage, layer, string intrinsic shapes and transformer", () => {
    EXPECTED_WRAPPERS.forEach((name) => {
      const component = namedComponents[name];
      expect(component, `missing ${name}`).toBeTruthy();
      expect(
        typeof component === "function" || typeof component === "object",
        `${name} must be a React component`
      ).toBe(true);
    });
    expect(namedComponents.StageKonva.wrapper).toBe(false);
    expect(namedComponents.LayerKonva.wrapper).toBe(false);
    expect(namedComponents.RectKonva.wrapper).toBe(false);
  });

  it("keeps Trapezoid and exposes the same map through all aliases", () => {
    expect(namedComponents.Trapezoid).toBeTruthy();
    expect(kComponents).toBe(namedComponents);
    expect(konvaComponents).toBe(namedComponents);
  });
});
