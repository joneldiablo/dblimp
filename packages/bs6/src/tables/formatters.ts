import type React from "react";

import { formatValue, resolveRefs, t } from "@dblimp/core";

import type { TableColumn, TableFormatter } from "./types";

const DATE_FORMATTER = (raw: any, params: Record<string, any> = {}) =>
  typeof raw !== "string"
    ? params.empty || ""
    : formatValue(raw, { ...params, format: "date" });

const DATETIME_FORMATTER = (raw: any, params: Record<string, any> = {}) =>
  typeof raw !== "string"
    ? params.empty || ""
    : formatValue(raw, { ...params, format: "datetime" });

const TIME_FORMATTER = (raw: any, params: Record<string, any> = {}) =>
  typeof raw !== "string"
    ? params.empty || ""
    : formatValue(raw, { ...params, format: "time" });

const CURRENCY_FORMATTER = (raw: any, params: Record<string, any> = {}) =>
  typeof raw !== "number"
    ? params.empty || ""
    : formatValue(raw, { ...params, format: "currency" });

const NUMBER_FORMATTER = (raw: any, params: Record<string, any> = {}) =>
  typeof raw !== "number"
    ? params.empty || ""
    : formatValue(raw, { ...params, format: "number" });

/**
 * Cell formatters ported from `@dblimp/bs5` `table.tsx`.
 *
 * Extra formats can be registered through {@link addFormatTemplates}.
 */
export const FORMATS: Record<string, TableFormatter> = {
  component: (raw, rawprops, data, jsonRender, colName) => {
    const props = resolveRefs(rawprops || {}, { data });
    if (props.type === "boolean") {
      props.value = !!raw;
    } else {
      props.value = raw;
    }
    props.name =
      [props.name].flat().filter(Boolean).join("-") + ".cell";
    props.id = data?.id;
    props.data = data;
    props.columnName = colName;
    return jsonRender.buildContent(props);
  },
  date: DATE_FORMATTER,
  datetime: DATETIME_FORMATTER,
  time: TIME_FORMATTER,
  currency: CURRENCY_FORMATTER,
  number: NUMBER_FORMATTER,
  /** Kreditor schemas use `format: "decimal"`; map it to locale number. */
  decimal: NUMBER_FORMATTER,
  boolean: (raw, params: Record<string, any> = {}) => {
    const trueLabel = params.true ?? "Yes";
    const falseLabel = params.false ?? "Not";
    return raw ? trueLabel : falseLabel;
  },
};

/**
 * Registers or overrides formatter templates.
 */
export const addFormatTemplates = (
  newTemplates: Record<string, TableFormatter> = {}
): void => {
  Object.assign(FORMATS, newTemplates);
};

/**
 * Default fallback formatter (empty placeholder + i18n translation).
 */
export const defaultFormatter: TableFormatter = (
  raw,
  options,
  _data,
  _jsonRender,
  _colName
) => {
  const opts = options || {};
  if ((raw === "" || typeof raw !== "string") && opts.empty) {
    return opts.empty;
  }
  return t(raw, opts.context);
};

/**
 * Resolves the formatter for a column: supports custom functions, registered
 * format names and falls back to {@link defaultFormatter}.
 */
export const resolveFormatter = (col: TableColumn): TableFormatter => {
  if (typeof col.format === "function") {
    return col.format;
  }
  if (typeof col.format === "string") {
    const registered = FORMATS[col.format];
    if (registered) return registered;
  }
  return defaultFormatter;
};

/**
 * Formats a cell value using the resolved formatter.
 */
export const formatCellValue = (
  col: TableColumn,
  rowData: Record<string, any>,
  options: any,
  jsonRender: any
): React.ReactNode => {
  const cellData =
    typeof rowData[col.name] !== "undefined" ? rowData[col.name] : true;
  return resolveFormatter(col)(cellData, options || col, rowData, jsonRender, col.name);
};
