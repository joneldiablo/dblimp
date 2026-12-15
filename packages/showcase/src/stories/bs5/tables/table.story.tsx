import { useEffect, useMemo, useState, type ComponentType } from "react";

import { eventHandler } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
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

const BASE_COLUMNS = {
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

const BASE_HEADER_CUSTOM = {
  text: "Gestión de usuarios",
  className: "table-light",
  colSpan: 5,
};

const BASE_FOOTER_CUSTOM = {
  template: "Seleccionados: {selected} de {total}",
  colSpan: 5,
};

export const attributes: StoryAttribute[] = [
  {
    name: "columns",
    label: "Columnas",
    type: "json",
    default: BASE_COLUMNS,
    group: "Datos",
    description:
      "Objeto de columnas { clave: { label, width, format, formatOpts, orderable, filter } }.",
  },
  {
    name: "data",
    label: "Filas",
    type: "json",
    default: BASE_ROWS,
    group: "Datos",
    description: "Array de filas.",
  },
  {
    name: "tableClasses",
    label: "Clases tabla",
    type: "string",
    default: "align-middle mb-0",
    group: "Estilos",
  },
  {
    name: "striped",
    label: "Striped",
    type: "boolean",
    default: true,
    group: "Apariencia",
  },
  {
    name: "hover",
    label: "Hover",
    type: "boolean",
    default: true,
    group: "Apariencia",
  },
  {
    name: "orderable",
    label: "Ordenable",
    type: "boolean",
    default: true,
    group: "Comportamiento",
  },
  {
    name: "headerCustom",
    label: "Header custom",
    type: "json",
    default: BASE_HEADER_CUSTOM,
    group: "Slots",
    description: "Config { text, className, colSpan } para la fila de encabezado.",
  },
  {
    name: "footerCustom",
    label: "Footer custom",
    type: "json",
    default: BASE_FOOTER_CUSTOM,
    group: "Slots",
    description:
      "Config { template, colSpan }; template admite {selected} y {total}.",
  },
];

export default function TableStory(props: Record<string, any> = {}) {
  const {
    columns: columnsProp = BASE_COLUMNS,
    data: dataProp = BASE_ROWS,
    tableClasses = "align-middle mb-0",
    striped = true,
    hover = true,
    orderable = true,
    headerCustom = BASE_HEADER_CUSTOM,
    footerCustom = BASE_FOOTER_CUSTOM,
  } = props;
  const [TableComp, setTableComp] = useState<ComponentType<any> | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<{ key: string; dir: string } | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const columns =
    columnsProp &&
    typeof columnsProp === "object" &&
    !Array.isArray(columnsProp)
      ? columnsProp
      : BASE_COLUMNS;
  const dataRows = Array.isArray(dataProp) ? dataProp : BASE_ROWS;
  const columnsKey = JSON.stringify(columns);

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
  }, [TableComp, columnsKey]);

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

  // Table mutates column definitions while rendering (name/label), so pass a
  // fresh serializable clone on every render to keep the editable JSON intact.
  const tableColumns = JSON.parse(JSON.stringify(columns));

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? dataRows.filter((row: any) => {
          const hasNamedFields =
            row && typeof row === "object" && ("name" in row || "role" in row);
          const values = hasNamedFields
            ? [row.name, row.role]
            : Object.values(row ?? {});
          return values.some((value) =>
            String(value ?? "").toLowerCase().includes(needle)
          );
        })
      : dataRows;
    if (!order) return filtered;
    return [...filtered].sort((a: any, b: any) => {
      const left = a[order.key];
      const right = b[order.key];
      const leftValue = typeof left === "boolean" ? Number(left) : left;
      const rightValue = typeof right === "boolean" ? Number(right) : right;
      if (typeof leftValue === "number" && typeof rightValue === "number") {
        return order.dir === "ASC" ? leftValue - rightValue : rightValue - leftValue;
      }
      const cmp = String(leftValue ?? "").localeCompare(String(rightValue ?? ""));
      return order.dir === "ASC" ? cmp : -cmp;
    });
  }, [dataRows, order, query]);

  const headerConfig =
    headerCustom && typeof headerCustom === "object"
      ? headerCustom
      : typeof headerCustom === "string"
        ? { text: headerCustom }
        : BASE_HEADER_CUSTOM;
  const footerConfig =
    footerCustom && typeof footerCustom === "object"
      ? footerCustom
      : typeof footerCustom === "string"
        ? { template: footerCustom }
        : BASE_FOOTER_CUSTOM;

  const footerText = String(
    footerConfig.template ?? BASE_FOOTER_CUSTOM.template
  )
    .replace(/\{selected\}/g, String(selectedIds.length))
    .replace(/\{total\}/g, String(dataRows.length));

  const headerSpan = Number(headerConfig.colSpan ?? 5);
  const footerSpan = Number(footerConfig.colSpan ?? 5);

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
            key={columnsKey}
            name={TABLE_NAME}
            columns={tableColumns}
            data={rows}
            orderable={orderable}
            striped={striped}
            hover={hover}
            tableClasses={tableClasses}
            headerCustom={
              <tr className={headerConfig.className ?? "table-light"}>
                <th colSpan={headerSpan} data-testid="table-header-slot">
                  {String(headerConfig.text ?? "")}
                </th>
              </tr>
            }
            footerCustom={
              <tr>
                <td colSpan={footerSpan} data-testid="table-footer-slot">
                  {footerText}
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
