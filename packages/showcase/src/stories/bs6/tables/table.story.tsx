import "./browser-shim";
import { useMemo, useState } from "react";

import { emitComponentEvent } from "@dblimp/core";
import { Table, type TableProps } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import EventLog from "./event-log";
import { TableIconStyles, registerBs6Tables } from "./shared";

registerBs6Tables();

type Row = {
  id: number;
  selected: boolean;
  name: string;
  department: string;
  status: string;
  salary: number;
  joined: string;
  active: boolean;
};

const BASE_ROWS: Row[] = [
  {
    id: 1,
    selected: false,
    name: "Ana Torres",
    department: "Ingeniería",
    status: "Activo",
    salary: 4200,
    joined: "2024-01-15",
    active: true,
  },
  {
    id: 2,
    selected: false,
    name: "Luis Medina",
    department: "Diseño",
    status: "Activo",
    salary: 3600,
    joined: "2023-11-02",
    active: true,
  },
  {
    id: 3,
    selected: false,
    name: "Sofía Ramírez",
    department: "Producto",
    status: "Vacaciones",
    salary: 3900,
    joined: "2024-03-20",
    active: true,
  },
  {
    id: 4,
    selected: false,
    name: "Carlos Ruiz",
    department: "Ingeniería",
    status: "Inactivo",
    salary: 3100,
    joined: "2022-07-08",
    active: false,
  },
  {
    id: 5,
    selected: false,
    name: "María López",
    department: "Diseño",
    status: "Activo",
    salary: 3750,
    joined: "2025-02-10",
    active: true,
  },
  {
    id: 6,
    selected: false,
    name: "Diego Herrera",
    department: "Producto",
    status: "Activo",
    salary: 4100,
    joined: "2024-09-01",
    active: true,
  },
];

const DEFAULT_COLUMN_CONFIG = [
  { name: "selected", label: "Sel.", width: 52, classes: "text-center", visible: true },
  { name: "id", label: "ID", type: "number", sortable: true, width: 64, visible: true },
  { name: "name", label: "Nombre", sortable: true, filterable: true, visible: true },
  { name: "department", label: "Departamento", sortable: true, filterable: true, visible: true },
  { name: "status", label: "Estado", sortable: true, visible: true },
  {
    name: "salary",
    label: "Salario",
    type: "number",
    sortable: true,
    format: "currency",
    visible: true,
  },
  { name: "joined", label: "Ingreso", sortable: true, format: "date", visible: true },
  { name: "active", label: "Activo", sortable: true, format: "boolean", visible: true },
];

export const attributes: StoryAttribute[] = [
  {
    name: "columns",
    label: "Columnas",
    type: "json",
    default: DEFAULT_COLUMN_CONFIG,
    group: "Columnas",
    description:
      "Lista de columnas (name, label, sortable, filterable, visible, width, type, format). Los renderers/formatters base se conservan por nombre.",
  },
  {
    name: "rows",
    label: "Filas (data)",
    type: "json",
    default: BASE_ROWS,
    group: "Datos",
    description: "Filas de la tabla; se filtran y ordenan localmente en la story.",
  },
  {
    name: "orderable",
    label: "Ordenable",
    type: "boolean",
    default: true,
    group: "Tabla",
  },
  {
    name: "striped",
    label: "Striped",
    type: "boolean",
    default: true,
    group: "Estilos",
  },
  {
    name: "hover",
    label: "Hover",
    type: "boolean",
    default: true,
    group: "Estilos",
  },
  {
    name: "headerSlotText",
    label: "Texto headerCustom",
    type: "string",
    default: "Slot headerCustom — plantilla de empleados",
    group: "Slots",
  },
  {
    name: "footerSlotText",
    label: "Texto footerCustom",
    type: "string",
    default:
      "Slot footerCustom — datos estáticos, filtrados y ordenados en la story.",
    group: "Slots",
  },
  {
    name: "emptyText",
    label: "Texto vacío",
    type: "string",
    default: "Sin resultados para los filtros activos.",
    group: "Slots",
  },
];

const statusClasses: Record<string, string> = {
  Activo: "bg-success-subtle text-success-emphasis",
  Vacaciones: "bg-warning-subtle text-warning-emphasis",
  Inactivo: "bg-secondary-subtle text-secondary-emphasis",
};

const BASE_COLUMNS: NonNullable<TableProps["columns"]> = {
  selected: {
    label: "Sel.",
    width: 52,
    classes: "text-center",
    format: "component",
    formatOpts: {
      component: "CheckboxField",
      name: ["selected", "$data/id"],
      type: "boolean",
      label: false,
      floating: false,
      inline: true,
      _propsControl: {
        "data-testid": "table-row-check",
        "data-row-id": "$data/id",
        "aria-label": "Seleccionar fila",
      },
    },
  },
  id: { label: "ID", type: "number", orderable: true, width: 64 },
  name: {
    label: "Nombre",
    orderable: true,
    filter: {
      name: "filters.name",
      component: "Field",
      label: "Nombre",
      placeholder: "Filtrar nombre…",
      floating: false,
    },
  },
  department: {
    label: "Departamento",
    orderable: true,
    filter: {
      name: "filters.department",
      component: "SelectField",
      label: "Departamento",
      floating: false,
      options: [
        { label: "Todos", value: "" },
        { label: "Ingeniería", value: "Ingeniería" },
        { label: "Diseño", value: "Diseño" },
        { label: "Producto", value: "Producto" },
      ],
    },
  },
  status: {
    label: "Estado",
    orderable: true,
    format: (raw: unknown) => {
      const value = String(raw ?? "");
      return (
        <span
          className={`badge ${statusClasses[value] ?? "bg-body-tertiary text-body"}`}
          data-testid="table-status-badge"
          data-status={value}
        >
          {value}
        </span>
      );
    },
  },
  salary: {
    label: "Salario",
    type: "number",
    orderable: true,
    format: "currency",
    formatOpts: { currency: "USD" },
  },
  joined: {
    label: "Ingreso",
    orderable: true,
    format: "date",
    formatOpts: { empty: "—" },
  },
  active: {
    label: "Activo",
    orderable: true,
    format: "boolean",
    formatOpts: { true: "Sí", false: "No" },
  },
};

export function buildColumns(
  config: unknown
): NonNullable<TableProps["columns"]> {
  const source =
    config && typeof config === "object"
      ? config
      : DEFAULT_COLUMN_CONFIG;
  const entries = Array.isArray(source)
    ? source.map((entry, index) => [String((entry as any)?.name ?? index), entry] as const)
    : Object.entries(source as Record<string, any>);
  const result: Record<string, any> = {};
  entries.forEach(([key, rawEntry]) => {
    const entry = (rawEntry && typeof rawEntry === "object" ? rawEntry : {}) as Record<string, any>;
    const name = String(entry.name ?? key);
    if (!name || entry.visible === false) return;
    const base = (BASE_COLUMNS as Record<string, any>)[name];
    const col: Record<string, any> = base
      ? { ...base }
      : { label: entry.label ?? name };
    if (entry.label !== undefined) col.label = entry.label;
    if (entry.width !== undefined) col.width = entry.width;
    if (entry.type !== undefined) col.type = entry.type;
    if (entry.classes !== undefined) col.classes = entry.classes;
    const sortable = entry.sortable ?? entry.orderable;
    if (typeof sortable === "boolean") col.orderable = sortable;
    const filterable = entry.filterable;
    if (filterable === false || entry.filter === false) {
      col.filter = false;
    } else if (filterable === true && !col.filter) {
      col.filter = {
        name: `filters.${name}`,
        component: "Field",
        label: col.label ?? name,
        placeholder: `Filtrar ${String(col.label ?? name).toLowerCase()}…`,
        floating: false,
      };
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
}

export default function TableStory(props: Record<string, any> = {}) {
  const {
    columns: columnsConfig = DEFAULT_COLUMN_CONFIG,
    rows: rowsInput = BASE_ROWS,
    orderable = true,
    striped = true,
    hover = true,
    emptyText = "Sin resultados para los filtros activos.",
    headerSlotText = "Slot headerCustom — plantilla de empleados",
    footerSlotText = "Slot footerCustom — datos estáticos, filtrados y ordenados en la story.",
  } = props;
  const columns = useMemo(() => buildColumns(columnsConfig), [columnsConfig]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sortOrder, setSortOrder] = useState<Record<string, "ASC" | "DESC"> | null>(
    null
  );
  const [refreshCount, setRefreshCount] = useState(0);

  const rows = useMemo(() => {
    const sourceRows = Array.isArray(rowsInput) ? rowsInput : BASE_ROWS;
    let result = sourceRows.map((row: Record<string, any>) => ({ ...row }));
    const nameFilter = filters.name?.trim().toLowerCase();
    if (nameFilter) {
      result = result.filter((row) =>
        row.name.toLowerCase().includes(nameFilter)
      );
    }
    if (filters.department) {
      result = result.filter(
        (row) => row.department === filters.department
      );
    }
    if (sortOrder) {
      const entry = Object.entries(sortOrder).pop();
      if (entry) {
        const [column, direction] = entry;
        const factor = direction === "ASC" ? 1 : -1;
        result = [...result].sort((a, b) => {
          const av = (a as Record<string, any>)[column];
          const bv = (b as Record<string, any>)[column];
          if (typeof av === "number" && typeof bv === "number") {
            return (av - bv) * factor;
          }
          return String(av ?? "").localeCompare(String(bv ?? "")) * factor;
        });
      }
    }
    return result;
  }, [filters, sortOrder, refreshCount, rowsInput]);

  const refresh = () => {
    setSelectedIds([]);
    setFilters({});
    setSortOrder(null);
    setRefreshCount((count) => count + 1);
    emitComponentEvent("refresh", "table-demo", {
      count: refreshCount + 1,
      at: new Date().toISOString(),
    });
  };

  const clearCellSelection = (detail: { name: string; value: any }) => {
    const match = /^selected-(\d+)\.cell$/.exec(detail.name || "");
    if (!match) return;
    const id = Number(match[1]);
    setSelectedIds((prev) =>
      detail.value
        ? Array.from(new Set([...prev, id]))
        : prev.filter((item) => item !== id)
    );
  };

  return (
    <div data-testid="story-table" className="p-2">
      <TableIconStyles />
      <div className="d-flex flex-wrap items-center justify-content-between gap-2 mb-3">
        <div>
          <h2 className="h4 mb-1">Table (BS6)</h2>
          <p className="text-body-secondary small mb-0">
            Columnas con formatos text/date/currency/boolean/component/función,
            orden local, filtros por header, selección y slots.
          </p>
        </div>
        <div className="d-flex flex-wrap items-center gap-2">
          <span className="badge bg-body-tertiary text-body" data-testid="table-selected-count">
            Seleccionados: {selectedIds.length}
          </span>
          <span className="badge bg-body-tertiary text-body" data-testid="table-refresh-count">
            Refrescos: {refreshCount}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="table-clear-filters"
            onClick={() => {
              setFilters({});
              setSortOrder(null);
            }}
          >
            Limpiar filtros
          </button>
          <button
            type="button"
            className="btn btn-sm btn-solid theme-primary"
            data-testid="table-refresh"
            onClick={refresh}
          >
            Refrescar
          </button>
        </div>
      </div>

      <Table
        key={`table-demo-${refreshCount}`}
        name="table-demo"
        columns={columns}
        data={rows}
        orderable={orderable}
        striped={striped}
        hover={hover}
        onChange={({ orderBy }) =>
          setSortOrder(
            (orderBy as Record<string, "ASC" | "DESC"> | null) ?? null
          )
        }
        onFilterChange={(detail) => {
          setFilters((prev) => {
            const next = { ...prev };
            Object.entries(detail).forEach(([key, value]) => {
              const simpleKey = key.includes(".")
                ? key.split(".").pop() || key
                : key;
              if (value === "" || value === null || value === undefined) {
                delete next[simpleKey];
              } else {
                next[simpleKey] = String(value);
              }
            });
            return next;
          });
        }}
        onFilterClear={(columnName, filterName) => {
          setFilters((prev) => {
            const next = { ...prev };
            const simpleKey = filterName.includes(".")
              ? filterName.split(".").pop() || columnName
              : columnName;
            delete next[simpleKey];
            delete next[columnName];
            return next;
          });
        }}
        onCellEvent={clearCellSelection}
        mapCells={(_name, colName) =>
          colName === "salary" ? { classes: "text-end fw-semibold" } : undefined
        }
        headerCustom={
          <tr data-testid="table-header-slot">
            <th colSpan={8} className="bg-body-tertiary small text-uppercase">
              {headerSlotText}
            </th>
          </tr>
        }
        footerCustom={
          <tr data-testid="table-footer-slot">
            <td colSpan={8} className="small text-body-secondary">
              {footerSlotText}
            </td>
          </tr>
        }
        emptyContent={
          <span data-testid="table-empty">
            {emptyText}
          </span>
        }
      />

      <EventLog
        title="Eventos de Table"
        testId="table-event-log"
        events={[
          "order.table-demo",
          "change.table-demo",
          "filter.table-demo",
          "filterClear.table-demo",
          "cell.table-demo",
          "refresh.table-demo",
        ]}
      />
    </div>
  );
}
