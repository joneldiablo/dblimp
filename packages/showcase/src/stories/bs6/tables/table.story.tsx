import "./browser-shim";
import { useMemo, useState } from "react";

import { emitComponentEvent } from "@dblimp/core";
import { Table, type TableProps } from "@dblimp/bs6";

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

const statusClasses: Record<string, string> = {
  Activo: "text-bg-success",
  Vacaciones: "text-bg-warning",
  Inactivo: "text-bg-secondary",
};

const columns: NonNullable<TableProps["columns"]> = {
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
          className={`badge ${statusClasses[value] ?? "text-bg-light"}`}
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

export default function TableStory() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sortOrder, setSortOrder] = useState<Record<string, "ASC" | "DESC"> | null>(
    null
  );
  const [refreshCount, setRefreshCount] = useState(0);

  const rows = useMemo(() => {
    let result = BASE_ROWS.map((row) => ({ ...row }));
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
  }, [filters, sortOrder, refreshCount]);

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
          <p className="text-muted small mb-0">
            Columnas con formatos text/date/currency/boolean/component/función,
            orden local, filtros por header, selección y slots.
          </p>
        </div>
        <div className="d-flex flex-wrap items-center gap-2">
          <span className="badge text-bg-light" data-testid="table-selected-count">
            Seleccionados: {selectedIds.length}
          </span>
          <span className="badge text-bg-light" data-testid="table-refresh-count">
            Refrescos: {refreshCount}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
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
            className="btn btn-sm btn-primary"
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
        orderable
        striped
        hover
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
              Slot headerCustom — plantilla de empleados
            </th>
          </tr>
        }
        footerCustom={
          <tr data-testid="table-footer-slot">
            <td colSpan={8} className="small text-muted">
              Slot footerCustom — datos estáticos, filtrados y ordenados en el
              story.
            </td>
          </tr>
        }
        emptyContent={
          <span data-testid="table-empty">
            Sin resultados para los filtros activos.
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
