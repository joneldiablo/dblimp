import type React from "react";

export type ClassValue =
  | string
  | string[]
  | Record<string, any>
  | null
  | undefined;

export type TableOrderDirection = "ASC" | "DESC";

export type TableOrder = Record<string, TableOrderDirection>;

export interface TableFilterConfig {
  name?: string;
  component?: string;
  type?: string;
  showClear?: boolean;
  value?: any;
  [key: string]: any;
}

export type TableFormatter = (
  raw: any,
  options: any,
  data: Record<string, any>,
  jsonRender: any,
  colName: string
) => React.ReactNode;

/**
 * Column definition accepted by `Table` and `AioTable`.
 * `label` can be a ReactNode or a schema section (resolved through JsonRender).
 */
export interface TableColumn {
  name: string;
  label?: any;
  type?: string;
  width?: number | string;
  classes?: ClassValue;
  hClasses?: ClassValue;
  hHeadClasses?: ClassValue;
  hCellClasses?: ClassValue;
  vClasses?: ClassValue;
  vHeadClasses?: ClassValue;
  vCellClasses?: ClassValue;
  style?: React.CSSProperties;
  orderable?: boolean;
  format?: string | TableFormatter;
  formatOpts?: Record<string, any>;
  filter?: TableFilterConfig | false;
  empty?: any;
  context?: any;
  colSpan?: number | string;
  rowSpan?: number | string;
  [key: string]: any;
}

export type TableColumnsInput =
  | Record<string, Partial<TableColumn> & { name?: string }>
  | Array<Partial<TableColumn> & { name?: string }>;

export interface TableParams {
  limit: number | false;
  page: number;
  filters: Record<string, any>;
  fields: any[];
  order: TableOrder | null;
  search: string;
  [key: string]: any;
}

export interface AioTableTexts {
  refresh: string;
  show: string;
  records: string;
  columns: string;
  loading: string;
  retry: string;
  empty: string;
  error: string;
}

export interface AioTableCellEvent {
  name: string;
  value: any;
  id?: string | number;
  data?: Record<string, any>;
}

export interface AioTableSelectDetail {
  selected: number;
  selectedRows: Array<string | number>;
  rowId?: string | number;
  value?: boolean;
  row?: Record<string, any>;
}

export interface TableResponse {
  data?: any[];
  limit?: number | false;
  page?: number;
  totalRows?: number;
  totalPages?: number;
  success?: boolean;
  reason?: string;
  variant?: string;
  message?: string;
  [key: string]: any;
}

export interface NormalizedTableResponse {
  ok: boolean;
  data: any[];
  limit: number | false;
  page: number;
  totalRows: number;
  totalPages: number;
  error?: any;
  message?: string;
  variant: string;
}
