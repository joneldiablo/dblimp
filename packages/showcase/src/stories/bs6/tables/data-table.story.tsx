import "./browser-shim";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { emitComponentEvent, offEvent, onEvent } from "@dblimp/core";
import { DataTable, AioTable, type AioTableProps } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import EventLog from "./event-log";
import { TableIconStyles, registerBs6Tables } from "./shared";

registerBs6Tables();

type StaticRow = {
  id: number;
  name: string;
  category: string;
  price: number;
  created_at: string;
};

const STATIC_ROWS: StaticRow[] = [
  { id: 1, name: "Plan Básico", category: "Suscripción", price: 9.99, created_at: "2025-01-10" },
  { id: 2, name: "Plan Pro", category: "Suscripción", price: 29.99, created_at: "2025-02-14" },
  { id: 3, name: "Plugin Reportes", category: "Add-on", price: 15, created_at: "2025-03-02" },
  { id: 4, name: "Plugin Backups", category: "Add-on", price: 12.5, created_at: "2025-03-20" },
  { id: 5, name: "Soporte Prioritario", category: "Servicio", price: 49, created_at: "2025-04-01" },
];

const DEFAULT_DATA_TEXTS = {
  refresh: "Refrescar",
  show: "Mostrar",
  records: "registros",
  columns: "Columnas",
  loading: "Cargando…",
  retry: "Reintentar",
  empty: "Sin registros",
  error: "Error al cargar",
};

const DEFAULT_DATA_COLUMN_CONFIG = [
  { name: "_todo", label: "", width: 48, classes: "text-center", visible: true },
  { name: "id", label: "ID", type: "number", width: 64, visible: true },
  { name: "name", label: "Nombre", sortable: true, visible: true },
  { name: "category", label: "Categoría", sortable: true, visible: true },
  {
    name: "price",
    label: "Precio",
    type: "number",
    sortable: true,
    format: "currency",
    visible: true,
  },
  { name: "created_at", label: "Creado", sortable: true, format: "date", visible: true },
  { name: "actions", label: "Acciones", width: 110, visible: true },
];

export const attributes: StoryAttribute[] = [
  {
    name: "columns",
    label: "Columnas",
    type: "json",
    default: DEFAULT_DATA_COLUMN_CONFIG,
    group: "Columnas",
    description:
      "Configuración simplificada de columnas (name, label, sortable, visible, width, type, format).",
  },
  {
    name: "rows",
    label: "Filas (data)",
    type: "json",
    default: STATIC_ROWS,
    group: "Datos",
  },
  {
    name: "pageSizes",
    label: "Tamaños de página",
    type: "json",
    default: [5, 10],
    group: "Paginación",
  },
  {
    name: "texts",
    label: "Textos (texts)",
    type: "json",
    default: DEFAULT_DATA_TEXTS,
    group: "Textos",
  },
  {
    name: "columnSelector",
    label: "Selector de columnas",
    type: "boolean",
    default: true,
    group: "Toolbar",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

const unwrap = <T,>(payload: any, name: string): T =>
  payload && typeof payload === "object" && name in payload
    ? (payload[name] as T)
    : (payload as T);

const headerSlot = {
  name: "data-table-header-slot",
  tag: "span",
  classes: "badge bg-info-subtle text-info-emphasis",
  content: "DataTable = alias de AioTable",
  _props: { "data-testid": "data-table-header-slot" },
};

const footerSlot = {
  name: "data-table-footer-slot",
  tag: "span",
  classes: "small text-body-secondary",
  content: "data estático, sin apiService ni red",
  _props: { "data-testid": "data-table-footer-slot" },
};

export default function DataTableStory(props: Record<string, any> = {}) {
  const {
    columns: columnsConfig = DEFAULT_DATA_COLUMN_CONFIG,
    rows: rowsInput = STATIC_ROWS,
    pageSizes = [5, 10],
    texts: textsConfig = DEFAULT_DATA_TEXTS,
    columnSelector = true,
    classes = "",
  } = props;
  const tableRef = useRef<AioTable | null>(null);
  const ownerRef = useRef(`data-table-info-${Math.random().toString(36).slice(2)}`);
  const [selected, setSelected] = useState(0);
  const [lastAction, setLastAction] = useState("—");

  useEffect(() => {
    const owner = ownerRef.current;
    onEvent(
      "select.data-table-demo",
      (payload: any) => {
        const detail = unwrap<any>(payload, "data-table-demo");
        setSelected(detail?.selected ?? 0);
      },
      owner
    );
    onEvent(
      "columns.data-table-demo",
      () => {
        document
          .querySelector('[data-testid="data-table-col-selector"]')
          ?.removeAttribute("open");
      },
      owner
    );
    return () => {
      offEvent("select.data-table-demo", owner);
      offEvent("columns.data-table-demo", owner);
    };
  }, []);

  const handleRowCheck = useCallback((row: StaticRow, checked: boolean) => {
    tableRef.current?.onToggleSelectOne({
      id: row.id,
      data: row,
      [`checkbox-${row.id}.cell`]: checked,
    });
  }, []);

  const handleRowAction = useCallback((row: StaticRow) => {
    setLastAction(`${row.id} · ${row.name}`);
    emitComponentEvent("rowAction", "data-table-row-action", {
      id: row.id,
      name: row.name,
    });
  }, []);

  const columns = useMemo<NonNullable<AioTableProps["columns"]>>(
    () => {
      const baseColumns: Record<string, any> = {
      _todo: {
        label: "",
        width: 48,
        classes: "text-center",
        format: (_raw: any, _opts: any, row: Record<string, any>) => (
          <input
            key={`${row.id}-${String(!!(row as any)._todo)}`}
            type="checkbox"
            className="form-check-input"
            data-testid="data-table-row-check"
            data-row-id={row.id}
            aria-label={`Seleccionar ${row.name}`}
            defaultChecked={!!(row as any)._todo}
            onChange={(event) => handleRowCheck(row as StaticRow, event.target.checked)}
          />
        ),
      },
      id: { label: "ID", type: "number", width: 64 },
      name: { label: "Nombre", orderable: true },
      category: { label: "Categoría", orderable: true },
      price: {
        label: "Precio",
        type: "number",
        orderable: true,
        format: "currency",
        formatOpts: { currency: "USD" },
      },
      created_at: { label: "Creado", orderable: true, format: "date" },
      actions: {
        label: "Acciones",
        width: 110,
        format: (_raw: any, _opts: any, row: Record<string, any>) => (
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="data-table-row-action"
            data-row-id={row.id}
            onClick={(event) => {
              event.stopPropagation();
              handleRowAction(row as StaticRow);
            }}
          >
            Abrir
          </button>
        ),
      },
      };
      const source =
        columnsConfig && typeof columnsConfig === "object"
          ? columnsConfig
          : DEFAULT_DATA_COLUMN_CONFIG;
      const entries = Array.isArray(source)
        ? source.map(
            (entry, index) =>
              [String((entry as any)?.name ?? index), entry] as const
          )
        : Object.entries(source as Record<string, any>);
      const result: Record<string, any> = {};
      entries.forEach(([key, rawEntry]) => {
        const entry = (
          rawEntry && typeof rawEntry === "object" ? rawEntry : {}
        ) as Record<string, any>;
        const name = String(entry.name ?? key);
        if (!name || entry.visible === false) return;
        const base = baseColumns[name];
        const col: Record<string, any> = base
          ? { ...base }
          : { label: entry.label ?? name };
        if (entry.label !== undefined) col.label = entry.label;
        if (entry.width !== undefined) col.width = entry.width;
        if (entry.type !== undefined) col.type = entry.type;
        if (entry.classes !== undefined) col.classes = entry.classes;
        const sortable = entry.sortable ?? entry.orderable;
        if (typeof sortable === "boolean") col.orderable = sortable;
        if (entry.filterable === false || entry.filter === false) {
          col.filter = false;
        } else if (entry.filter && typeof entry.filter === "object") {
          col.filter = entry.filter;
        }
        if (typeof entry.format === "string") col.format = entry.format;
        if (entry.formatOpts && typeof entry.formatOpts === "object") {
          col.formatOpts = entry.formatOpts;
        }
        result[name] = col;
      });
      return result;
    },
    [columnsConfig, handleRowAction, handleRowCheck]
  );

  const injectTestIds = useCallback((sectionName: string) => {
    const prefix = "data-table-demo-";
    const key = sectionName.startsWith(prefix)
      ? sectionName.slice(prefix.length)
      : sectionName;
    switch (key) {
      case "showColumnsSelector":
        return { _props: { "data-testid": "data-table-col-selector" } };
      case "columnsSelectorSummary":
        return { _props: { "data-testid": "data-table-col-selector-summary" } };
      case "statusEmpty":
        return { _props: { "data-testid": "data-table-status-empty" } };
      default:
        return undefined;
    }
  }, []);

  return (
    <div data-testid="story-data-table" className="p-2">
      <TableIconStyles />
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <h2 className="h4 mb-1">DataTable (alias de AioTable)</h2>
          <p className="text-body-secondary small mb-0">
            `DataTable === AioTable`: {String(DataTable === AioTable)}. Filas
            estáticas con `data` y sin `apiService`.
          </p>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="badge bg-body-tertiary text-body" data-testid="data-table-selected-count">
            Seleccionados: {selected}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="data-table-select-all"
            onClick={() =>
              tableRef.current?.onToggleSelectAll({
                "data-table-demo-todoSelectAll": true,
              })
            }
          >
            Seleccionar todo
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="data-table-select-clear"
            onClick={() =>
              tableRef.current?.onToggleSelectAll({
                "data-table-demo-todoSelectAll": false,
              })
            }
          >
            Limpiar
          </button>
        </div>
      </div>

      <DataTable
        ref={tableRef}
        name="data-table-demo"
        data={Array.isArray(rowsInput) ? rowsInput : STATIC_ROWS}
        columns={columns}
        pageSizes={
          Array.isArray(pageSizes) && pageSizes.length ? pageSizes : [5, 10]
        }
        columnSelector={columnSelector}
        classes={classes}
        mutations={injectTestIds}
        leftHeaderTable={headerSlot}
        leftFooterTable={footerSlot}
        footerCustom={
          <tr data-testid="data-table-footer-custom">
            <td colSpan={8} className="small text-body-secondary">
              Slot footerCustom — DataTable alias.
            </td>
          </tr>
        }
        texts={{
          ...DEFAULT_DATA_TEXTS,
          ...(textsConfig && typeof textsConfig === "object" ? textsConfig : {}),
        }}
      />

      <div className="small text-body-secondary mt-2" data-testid="data-table-last-action">
        Última acción: {lastAction}
      </div>

      <EventLog
        title="Eventos de DataTable"
        testId="data-table-event-log"
        events={[
          "ready.data-table-demo",
          "select.data-table-demo",
          "columns.data-table-demo",
          "rowAction.data-table-row-action",
        ]}
      />
    </div>
  );
}
