import React from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { setLang } from "@dblimp/core";

import {
  FORMATS,
  addFormatTemplates,
  defaultFormatter,
  formatCellValue,
  resolveFormatter,
} from "../formatters";

beforeAll(() => {
  setLang("en-US");
});

describe("FORMATS", () => {
  it("formats date/time/datetime with empty fallback for non-strings", () => {
    expect(FORMATS.date("2024-01-02")).toBe("01/02/2024");
    expect(FORMATS.date(null, { empty: "-" })).toBe("-");
    expect(FORMATS.datetime("2024-01-02")).toBe("01/02/2024 00:00:00");
    expect(FORMATS.datetime(12 as any, { empty: "" })).toBe("");
    expect(FORMATS.time("2024-01-02T10:30:00")).toBe("10:30:00");
    expect(FORMATS.time(10 as any, { empty: "--" })).toBe("--");
  });

  it("formats currency, number and decimal with empty fallback", () => {
    expect(FORMATS.currency(12.5, { currency: "USD" })).toBe("$12.50");
    expect(FORMATS.currency("12" as any, { empty: "N/A" })).toBe("N/A");
    expect(FORMATS.number(1234.5)).toBe("1,234.5");
    expect(FORMATS.decimal(1234.5)).toBe("1,234.5");
    expect(FORMATS.number("x" as any, { empty: "-" })).toBe("-");
  });

  it("formats booleans with configurable labels", () => {
    expect(FORMATS.boolean(true, {})).toBe("Yes");
    expect(FORMATS.boolean(false, {})).toBe("Not");
    expect(FORMATS.boolean(true, { true: "Sí", false: "No" })).toBe("Sí");
    expect(FORMATS.boolean(0, { true: "Sí", false: "No" })).toBe("No");
  });

  it("formats component columns with resolved props and .cell suffix", () => {
    const buildContent = vi.fn((props: any) => props);
    const jsonRender = { buildContent } as any;
    const data = { id: 7, name: "Alice" };
    const result = FORMATS.component(
      "raw-value",
      {
        component: "CheckboxField",
        type: "text",
        name: ["checkbox", "$data/id"],
        extra: "$data/name",
      },
      data,
      jsonRender,
      "flag"
    ) as any;

    expect(buildContent).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      component: "CheckboxField",
      type: "text",
      name: "checkbox-7.cell",
      extra: "Alice",
      value: "raw-value",
      id: 7,
      data,
      columnName: "flag",
    });
  });

  it("forces boolean value in component formatter when type=boolean", () => {
    const jsonRender = { buildContent: vi.fn((p) => p) } as any;
    const result = FORMATS.component(
      "truthy",
      { component: "CheckboxField", type: "boolean", name: "check" },
      { id: 1 },
      jsonRender,
      "done"
    ) as any;
    expect(result.value).toBe(true);
    expect(result.name).toBe("check.cell");
  });
});

describe("formatter registry helpers", () => {
  it("adds custom formatter templates and resolves them", () => {
    const custom = vi.fn((raw: any) => `#${raw}`);
    addFormatTemplates({ customFormat: custom });
    expect(FORMATS.customFormat).toBe(custom);
    expect(resolveFormatter({ name: "x", format: "customFormat" })).toBe(custom);
    expect(resolveFormatter({ name: "x", format: custom as any })).toBe(custom);
    expect(resolveFormatter({ name: "x", format: "missing" })).toBe(
      defaultFormatter
    );
  });

  it("formats cells using explicit formatter functions", () => {
    const column = {
      name: "value",
      format: (raw: any, _opts: any, row: any) =>
        React.createElement("span", null, `${raw}-${row.id}`),
    };
    const node = formatCellValue(
      column,
      { id: 3, value: "ok" },
      column,
      {} as any
    );
    const element = node as React.ReactElement;
    expect(element.type).toBe("span");
    expect((element.props as any).children).toBe("ok-3");
  });

  it("default formatter handles empty placeholder and translation context", () => {
    expect(defaultFormatter("", { empty: "-" }, {}, null, "c")).toBe("-");
    expect(defaultFormatter(undefined, { empty: "-" }, {}, null, "c")).toBe("-");
    expect(defaultFormatter("Hello", {}, {}, null, "c")).toBe("Hello");
  });
});
