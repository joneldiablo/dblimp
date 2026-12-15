import "./browser-shim";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { emitComponentEvent, offEvent, onEvent } from "@dblimp/core";
import { DataTable, AioTable, type AioTableProps } from "@dblimp/bs6";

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

const unwrap = <T,>(payload: any, name: string): T =>
  payload && typeof payload === "object" && name in payload
    ? (payload[name] as T)
    : (payload as T);

const headerSlot = {
  name: "data-table-header-slot",
  tag: "span",
  classes: "badge text-bg-info",
  content: "DataTable = alias de AioTable",
  _props: { "data-testid": "data-table-header-slot" },
};

const footerSlot = {
  name: "data-table-footer-slot",
  tag: "span",
  classes: "small text-muted",
  content: "data estático, sin apiService ni red",
  _props: { "data-testid": "data-table-footer-slot" },
};

export default function DataTableStory() {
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
    () => ({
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
            className="btn btn-sm btn-outline-secondary"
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
    }),
    [handleRowAction, handleRowCheck]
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
          <p className="text-muted small mb-0">
            `DataTable === AioTable`: {String(DataTable === AioTable)}. Filas
            estáticas con `data` y sin `apiService`.
          </p>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="badge text-bg-light" data-testid="data-table-selected-count">
            Seleccionados: {selected}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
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
            className="btn btn-sm btn-outline-secondary"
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
        data={STATIC_ROWS}
        columns={columns}
        pageSizes={[5, 10]}
        mutations={injectTestIds}
        leftHeaderTable={headerSlot}
        leftFooterTable={footerSlot}
        footerCustom={
          <tr data-testid="data-table-footer-custom">
            <td colSpan={8} className="small text-muted">
              Slot footerCustom — DataTable alias.
            </td>
          </tr>
        }
        texts={{
          refresh: "Refrescar",
          show: "Mostrar",
          records: "registros",
          columns: "Columnas",
          loading: "Cargando…",
          retry: "Reintentar",
          empty: "Sin registros",
          error: "Error al cargar",
        }}
      />

      <div className="small text-muted mt-2" data-testid="data-table-last-action">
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
