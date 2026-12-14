import {
  defineStyleContract,
  type ComponentEventsContract,
  type StyleContract,
} from "@dblimp/core";

import type { AioTableTexts } from "./types";

export const DEFAULT_AIO_TABLE_TEXTS: AioTableTexts = {
  refresh: "Refrescar",
  show: "Mostrar",
  records: "registros",
  columns: "Columnas",
  loading: "Cargando...",
  retry: "Reintentar",
  empty: "Sin registros",
  error: "No se pudieron cargar los datos",
};

export const AIO_TABLE_EVENTS: ComponentEventsContract = {
  ready: {
    description: "Table component is mounted and ready.",
    payload: { name: "string", params: "TableParams" },
  },
  load: {
    description: "A data request is about to be sent.",
    payload: { params: "TableParams" },
  },
  loaded: {
    description: "Data request finished successfully.",
    payload: {
      data: "any[]",
      totalRows: "number",
      totalPages: "number",
      page: "number",
      limit: "number | false",
      params: "TableParams",
    },
  },
  error: {
    description: "Data request failed.",
    payload: { error: "any", message: "string", variant: "string" },
  },
  change: {
    description: "Table data or params changed.",
    payload: { params: "TableParams", data: "any[]" },
  },
  refresh: {
    description: "Refresh action requested.",
    payload: { params: "TableParams" },
  },
  filter: {
    description: "Filter/search changed.",
    payload: { filters: "object", search: "string" },
  },
  order: {
    description: "Sort order changed.",
    payload: { order: "TableOrder | null" },
  },
  page: {
    description: "Current page changed.",
    payload: { page: "number" },
  },
  limit: {
    description: "Page size changed.",
    payload: { limit: "number | false" },
  },
  select: {
    description: "Row selection changed.",
    payload: {
      selected: "number",
      selectedRows: "Array<string | number>",
      rowId: "string | number",
      value: "boolean",
    },
  },
  columns: {
    description: "Visible columns changed.",
    payload: { columnNames: "string[]", columns: "TableColumn[]" },
  },
};

export const AIO_TABLE_STYLE_CONTRACT: StyleContract = defineStyleContract({
  container: "inline-size",
  tokens: {
    "table-toolbar-bg":
      "var(--bs-card-cap-bg, var(--bs-tertiary-bg, #f8f9fa))",
    "table-toolbar-pad-y": "0.5rem",
    "table-toolbar-gap": "0.5rem",
    "table-footer-bg":
      "var(--bs-card-cap-bg, var(--bs-tertiary-bg, #f8f9fa))",
    "table-columns-max-height": "200px",
    "table-z-dropdown": "1021",
  },
  slots: ["root", "toolbar", "table", "status", "footer", "columns"],
});
