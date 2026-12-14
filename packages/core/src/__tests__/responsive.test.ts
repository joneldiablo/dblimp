import { describe, expect, it } from "vitest";

import {
  DEFAULT_BREAKPOINTS,
  containerQueryBetween,
  containerQueryBelow,
  containerQueryUp,
} from "../responsive/breakpoints";
import {
  containerStyle,
  defineStyleContract,
  responsiveCss,
  tokenStyle,
} from "../responsive/style-contract";

describe("responsive breakpoints and style contract", () => {
  it("matches Bootstrap 6 alpha 2 breakpoints", () => {
    expect(DEFAULT_BREAKPOINTS).toEqual({
      xs: 0,
      sm: 576,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    });
  });

  it("builds container queries with optional container names", () => {
    expect(containerQueryUp("md")).toBe("@container (width >= 768px)");
    expect(containerQueryBelow("lg")).toBe("@container (width < 1024px)");
    expect(containerQueryBetween("sm", "lg")).toBe(
      "@container (width >= 576px) and (width < 1024px)"
    );
    expect(containerQueryUp("2xl", { containerName: "card" })).toBe(
      "@container card (width >= 1536px)"
    );
  });

  it("normalizes style contracts and tokens", () => {
    const contract = defineStyleContract({
      tokens: { "card-pad": "1rem", "--custom": 4 },
      slots: ["root", "body"],
    });

    expect(contract.container).toBe("inline-size");
    expect(contract.tokens).toEqual({
      "--dbl-card-pad": "1rem",
      "--custom": 4,
    });
    expect(contract.slots).toEqual(["root", "body"]);

    expect(containerStyle(contract, "demo")).toEqual({
      containerType: "inline-size",
      containerName: "dbl-demo",
    });
    expect(tokenStyle({ pad: 8 })).toEqual({ "--dbl-pad": 8 });
  });

  it("generates base and container-query CSS", () => {
    const css = responsiveCss(
      ".card",
      {
        xs: { padding: 8 },
        md: { padding: 16, flexDirection: "column" },
      },
      { containerName: "card" }
    );

    expect(css).toContain(".card{padding:8px;}");
    expect(css).toContain(
      "@container card (width >= 768px){.card{padding:16px;flex-direction:column;}}"
    );
  });
});
