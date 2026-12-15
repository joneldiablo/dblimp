import { useEffect, useMemo, useState, type ComponentType } from "react";

import { eventHandler } from "@dblimp/core";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const TABLE_NAME = "bs5TableDemo";

interface UserRow {
  id: number;
  name: string;
  role: string;
  active: boolean;
  selected: boolean;
}

const BASE_ROWS: UserRow[] = [
  { id: 1, name: "Ada Lovelace", role: "Ingeniería", active: true, selected: false },
  { id: 2, name: "Grace Hopper", role: "Arquitectura", active: true, selected: false },
  { id: 3, name: "Linus Torvalds", role: "Sistemas", active: false, selected: false },
  { id: 4, name: "Margaret Hamilton", role: "Aeroespacial", active: true, selected: false },
];

export default function TableStory() {
  const [TableComp, setTableComp] = useState<ComponentType<any> | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<{ key: string; dir: string } | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    let cancelled = false;
    import("@dblimp/bs5/tables/table")
      .then((mod) => {
        if (cancelled) return;
        setTableComp(() => mod.default as ComponentType<any>);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // HeaderCell registers filter floating containers during its first render;
  // one parent re-render afterward exposes them on the table.
  useEffect(() => {
    if (!TableComp) return;
    const timer = setTimeout(() => setTick((value) => value + 1), 200);
    return () => clearTimeout(timer);
  }, [TableComp]);

  useEffect(() => {
    const owner = "story-table";
    const handler = (data: Record<string, any> | null | undefined) => {
      if (!data) return;
      if ("bs5TableFilterName" in data) {
        setQuery(String(data.bs5TableFilterName ?? ""));
      }
      if ("bs5TableSelect" in data && typeof data.id !== "undefined") {
        const id = Number(data.id);
        setSelectedIds((prev) => {
          const next = new Set(prev);
          if (data.bs5TableSelect) next.add(id);
          else next.delete(id);
          return Array.from(next);
        });
      }
    };
    eventHandler.subscribe(TABLE_NAME, handler, owner);
    return () => eventHandler.unsubscribe(TABLE_NAME, owner);
  }, []);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? BASE_ROWS.filter((row) =>
          [row.name, row.role].some((value) =>
            value.toLowerCase().includes(needle)
          )
        )
      : BASE_ROWS;
    if (!order) return filtered;
    return [...filtered].sort((a, b) => {
      const left = a[order.key as keyof UserRow];
      const right = b[order.key as keyof UserRow];
      const leftValue = typeof left === "boolean" ? Number(left) : left;
      const rightValue = typeof right === "boolean" ? Number(right) : right;
      if (typeof leftValue === "number" && typeof rightValue === "number") {
        return order.dir === "ASC" ? leftValue - rightValue : rightValue - leftValue;
      }
      const cmp = String(leftValue).localeCompare(String(rightValue));
      return order.dir === "ASC" ? cmp : -cmp;
    });
  }, [order, query]);

  const columns = {
    selected: {
      label: "",
      width: "48px",
      format: "component",
      formatOpts: {
        component: "CheckboxField",
        name: "bs5TableSelect",
        type: "checkbox",
      },
    },
    id: {
      label: "ID",
      width: "70px",
      orderable: true,
    },
    name: {
      label: "Nombre",
      orderable: true,
      filter: {
        name: "bs5TableFilterName",
        component: "Field",
        type: "text",
        label: "Filtrar nombre",
        placeholder: "Nombre...",
        _propsControl: { "data-testid": "table-filter-input" },
      },
    },
    role: {
      label: "Rol",
      orderable: true,
    },
    active: {
      label: "Activo",
      format: "boolean",
      true: "Sí",
      false: "No",
    },
  };

  return (
    <div data-testid="story-table" className="p-3" data-tick={tick}>
      <div className="d-flex flex-wrap align-items-center gap-3 mb-2 small text-muted">
        <span>
          Filtro activo:{" "}
          <code data-testid="table-query">{query || "(ninguno)"}</code>
        </span>
        <span>
          Orden:{" "}
          <code data-testid="table-order">
            {order ? `${order.key} ${order.dir}` : "(ninguno)"}
          </code>
        </span>
        <span>
          Seleccionados:{" "}
          <code data-testid="table-selected">{selectedIds.join(",") || "-"}</code>
        </span>
      </div>
      <div className="table-responsive border rounded">
        {loadError ? (
          <div
            className="alert alert-warning m-2 mb-0"
            data-testid="table-unavailable"
          >
            Table no pudo cargarse en este navegador: {loadError}
          </div>
        ) : TableComp ? (
          <TableComp
            name={TABLE_NAME}
            columns={columns}
            data={rows}
            orderable
            striped
            hover
            tableClasses="align-middle mb-0"
            headerCustom={
              <tr className="table-light">
                <th colSpan={5} data-testid="table-header-slot">
                  Gestión de usuarios
                </th>
              </tr>
            }
            footerCustom={
              <tr>
                <td colSpan={5} data-testid="table-footer-slot">
                  Seleccionados: {selectedIds.length} de {BASE_ROWS.length}
                </td>
              </tr>
            }
            onChange={({ orderBy }: { orderBy: any }) => {
              if (!orderBy) {
                setOrder(null);
                return;
              }
              const key = Object.keys(orderBy)[0];
              setOrder({ key, dir: String(orderBy[key]) });
            }}
            _props={{ "data-testid": "table-component" }}
          />
        ) : (
          <p className="small text-muted p-2 mb-0" data-testid="table-loading">
            Cargando Table…
          </p>
        )}
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ordena con los iconos del encabezado, abre el filtro con el icono de
        búsqueda y marca filas con el checkbox.
      </p>
    </div>
  );
}
