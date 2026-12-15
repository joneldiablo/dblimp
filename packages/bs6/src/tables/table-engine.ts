import React from "react";

import { unflatten } from "@dblimp/core";

import type {
  NormalizedTableResponse,
  TableColumn,
  TableColumnsInput,
  TableOrder,
  TableParams,
} from "./types";

/** Stable JSON serialization used for prop-change comparisons. */
export const serialize = (value: any): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

const isPlainObject = (value: any): value is Record<string, any> =>
  !!value &&
  typeof value === "object" &&
  !Array.isArray(value) &&
  !React.isValidElement(value) &&
  !(value instanceof Date);

/**
 * Deep-merges plain objects while preserving React elements and replacing
 * arrays/primitives. Undefined source values are ignored (bs5 deepMerge
 * semantics) and the inputs are not mutated.
 */
export const mergeSectionData = (base: any, ...sources: any[]): any => {
  let target = base;
  for (const source of sources) {
    if (source === undefined) continue;
    if (isPlainObject(target) && isPlainObject(source)) {
      const out: Record<string, any> = { ...target };
      for (const key of Object.keys(source)) {
        const value = source[key];
        if (value === undefined) continue;
        out[key] =
          isPlainObject(out[key]) && isPlainObject(value)
            ? mergeSectionData(out[key], value)
            : value;
      }
      target = out;
    } else {
      target = source;
    }
  }
  return target;
};

/**
 * Normalises object-map or array column definitions into a stable array.
 * Mirrors bs5 behaviour: `col.name` wins, otherwise the object key is used.
 */
export const normalizeColumns = (
  columns?: TableColumnsInput | null
): TableColumn[] => {
  if (!columns) return [];
  if (Array.isArray(columns)) {
    return columns
      .filter(Boolean)
      .map((col, index) => {
        const name = (col as any).name || String(index);
        return { ...(col as any), name };
      });
  }
  return Object.entries(columns).map(([key, col]) => ({
    ...(col as any),
    name: (col as any)?.name || key,
  }));
};

export const columnNamesOf = (columns: TableColumn[]): string[] =>
  columns.map((col) => col.name);

export interface ColumnOption {
  label: any;
  value: string;
}

export const buildColumnOptions = (
  columns: TableColumn[]
): ColumnOption[] =>
  columns.map((col) => ({
    label: col.label ?? col.name,
    value: col.name,
  }));

/** Default server-driven table params, matching Kreditor defaults. */
export const DEFAULT_TABLE_PARAMS: TableParams = {
  limit: 10,
  page: 1,
  filters: {},
  fields: [],
  order: { created_at: "DESC" },
  search: "",
};

export const cloneTableParams = (params: Partial<TableParams> = {}): TableParams => {
  const merged = mergeSectionData(
    {},
    DEFAULT_TABLE_PARAMS,
    params
  ) as TableParams;
  return {
    ...merged,
    filters: { ...(merged.filters || {}) },
    fields: Array.isArray(merged.fields) ? [...merged.fields] : [],
    order:
      merged.order && typeof merged.order === "object"
        ? { ...(merged.order as TableOrder) }
        : merged.order ?? null,
    limit: merged.limit === false ? false : Number(merged.limit ?? 10),
    page: Number(merged.page ?? 1) || 1,
    search: merged.search ?? "",
  };
};

export const createTableParams = (
  initial: Partial<TableParams> = {},
  propsParams?: Partial<TableParams>
): TableParams =>
  cloneTableParams(mergeSectionData({}, initial, propsParams || {}) as Partial<TableParams>);

/**
 * Applies a partial params update (including dotted keys such as
 * `{ "filters.taxId": "abc" }`) over the current params.
 *
 * `filters` merge key-by-key, while `order` and `fields` are replaced. This
 * mirrors Kreditor's `delete params.order; loadData({ order })` behaviour.
 */
export const mergeTableParams = (
  current: TableParams,
  updates: Record<string, any> = {}
): TableParams => {
  const normalized = unflatten(updates || {});
  const next: TableParams = {
    ...current,
    filters: { ...(current.filters || {}) },
    fields: Array.isArray(current.fields) ? [...current.fields] : [],
  };

  Object.entries(normalized).forEach(([key, value]) => {
    if (value === undefined) return;
    if (key === "filters") {
      if (isPlainObject(value)) {
        next.filters = { ...next.filters, ...value };
      }
      return;
    }
    if (key === "order") {
      next.order =
        value && typeof value === "object"
          ? { ...(value as TableOrder) }
          : value;
      return;
    }
    if (key === "fields") {
      next.fields = Array.isArray(value) ? [...value] : value;
      return;
    }
    if (key === "limit") {
      next.limit = value === false ? false : Number(value);
      return;
    }
    if (key === "page") {
      next.page = Number(value) || 1;
      return;
    }
    next[key] =
      isPlainObject(next[key]) && isPlainObject(value)
        ? mergeSectionData(next[key], value)
        : value;
  });

  return next;
};

export const cleanFilters = (
  filters: Record<string, any> = {}
): Record<string, any> => {
  const out: Record<string, any> = {};
  Object.entries(filters || {}).forEach(([key, value]) => {
    if (value === "" || (Array.isArray(value) && value.length === 0)) return;
    if (value === undefined) return;
    out[key] = value;
  });
  return out;
};

export interface BuildBodyOptions {
  transformBody?: (
    body: TableParams
  ) => TableParams | void | null | undefined;
}

/**
 * Builds the POST body sent to `apiService`: clones params, removes empty
 * filters and optionally applies an app-specific transformation.
 *
 * Kreditor-specific rewrites (`progress_value`, `created_at` range) belong in
 * the passed `transformBody` so this package stays domain agnostic.
 */
export const buildRequestBody = (
  params: TableParams,
  options: BuildBodyOptions = {}
): TableParams => {
  const body = mergeSectionData({}, params) as TableParams;
  body.filters = cleanFilters(params.filters);
  const transformed = options.transformBody
    ? options.transformBody(body)
    : undefined;
  return (transformed || body) as TableParams;
};

export const isRepeatedResponse = (payload: any): boolean =>
  !!payload &&
  typeof payload === "object" &&
  payload.success === false &&
  payload.reason === "repeated";

export const errorMessageFrom = (payload: any): string | undefined => {
  if (!payload) return undefined;
  if (typeof payload === "string") return payload;
  if (payload instanceof Error) return payload.message;
  if (typeof payload.message === "string" && payload.message) {
    return payload.message;
  }
  if (typeof payload.errorMessage === "string" && payload.errorMessage) {
    return payload.errorMessage;
  }
  if (typeof payload.error === "string" && payload.error) return payload.error;
  if (payload.error && typeof payload.error.message === "string") {
    return payload.error.message;
  }
  if (typeof payload.reason === "string" && payload.reason !== "repeated") {
    return payload.reason;
  }
  return undefined;
};

/**
 * Normalises API responses into table state fields. Accepts the Kreditor
 * response shape `{ data, limit, page, totalRows, totalPages }` and derives
 * missing pagination values when possible.
 */
export const normalizeTableResponse = (
  payload: any,
  params: TableParams
): NormalizedTableResponse => {
  const variant = payload?.variant || "danger";
  if (!payload || typeof payload !== "object" || !Array.isArray(payload.data)) {
    return {
      ok: false,
      data: [],
      limit: params.limit,
      page: params.page,
      totalRows: 0,
      totalPages: 1,
      error: payload,
      message: errorMessageFrom(payload),
      variant,
    };
  }

  const data = payload.data as any[];
  const rawLimit = payload.limit ?? params.limit;
  const limit: number | false =
    rawLimit === false
      ? false
      : Number.isFinite(Number(rawLimit))
      ? Number(rawLimit)
      : 10;
  const page = Number(payload.page ?? params.page ?? 1) || 1;
  const totalRows = Number(
    payload.totalRows ?? payload.total ?? data.length ?? 0
  );
  const computedPages =
    limit === false ? 1 : Math.max(1, Math.ceil(totalRows / limit));
  const rawPages = Number(payload.totalPages ?? computedPages);

  return {
    ok: true,
    data,
    limit,
    page,
    totalRows: Number.isFinite(totalRows) ? totalRows : 0,
    totalPages:
      Number.isFinite(rawPages) && rawPages > 0 ? rawPages : computedPages,
    variant,
  };
};

export const filterParamKey = (
  filterName?: string,
  columnName?: string
): string => {
  if (filterName && filterName.startsWith("filters.")) {
    return filterName.slice("filters.".length);
  }
  return filterName || columnName || "";
};

export const getFilterValue = (
  filters: Record<string, any> = {},
  filterName?: string,
  columnName?: string
): any => {
  if (!filterName) return columnName ? filters[columnName] : undefined;
  if (filterName.startsWith("filters.")) {
    const key = filterName.slice("filters.".length);
    return filters[key];
  }
  return Object.prototype.hasOwnProperty.call(filters, filterName)
    ? filters[filterName]
    : columnName
    ? filters[columnName]
    : filters[filterName];
};

export const resolveVertical = (
  vertical: boolean | string[] | undefined,
  breakpoint?: string
): boolean => {
  if (typeof vertical === "boolean") return vertical;
  if (Array.isArray(vertical)) {
    return !!breakpoint && vertical.includes(breakpoint);
  }
  return false;
};
