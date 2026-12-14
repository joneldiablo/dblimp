import React from "react";
import { describe, expect, it, vi } from "vitest";

import {
  buildColumnOptions,
  buildRequestBody,
  cleanFilters,
  cloneTableParams,
  columnNamesOf,
  createTableParams,
  errorMessageFrom,
  filterParamKey,
  getFilterValue,
  isRepeatedResponse,
  mergeSectionData,
  mergeTableParams,
  normalizeColumns,
  normalizeTableResponse,
  resolveVertical,
} from "../table-engine";
import {
  extractEventDetail,
  hasSlotContent,
  isFilterValueActive,
  parseCheckboxCellName,
} from "../event-utils";

describe("columns helpers", () => {
  it("normalizes object and array column definitions", () => {
    const fromObject = normalizeColumns({
      name: { label: "Name" },
      age: { name: "years", label: "Age" },
    });
    expect(columnNamesOf(fromObject)).toEqual(["name", "years"]);
    expect(fromObject[0].label).toBe("Name");

    const fromArray = normalizeColumns([
      { name: "a", label: "A" },
      { label: "B" },
    ]);
    expect(columnNamesOf(fromArray)).toEqual(["a", "1"]);
    expect(buildColumnOptions(fromArray)).toEqual([
      { label: "A", value: "a" },
      { label: "B", value: "1" },
    ]);
  });
});

describe("params helpers", () => {
  it("creates default params and merges prop overrides", () => {
    expect(cloneTableParams()).toMatchObject({
      limit: 10,
      page: 1,
      filters: {},
      fields: [],
      order: { created_at: "DESC" },
      search: "",
    });
    const params = createTableParams({}, { limit: false, page: 3, search: "x" });
    expect(params.limit).toBe(false);
    expect(params.page).toBe(3);
    expect(params.search).toBe("x");
  });

  it("merges dotted filter keys and replaces order/fields", () => {
    const base = createTableParams(
      {},
      { filters: { name: "a" }, order: { created_at: "DESC" }, fields: ["id"] }
    );
    const next = mergeTableParams(base, {
      "filters.status": ["open", "done"],
      order: { name: "ASC" },
      fields: ["id", "name"],
      page: "2",
    });
    expect(next.filters).toEqual({
      name: "a",
      status: ["open", "done"],
    });
    expect(next.order).toEqual({ name: "ASC" });
    expect(next.fields).toEqual(["id", "name"]);
    expect(next.page).toBe(2);
  });

  it("supports nested filter updates and limit false", () => {
    const base = createTableParams();
    const next = mergeTableParams(base, {
      filters: { created_at: ["2024-01-01", "2024-12-31"] },
      limit: false,
      search: "abc",
    });
    expect(next.filters.created_at).toEqual([
      "2024-01-01",
      "2024-12-31",
    ]);
    expect(next.limit).toBe(false);
    expect(next.search).toBe("abc");
  });

  it("cleans empty filters and builds request bodies", () => {
    expect(
      cleanFilters({
        a: "",
        b: [],
        c: 0,
        d: "x",
        e: ["y"],
        f: undefined,
      })
    ).toEqual({ c: 0, d: "x", e: ["y"] });

    const params = createTableParams({}, { filters: { a: "", b: 1 } });
    params.order = { created_at: "DESC" };
    const body = buildRequestBody(params, {
      transformBody: (draft) => {
        draft.filters.b = 2;
        return draft;
      },
    });
    expect(body.filters).toEqual({ b: 2 });
    // input params are not mutated by cleanup/transform
    expect(params.filters).toEqual({ a: "", b: 1 });
  });
});

describe("response normalization", () => {
  it("normalizes successful responses and derives pagination", () => {
    const params = createTableParams({}, { limit: 10, page: 1 });
    const response = normalizeTableResponse(
      { data: [{ id: 1 }], limit: 10, page: 1, totalRows: 25 },
      params
    );
    expect(response).toMatchObject({
      ok: true,
      totalRows: 25,
      totalPages: 3,
      limit: 10,
      page: 1,
    });

    const paged = normalizeTableResponse(
      { data: [], limit: 25, page: 2, totalRows: 30, totalPages: 2 },
      params
    );
    expect(paged).toMatchObject({
      ok: true,
      data: [],
      limit: 25,
      page: 2,
      totalPages: 2,
    });
  });

  it("handles limit false and error payloads", () => {
    const params = createTableParams();
    const unlimited = normalizeTableResponse(
      { data: [{ id: 1 }], limit: false, page: 1, totalRows: 1 },
      params
    );
    expect(unlimited.limit).toBe(false);
    expect(unlimited.totalPages).toBe(1);

    const failed = normalizeTableResponse(
      { success: false, message: "Nope", variant: "warning" },
      params
    );
    expect(failed.ok).toBe(false);
    expect(failed.message).toBe("Nope");
    expect(failed.variant).toBe("warning");

    const thrown = normalizeTableResponse(new Error("Network down"), params);
    expect(thrown.ok).toBe(false);
    expect(thrown.message).toBe("Network down");
  });

  it("detects repeated queue responses and extracts error messages", () => {
    expect(
      isRepeatedResponse({ success: false, error: true, reason: "repeated" })
    ).toBe(true);
    expect(isRepeatedResponse({ success: false, reason: "other" })).toBe(false);
    expect(errorMessageFrom({ error: "bad" })).toBe("bad");
    expect(errorMessageFrom({ error: { message: "deep" } })).toBe("deep");
    expect(errorMessageFrom({ reason: "repeated" })).toBeUndefined();
  });
});

describe("filter and layout helpers", () => {
  it("resolves filter keys and values", () => {
    expect(filterParamKey("filters.taxId", "taxId")).toBe("taxId");
    expect(filterParamKey(undefined, "taxId")).toBe("taxId");
    expect(getFilterValue({ taxId: "123" }, "filters.taxId", "taxId")).toBe(
      "123"
    );
    expect(getFilterValue({ status: true }, undefined, "status")).toBe(true);
    expect(isFilterValueActive(0)).toBe(true);
    expect(isFilterValueActive("")).toBe(false);
    expect(isFilterValueActive([])).toBe(false);
    expect(isFilterValueActive(["x"])).toBe(true);
  });

  it("resolves vertical responsive prop and slot content", () => {
    expect(resolveVertical(true)).toBe(true);
    expect(resolveVertical(false)).toBe(false);
    expect(resolveVertical(["xs", "sm"], "sm")).toBe(true);
    expect(resolveVertical(["xs", "sm"], "md")).toBe(false);
    expect(resolveVertical(undefined, "xs")).toBe(false);
    expect(hasSlotContent([])).toBe(false);
    expect(hasSlotContent(false)).toBe(false);
    expect(hasSlotContent([false, "x"])).toBe(true);
  });

  it("parses checkbox cell event names and event envelopes", () => {
    expect(parseCheckboxCellName("checkbox-42.cell")).toBe("42");
    expect(parseCheckboxCellName("company-checkbox-7.cell")).toBe("7");
    expect(parseCheckboxCellName("checkbox-7")).toBeUndefined();
    expect(parseCheckboxCellName("other.cell")).toBeUndefined();
    expect(
      extractEventDetail({ demo: { value: 1 } }, "demo")
    ).toEqual({ value: 1 });
    expect(extractEventDetail({ value: 1 }, "demo")).toEqual({ value: 1 });
  });
});

describe("mergeSectionData", () => {
  it("deep merges plain objects and preserves React elements", () => {
    const element = React.createElement("span", null, "x");
    const base = {
      style: { color: "red", fontSize: 12 },
      content: "old",
      classes: ["a"],
    };
    const result = mergeSectionData(base, {
      style: { color: "blue" },
      content: element,
      classes: ["b"],
      ignored: undefined,
    });
    expect(result.style).toEqual({ color: "blue", fontSize: 12 });
    expect(result.content).toBe(element);
    expect(result.classes).toEqual(["b"]);
    expect(result.ignored).toBeUndefined();
    // does not mutate inputs
    expect(base.style.color).toBe("red");
  });
});
