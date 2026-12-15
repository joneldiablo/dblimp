import "./browser-shim";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  emitComponentEvent,
  offEvent,
  onEvent,
} from "@dblimp/core";
import { AioTable, type AioTableProps } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import EventLog from "./event-log";
import { TableIconStyles, registerBs6Tables } from "./shared";

registerBs6Tables();

type MockMode = "normal" | "empty" | "error" | "loading";

type ProductRow = {
  id: number;
  name: string;
  category: string;
  status: "activo" | "pausado" | "agotado";
  price: number;
  stock: number;
  created_at: string;
};

const PRODUCT_NAMES = [
  "Teclado mecánico",
  "Mouse inalámbrico",
  "Monitor 27\"",
  "Hub USB-C",
  "Webcam HD",
  "Audífonos studio",
  "Lámpara de escritorio",
  "Silla ergonómica",
  "Base para laptop",
  "Cable HDMI 2.1",
  "Disco NVMe 1TB",
  "Micrófono USB",
  "Tablet gráfica",
  "Soporte monitor",
];
const CATEGORIES = ["Hardware", "Periféricos", "Accesorios", "Almacenamiento"];
const STATUSES: ProductRow["status"][] = ["activo", "pausado", "agotado"];

const MOCK_ROWS: ProductRow[] = Array.from({ length: 28 }, (_, index) => {
  const id = index + 1;
  const date = new Date(Date.UTC(2025, 0, 2 + index * 11));
  return {
    id,
    name: `${PRODUCT_NAMES[index % PRODUCT_NAMES.length]} ${String(id).padStart(2, "0")}`,
    category: CATEGORIES[index % CATEGORIES.length],
    status: STATUSES[index % STATUSES.length],
    price: Math.round((19.9 + ((index * 37) % 480) + (index % 3) * 0.5) * 100) / 100,
    stock: (index * 7 + 3) % 85,
    created_at: date.toISOString().slice(0, 10),
  };
});

const ALL_COLUMN_NAMES = [
  "_todo",
  "id",
  "name",
  "category",
  "status",
  "price",
  "stock",
  "created_at",
  "actions",
];

const DEFAULT_AIO_TEXTS = {
  refresh: "Refrescar",
  show: "Mostrar",
  records: "registros",
  columns: "Columnas",
  loading: "Cargando datos mock…",
  retry: "Reintentar",
  empty: "Sin productos para mostrar",
  error: "No se pudieron cargar los productos",
};

const DEFAULT_AIO_COLUMN_CONFIG = [
  { name: "_todo", label: "", width: 48, classes: "text-center", visible: true },
  { name: "id", label: "ID", type: "number", sortable: true, width: 64, visible: true },
  { name: "name", label: "Producto", sortable: true, filterable: true, visible: true },
  { name: "category", label: "Categoría", sortable: true, filterable: true, visible: true },
  { name: "status", label: "Estado", sortable: true, filterable: true, visible: true },
  {
    name: "price",
    label: "Precio",
    type: "number",
    sortable: true,
    format: "currency",
    visible: true,
  },
  { name: "stock", label: "Stock", type: "number", sortable: true, format: "number", visible: true },
  { name: "created_at", label: "Creado", sortable: true, format: "date", visible: true },
  { name: "actions", label: "Acciones", width: 110, visible: true },
];

export const attributes: StoryAttribute[] = [
  {
    name: "columns",
    label: "Columnas",
    type: "json",
    default: DEFAULT_AIO_COLUMN_CONFIG,
    group: "Columnas",
    description:
      "Configuración simplificada de columnas (name, label, sortable, filterable, visible, width, type, format).",
  },
  {
    name: "mode",
    label: "Modo mock",
    type: "select",
    default: "normal",
    options: [
      { label: "Normal", value: "normal" },
      { label: "Vacío", value: "empty" },
      { label: "Error", value: "error" },
      { label: "Loading", value: "loading" },
    ],
    group: "Datos mock",
    description: "Estado simulado del fetcher local (normal/empty/error/loading).",
  },
  {
    name: "pageSizes",
    label: "Tamaños de página",
    type: "json",
    default: [5, 10, 20],
    group: "Paginación",
  },
  {
    name: "filterDelay",
    label: "Filter delay (ms)",
    type: "number",
    default: 0,
    min: 0,
    max: 5000,
    step: 50,
    group: "Peticiones",
  },
  {
    name: "loadDelay",
    label: "Load delay (ms)",
    type: "number",
    default: 0,
    min: 0,
    max: 5000,
    step: 50,
    group: "Peticiones",
  },
  {
    name: "texts",
    label: "Textos (texts)",
    type: "json",
    default: DEFAULT_AIO_TEXTS,
    group: "Textos",
    description: "Etiquetas de toolbar/estados de la tabla.",
  },
  {
    name: "columnSelector",
    label: "Selector de columnas",
    type: "boolean",
    default: true,
    group: "Toolbar",
  },
  {
    name: "omnisearch",
    label: "Omnisearch",
    type: "boolean",
    default: true,
    group: "Toolbar",
    description: "Activa la búsqueda global vinculada al campo aio-search.",
  },
];

const statusBadge: Record<string, string> = {
  activo: "bg-success-subtle text-success-emphasis",
  pausado: "bg-warning-subtle text-warning-emphasis",
  agotado: "bg-secondary-subtle text-secondary-emphasis",
};

const unwrap = <T,>(payload: any, name: string): T =>
  payload && typeof payload === "object" && name in payload
    ? (payload[name] as T)
    : (payload as T);

const compareValues = (a: any, b: any): number => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a ?? "").localeCompare(String(b ?? ""), "es");
};

const leftHeaderSlot = {
  name: "aio-left-header-slot",
  tag: "span",
  classes: "badge bg-primary-subtle text-primary-emphasis",
  content: "AioTable demo",
  _props: { "data-testid": "aio-left-header-slot" },
};

const rightHeaderSlot = {
  name: "aio-right-header-slot",
  tag: "span",
  classes: "badge bg-body-tertiary text-body border",
  content: "Datos mock locales",
  _props: { "data-testid": "aio-right-header-slot" },
};

const searchFieldSchema = {
  name: "aio-search",
  component: "Field",
  wrapper: false,
  type: "search",
  floating: false,
  label: "",
  placeholder: "Buscar producto…",
  classes: "mb-0",
  _propsControl: {
    "data-testid": "aio-search",
    "aria-label": "Buscar producto",
  },
};

const leftFooterSlot = {
  name: "aio-left-footer-slot",
  tag: "span",
  classes: "small text-body-secondary",
  content: "Footer izquierdo (slot)",
  _props: { "data-testid": "aio-left-footer-slot" },
};

const centerFooterSlot = {
  name: "aio-center-footer-slot",
  tag: "span",
  classes: "badge bg-secondary-subtle text-secondary-emphasis",
  content: "Centro (slot)",
  _props: { "data-testid": "aio-center-footer-slot" },
};

const rightFooterSlot = {
  name: "aio-right-footer-slot",
  tag: "span",
  classes: "small text-body-secondary",
  content: "Footer derecho (slot)",
  _props: { "data-testid": "aio-right-footer-slot" },
};

export default function AioTableStory(props: Record<string, any> = {}) {
  const {
    columns: columnsConfig = DEFAULT_AIO_COLUMN_CONFIG,
    mode: modeProp = "normal",
    pageSizes = [5, 10, 20],
    filterDelay = 0,
    loadDelay = 0,
    texts: textsConfig = DEFAULT_AIO_TEXTS,
    columnSelector = true,
    omnisearch = true,
  } = props;
  const tableRef = useRef<AioTable | null>(null);
  const modeRef = useRef<MockMode>(modeProp);
  const ownerRef = useRef(`aio-info-${Math.random().toString(36).slice(2)}`);

  const [mode, setModeState] = useState<MockMode>(modeProp);
  const [requestCount, setRequestCount] = useState(0);
  const [lastRequest, setLastRequest] = useState("—");
  const [lastAction, setLastAction] = useState("—");
  const [info, setInfo] = useState({
    loading: true,
    error: null as string | null,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalRows: 0,
    selected: 0,
  });

  useEffect(() => {
    const owner = ownerRef.current;
    const channels = [
      "load.aio-demo",
      "loaded.aio-demo",
      "error.aio-demo",
      "select.aio-demo",
      "columns.aio-demo",
    ];
    onEvent(
      "load.aio-demo",
      () => setInfo((prev) => ({ ...prev, loading: true, error: null })),
      owner
    );
    onEvent(
      "loaded.aio-demo",
      (payload: any) => {
        const detail = unwrap<any>(payload, "aio-demo");
        setInfo((prev) => ({
          ...prev,
          loading: false,
          error: null,
          page: detail?.page ?? prev.page,
          limit: detail?.limit ?? prev.limit,
          totalPages: detail?.totalPages ?? prev.totalPages,
          totalRows: detail?.totalRows ?? prev.totalRows,
        }));
      },
      owner
    );
    onEvent(
      "error.aio-demo",
      (payload: any) => {
        const detail = unwrap<any>(payload, "aio-demo");
        setInfo((prev) => ({
          ...prev,
          loading: false,
          error: detail?.message || "Error al cargar",
        }));
      },
      owner
    );
    onEvent(
      "select.aio-demo",
      (payload: any) => {
        const detail = unwrap<any>(payload, "aio-demo");
        setInfo((prev) => ({
          ...prev,
          selected: detail?.selected ?? prev.selected,
        }));
      },
      owner
    );
    onEvent(
      "columns.aio-demo",
      () => {
        document
          .querySelector('[data-testid="aio-col-selector"]')
          ?.removeAttribute("open");
      },
      owner
    );
    return () => channels.forEach((channel) => offEvent(channel, owner));
  }, []);

  const fetcher = useCallback(
    async (_url: string, options?: Record<string, any>) => {
      const body = (options?.body ?? {}) as Record<string, any>;
      setRequestCount((count) => count + 1);
      setLastRequest(
        JSON.stringify({
          page: body.page,
          limit: body.limit,
          search: body.search,
          filters: body.filters,
          order: body.order,
        })
      );

      const requestMode = modeRef.current;
      await new Promise((resolve) =>
        setTimeout(resolve, requestMode === "loading" ? 1200 : 220)
      );

      if (requestMode === "error") {
        throw new Error("Fallo simulado de red (mock local)");
      }

      const pageRequested = Number(body.page) || 1;
      const limit =
        body.limit === false ? MOCK_ROWS.length : Number(body.limit) || 10;

      if (requestMode === "empty") {
        return {
          data: [],
          limit,
          page: 1,
          totalRows: 0,
          totalPages: 1,
        };
      }

      let rows = MOCK_ROWS.map((row) => ({ ...row }));
      const filters = (body.filters ?? {}) as Record<string, any>;
      const search = String(body.search ?? "").trim().toLowerCase();

      if (filters.name) {
        const needle = String(filters.name).toLowerCase();
        rows = rows.filter((row) => row.name.toLowerCase().includes(needle));
      }
      if (filters.category) {
        rows = rows.filter(
          (row) => row.category === String(filters.category)
        );
      }
      if (filters.status) {
        rows = rows.filter((row) => row.status === String(filters.status));
      }
      if (search) {
        rows = rows.filter((row) =>
          [row.id, row.name, row.category, row.status]
            .join(" ")
            .toLowerCase()
            .includes(search)
        );
      }

      const orderEntry = body.order
        ? Object.entries(body.order as Record<string, string>)[0]
        : undefined;
      if (orderEntry) {
        const [column, direction] = orderEntry;
        const factor = direction === "ASC" ? 1 : -1;
        rows = [...rows].sort(
          (a, b) =>
            compareValues(
              (a as Record<string, any>)[column],
              (b as Record<string, any>)[column]
            ) * factor
        );
      }

      const totalRows = rows.length;
      const totalPages = Math.max(1, Math.ceil(totalRows / limit));
      const page = Math.min(Math.max(1, pageRequested), totalPages);
      const start = (page - 1) * limit;
      return {
        data: rows.slice(start, start + limit),
        limit,
        page,
        totalRows,
        totalPages,
      };
    },
    []
  );

  const handleRowAction = useCallback((row: ProductRow) => {
    const detail = { id: row.id, name: row.name, action: "view" };
    setLastAction(`${row.id} · ${row.name}`);
    emitComponentEvent("rowAction", "aio-row-action", detail);
  }, []);

  const handleRowCheck = useCallback((row: ProductRow, checked: boolean) => {
    tableRef.current?.onToggleSelectOne({
      id: row.id,
      data: row,
      [`checkbox-${row.id}.cell`]: checked,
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
            data-testid="aio-row-check"
            data-row-id={row.id}
            aria-label={`Seleccionar ${row.name}`}
            defaultChecked={!!(row as any)._todo}
            onChange={(event) => handleRowCheck(row as ProductRow, event.target.checked)}
          />
        ),
      },
      id: { label: "ID", type: "number", orderable: true, width: 64 },
      name: {
        label: "Producto",
        orderable: true,
        filter: {
          name: "filters.name",
          component: "Field",
          label: "Producto",
          placeholder: "Nombre…",
          floating: false,
        },
      },
      category: {
        label: "Categoría",
        orderable: true,
        filter: {
          name: "filters.category",
          component: "SelectField",
          label: "Categoría",
          floating: false,
          options: [
            { label: "Todas", value: "" },
            ...CATEGORIES.map((category) => ({
              label: category,
              value: category,
            })),
          ],
        },
      },
      status: {
        label: "Estado",
        orderable: true,
        filter: {
          name: "filters.status",
          component: "SelectField",
          label: "Estado",
          floating: false,
          options: [
            { label: "Todos", value: "" },
            { label: "activo", value: "activo" },
            { label: "pausado", value: "pausado" },
            { label: "agotado", value: "agotado" },
          ],
        },
        format: (raw: any) => (
          <span
            className={`badge ${statusBadge[String(raw)] ?? "bg-body-tertiary text-body"}`}
            data-testid="aio-status-badge"
          >
            {String(raw)}
          </span>
        ),
      },
      price: {
        label: "Precio",
        type: "number",
        orderable: true,
        format: "currency",
        formatOpts: { currency: "USD" },
      },
      stock: {
        label: "Stock",
        type: "number",
        orderable: true,
        format: "number",
      },
      created_at: {
        label: "Creado",
        orderable: true,
        format: "date",
      },
      actions: {
        label: "Acciones",
        width: 110,
        format: (_raw: any, _opts: any, row: Record<string, any>) => (
          <button
            type="button"
            className="btn btn-sm btn-outline theme-primary"
            data-testid="aio-row-action"
            data-row-id={row.id}
            onClick={(event) => {
              event.stopPropagation();
              handleRowAction(row as ProductRow);
            }}
          >
            Ver
          </button>
        ),
      },
      };
      const source =
        columnsConfig && typeof columnsConfig === "object"
          ? columnsConfig
          : DEFAULT_AIO_COLUMN_CONFIG;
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
        if (
          entry.label !== undefined &&
          col.filter &&
          typeof col.filter === "object"
        ) {
          col.filter = { ...col.filter, label: entry.label };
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
    const prefix = "aio-demo-";
    const key = sectionName.startsWith(prefix)
      ? sectionName.slice(prefix.length)
      : sectionName;
    switch (key) {
      case "refresh":
        return { _props: { "data-testid": "aio-refresh" } };
      case "retry":
        return { _props: { "data-testid": "aio-retry" } };
      case "sizePagination":
        return { _propsControl: { "data-testid": "aio-page-size" } };
      case "showColumnsSelector":
        return { _props: { "data-testid": "aio-col-selector" } };
      case "columnsSelectorSummary":
        return { _props: { "data-testid": "aio-col-selector-summary" } };
      case "statusLoading":
        return { _props: { "data-testid": "aio-status-loading" } };
      case "statusError":
        return { _props: { "data-testid": "aio-status-error" } };
      case "errorMessage":
        return { _props: { "data-testid": "aio-error-message" } };
      case "statusEmpty":
        return { _props: { "data-testid": "aio-status-empty" } };
      case "emptyText":
        return { _props: { "data-testid": "aio-empty-text" } };
      case "pagination":
        return { _props: { "data-testid": "aio-pagination" } };
      default:
        return undefined;
    }
  }, []);

  const changeMode = (next: MockMode) => {
    modeRef.current = next;
    setModeState(next);
    void tableRef.current?.loadData({}, 0);
  };

  const previousModeProp = useRef<MockMode>(modeProp);
  useEffect(() => {
    if (previousModeProp.current === modeProp) return;
    previousModeProp.current = modeProp;
    changeMode(modeProp);
  }, [modeProp]);

  const goToPage = (page: number) => {
    tableRef.current?.onPageChange({ pagination: page });
  };

  const selectAll = (value: boolean) => {
    tableRef.current?.onToggleSelectAll({
      "aio-demo-todoSelectAll": value,
    });
  };

  return (
    <div data-testid="story-aio-table" className="p-2">
      <TableIconStyles />
      <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3">
        <div>
          <h2 className="h4 mb-1">AioTable (BS6)</h2>
          <p className="text-body-secondary small mb-0">
            Mock local con fetchQueue/fetcher (sin red): toolbar, búsqueda,
            filtros por header, orden, paginación, selector de columnas,
            selección, acciones por fila, estados y slots.
          </p>
        </div>
        <div className="small text-end">
          <div data-testid="aio-request-count">
            Peticiones mock: {requestCount}
          </div>
          <div
            className="badge bg-body-tertiary text-body"
            data-testid="aio-mock-mode"
            data-mode={mode}
          >
            Modo mock: {mode}
          </div>
        </div>
      </div>

      <div
        className="card mb-3"
        data-testid="aio-demo-controls"
      >
        <div className="card-body py-2 d-flex flex-row flex-wrap align-items-center gap-2">
          <strong className="small me-1">Controles:</strong>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="aio-page-prev"
            disabled={info.loading || info.page <= 1}
            onClick={() => goToPage(Math.max(1, info.page - 1))}
          >
            ← Página
          </button>
          <span className="small" data-testid="aio-page-info">
            Página {info.page} / {info.totalPages} · {info.totalRows} filas ·
            límite {info.limit}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="aio-page-next"
            disabled={info.loading || info.page >= info.totalPages}
            onClick={() => goToPage(info.page + 1)}
          >
            Página →
          </button>
          <span className="vr d-none d-md-block" />
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="aio-select-all"
            onClick={() => selectAll(true)}
          >
            Seleccionar todo
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="aio-select-clear"
            onClick={() => selectAll(false)}
          >
            Limpiar selección
          </button>
          <span className="badge bg-body-tertiary text-body" data-testid="aio-selected-count">
            Seleccionados: {info.selected}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-secondary"
            data-testid="aio-columns-reset"
            onClick={() =>
              tableRef.current?.onChangeColumns(ALL_COLUMN_NAMES)
            }
          >
            Restaurar columnas
          </button>
          <span className="vr d-none d-md-block" />
          <button
            type="button"
            className="btn btn-sm btn-outline theme-primary"
            data-testid="aio-mode-normal"
            onClick={() => changeMode("normal")}
          >
            Normal
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-warning"
            data-testid="aio-mode-empty"
            onClick={() => changeMode("empty")}
          >
            Vacío
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-danger"
            data-testid="aio-mode-error"
            onClick={() => changeMode("error")}
          >
            Error
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline theme-info"
            data-testid="aio-mode-loading"
            onClick={() => changeMode("loading")}
          >
            Loading
          </button>
        </div>
        <div className="card-footer small text-body-secondary d-flex flex-wrap gap-3">
          <span data-testid="aio-last-action">Última acción: {lastAction}</span>
          <span data-testid="aio-last-request" className="text-break">
            Última petición: {lastRequest}
          </span>
        </div>
      </div>

      <AioTable
        ref={tableRef}
        name="aio-demo"
        apiService="/api/mock-products"
        fetcher={fetcher}
        columns={columns}
        pageSizes={
          Array.isArray(pageSizes) && pageSizes.length ? pageSizes : [5, 10, 20]
        }
        omnisearch={omnisearch ? "aio-search" : undefined}
        columnSelector={columnSelector}
        filterDelay={typeof filterDelay === "number" ? filterDelay : 0}
        loadDelay={typeof loadDelay === "number" ? loadDelay : 0}
        mutations={injectTestIds}
        leftHeaderTable={leftHeaderSlot}
        centerHeaderTable={searchFieldSchema}
        rightHeaderTable={rightHeaderSlot}
        leftFooterTable={leftFooterSlot}
        centerFooterTable={centerFooterSlot}
        rightFooterTable={rightFooterSlot}
        headerCustom={
          <tr data-testid="aio-header-custom">
            <th colSpan={12} className="bg-body-tertiary small text-uppercase">
              Slot headerCustom (React node) — inventario mock
            </th>
          </tr>
        }
        footerCustom={
          <tr data-testid="aio-footer-custom">
            <td colSpan={12} className="small text-body-secondary">
              Slot footerCustom (React node) — todos los datos son locales.
            </td>
          </tr>
        }
        mapCells={(_name, colName) =>
          colName === "price" ? { classes: "text-end fw-semibold" } : undefined
        }
        texts={{
          ...DEFAULT_AIO_TEXTS,
          ...(textsConfig && typeof textsConfig === "object" ? textsConfig : {}),
        }}
      />

      <EventLog
        title="Eventos de AioTable"
        testId="aio-event-log"
        max={60}
        events={[
          "ready.aio-demo",
          "load.aio-demo",
          "loaded.aio-demo",
          "error.aio-demo",
          "change.aio-demo",
          "refresh.aio-demo",
          "filter.aio-demo",
          "order.aio-demo",
          "page.aio-demo",
          "limit.aio-demo",
          "select.aio-demo",
          "columns.aio-demo",
          "change.aio-search",
          "rowAction.aio-row-action",
        ]}
      />
    </div>
  );
}
