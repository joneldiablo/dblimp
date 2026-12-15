import React from "react";

import {
  DetailsContainer,
  JsonRenderComponent,
  ListContainer,
  containerStyle,
  emitEvent,
  tokenStyle,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import Action from "../actions/action";
import DropdownButtonContainer from "../containers/dropdown-button-container";
import GridContainer from "../containers/grid-container";
import ScrollContainer from "../containers/scroll-container";
import CheckboxField from "../fields/checkbox-field";
import PaginationField from "../fields/pagination-field";
import SelectField from "../fields/select-field";
import aioTableTemplate from "./aio-table.template";
import {
  AIO_TABLE_EVENTS,
  AIO_TABLE_STYLE_CONTRACT,
  DEFAULT_AIO_TABLE_TEXTS,
} from "./aio-table-contracts";
import {
  extractEventDetail,
  hasSlotContent,
  joinClasses,
  parseCheckboxCellName,
  payloadKey,
} from "./event-utils";
import fetchQueueDefault, { FetchQueue, type Fetcher } from "./fetch-queue";
import Table, { type TableProps } from "./table";
import {
  buildColumnOptions,
  buildRequestBody,
  cleanFilters,
  columnNamesOf,
  createTableParams,
  filterParamKey,
  getFilterValue,
  isRepeatedResponse,
  mergeSectionData,
  mergeTableParams,
  normalizeColumns,
  normalizeTableResponse,
  resolveVertical,
  type ColumnOption,
} from "./table-engine";
import type {
  AioTableCellEvent,
  AioTableSelectDetail,
  AioTableTexts,
  ClassValue,
  TableColumn,
  TableColumnsInput,
  TableParams,
} from "./types";



export interface AioTableProps extends JsonRenderComponentProps {
  apiService?: string | false;
  fetcher?: Fetcher;
  fetchQueue?: FetchQueue;
  columns?: TableColumnsInput;
  data?: Record<string, any>[];
  params?: Partial<TableParams>;
  vertical?: boolean | string[];
  breakpoint?: string;
  colClasses?: ClassValue;
  headerCustom?: React.ReactNode;
  columnsCustom?: React.ReactNode;
  footerCustom?: React.ReactNode;
  leftHeaderTable?: any;
  centerHeaderTable?: any;
  rightHeaderTable?: any;
  leftFooterTable?: any;
  centerFooterTable?: any;
  rightFooterTable?: any;
  columnSelector?: boolean;
  pageSizes?: number[];
  omnisearch?: string;
  mapRows?: TableProps["mapRows"];
  mapCells?: TableProps["mapCells"];
  mutations?: (name: string, section: any) => any;
  onChange?: TableProps["onChange"];
  headerClasses?: string;
  tableClasses?: string;
  orderActiveClasses?: string;
  transformBody?: (body: TableParams) => TableParams | void | null | undefined;
  texts?: Partial<AioTableTexts>;
  filterDelay?: number;
  loadDelay?: number;
}

export interface AioTableState extends JsonRenderComponentState {
  data: any[];
  totalRows: number;
  totalPages: number;
  total: number;
  isLoading: boolean;
  error: false | any;
  errorContent: any;
  errorVariant: string;
  params: TableParams;
  selected: number;
  selectedRows: Set<string | number>;
  columnNames: string[];
  columns: TableColumn[];
  allOptions: ColumnOption[];
  tableW: number;
  footerH: number;
}

const sectionKey = (sectionName: string, componentName: string): string => {
  const prefix = `${componentName}-`;
  return sectionName.startsWith(prefix)
    ? sectionName.slice(prefix.length)
    : sectionName;
};

const serialize = (value: any): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

/**
 * Schema-first port of Kreditor's `AioTable`.
 *
 * Features: toolbar (refresh, page-size selector, header/footer slots),
 * server-side pagination/sorting/filtering/search, row selection, column
 * selector, loading/error/empty states, fetch queue with debounce, per-column
 * formatters/renderers and normalized events through `eventHandler`.
 */
export default class AioTable extends JsonRenderComponent<
  AioTableProps,
  AioTableState
> {
  static override jsClass = "AioTable";
  static override slots = ["headerCustom", "columnsCustom", "footerCustom"];
  static override template: ComponentTemplateSchema = aioTableTemplate;

  static dependencies = {
    Action,
    GridContainer,
    ScrollContainer,
    SelectField,
    CheckboxField,
    PaginationField,
    DropdownButtonContainer,
    Icons,
    Table,
    ListContainer,
    DetailsContainer,
  };

  static override events = AIO_TABLE_EVENTS;

  static override styleContract = AIO_TABLE_STYLE_CONTRACT;

  static override defaultProps: Partial<AioTableProps> = {
    ...JsonRenderComponent.defaultProps,
    leftHeaderTable: [],
    centerHeaderTable: [],
    rightHeaderTable: [],
    leftFooterTable: [],
    centerFooterTable: [],
    rightFooterTable: [],
    columns: {},
    colClasses: "",
    headerCustom: false,
    columnsCustom: false,
    footerCustom: false,
    vertical: false,
    columnSelector: true,
    pageSizes: [10, 50, 100, 200, 500],
    filterDelay: 2300,
    loadDelay: 1333,
  };

  protected allColumns: TableColumn[] = [];
  protected currentParams!: TableParams;
  protected timeoutLoadData?: ReturnType<typeof setTimeout>;
  protected timeoutFilter?: ReturnType<typeof setTimeout>;
  protected timeoutToggle?: ReturnType<typeof setTimeout>;
  protected columnSubscriptions: string[] = [];
  protected isFetching = false;
  protected lastOmnisearch?: string;

  constructor(props: AioTableProps) {
    super(props);
    const contract = (this.constructor as typeof AioTable).styleContract;
    if (contract) {
      this.style = {
        ...this.style,
        ...containerStyle(contract, props.name),
        ...tokenStyle(contract.tokens),
      };
    }
    this.allColumns = normalizeColumns(props.columns);
    const params = createTableParams({}, props.params);
    this.currentParams = params;
    const columns = this.allColumns.map((col) => ({ ...col }));
    const data = Array.isArray(props.data)
      ? props.data.map((row) => ({ ...row, _todo: false }))
      : [];
    Object.assign(this.state, {
      data,
      totalRows: data.length,
      totalPages: 1,
      total: 0,
      isLoading: false,
      error: false,
      errorContent: null,
      errorVariant: "danger",
      params,
      selected: 0,
      selectedRows: new Set<string | number>(),
      columnNames: columnNamesOf(columns),
      columns,
      allOptions: buildColumnOptions(this.allColumns),
      tableW: 0,
      footerH: 0,
    });
  }

  get texts(): AioTableTexts {
    return { ...DEFAULT_AIO_TABLE_TEXTS, ...(this.props.texts || {}) };
  }

  protected get tableName(): string {
    return `${this.props.name}-theTable`;
  }

  protected get sizeName(): string {
    return `${this.props.name}-sizePagination`;
  }

  protected get pageName(): string {
    return `${this.props.name}-pagination`;
  }

  protected get columnsSelectorName(): string {
    return `${this.props.name}-columnsSelector`;
  }

  protected columnSignature(columns?: TableColumnsInput | null): string {
    return normalizeColumns(columns)
      .map((col) => col.name)
      .join(".");
  }

  protected filterNameOf(col: TableColumn): string | undefined {
    if (!col.filter) return undefined;
    return col.filter.name || `filters.${col.name}`;
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.subscribeInternalEvents();
    this.addColEvents();
    this.emit("ready", { name: this.props.name, params: this.currentParams });
    if (this.props.apiService) {
      void this.loadData({}, 10);
    }
  }

  override componentDidUpdate(prevProps: AioTableProps): void {
    const newState: Partial<AioTableState> = {};

    if (this.columnSignature(prevProps.columns) !== this.columnSignature(this.props.columns)) {
      this.allColumns = normalizeColumns(this.props.columns);
      const columns = this.allColumns.map((col) => ({ ...col }));
      Object.assign(newState, {
        columnNames: columnNamesOf(columns),
        columns,
        allOptions: buildColumnOptions(this.allColumns),
      });
      this.addColEvents();
    }

    if (serialize(prevProps.params) !== serialize(this.props.params)) {
      const merged = mergeTableParams(this.currentParams, this.props.params || {});
      this.currentParams = merged;
      newState.params = merged;
      this.setState(newState as AioTableState, () => {
        this.syncToolbarFields();
        void this.loadData({}, this.props.loadDelay ?? 1333);
      });
      return;
    }

    if (prevProps.apiService !== this.props.apiService && this.props.apiService) {
      void this.loadData({}, 10);
    }

    if (
      !this.props.apiService &&
      prevProps.data !== this.props.data &&
      Array.isArray(this.props.data)
    ) {
      newState.data = this.props.data.map((row) => ({ ...row, _todo: false }));
    }

    if (Object.keys(newState).length) {
      this.setState(newState as AioTableState, () => {
        this.syncToolbarFields();
      });
    }
  }

  override componentWillUnmount(): void {
    clearTimeout(this.timeoutLoadData);
    clearTimeout(this.timeoutFilter);
    clearTimeout(this.timeoutToggle);
    this.columnSubscriptions.forEach((channel) => this.off(channel));
    this.columnSubscriptions = [];
    super.componentWillUnmount();
  }

  protected subscribeInternalEvents(): void {
    const name = this.props.name;
    this.on(`update.${name}`, this.onUpdate);
    this.on(`order.${this.tableName}`, this.handleTableOrder);
    this.on(`filter.${this.tableName}`, this.handleTableFilter);
    this.on(`filterClear.${this.tableName}`, this.handleTableFilterClear);
    this.on(`cell.${this.tableName}`, this.handleTableCell);
    this.on(`click.${name}-refresh`, this.handleRefreshClick);
    this.on(`click.${name}-retry`, this.handleRefreshClick);
    this.on(`change.${this.sizeName}`, this.handleSizeChange);
    this.on(`ready.${this.sizeName}`, this.syncSizePagination);
    this.on(`change.${this.pageName}`, this.handlePageChange);
    this.on(`ready.${this.pageName}`, this.syncPagination);
    this.on(`change.${this.columnsSelectorName}`, this.handleColumnsChange);
    this.on(`ready.${this.columnsSelectorName}`, this.syncColumnsSelector);
    this.on("change.todoSelectAll", this.handleSelectAllEvent);
    this.on(`change.${name}-todoSelectAll`, this.handleSelectAllEvent);
    if (this.props.omnisearch) {
      this.on(`change.${this.props.omnisearch}`, this.handleOmnisearchEvent);
      this.on(this.props.omnisearch, this.handleOmnisearchRawEvent);
    }
  }

  protected addColEvents(): void {
    this.columnSubscriptions.forEach((channel) => this.off(channel));
    this.columnSubscriptions = [];
    this.allColumns.forEach((col) => {
      const filterName = this.filterNameOf(col);
      if (!filterName) return;
      const channel = `ready.${filterName}`;
      this.on(channel, () => this.onFilterReady(filterName));
      this.columnSubscriptions.push(channel);
    });
  }

  protected syncToolbarFields(): void {
    const name = this.props.name;
    emitEvent(`update.${name}-sizePagination`, {
      value: this.currentParams.limit,
    });
    emitEvent(`update.${name}-pagination`, {
      total: this.state.totalPages,
      value: this.currentParams.page,
    });
    emitEvent(`update.${name}-columnsSelector`, {
      value: this.state.columnNames,
    });
  }

  protected syncSizePagination = (): void => {
    emitEvent(`update.${this.sizeName}`, {
      value: this.currentParams.limit,
    });
  };

  protected syncPagination = (): void => {
    emitEvent(`update.${this.pageName}`, {
      total: this.state.totalPages,
      value: this.currentParams.page,
    });
  };

  protected syncColumnsSelector = (): void => {
    emitEvent(`update.${this.columnsSelectorName}`, {
      value: this.state.columnNames,
    });
  };

  protected commitState(patch: Partial<AioTableState>): Promise<void> {
    return new Promise((resolve) => {
      this.setState(patch as AioTableState, () => resolve());
    });
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  protected onUpdate = (payload: any): void => {
    const update = extractEventDetail<Record<string, any>>(
      payload,
      this.props.name
    );
    if (!update || typeof update !== "object") return;
    if (update.data !== undefined && Array.isArray(update.data)) {
      const data = update.data.map((row: any) => ({ ...row, _todo: false }));
      this.setState({ data, totalRows: data.length });
    }
    if (update.params !== undefined) {
      void this.loadData(update.params, 10);
    }
  };

  protected handleRefreshClick = (): void => {
    this.emit("refresh", { params: this.currentParams });
    void this.loadData({}, 10);
  };

  protected handleSizeChange = (payload: any): void => {
    const value = extractEventDetail(payload, this.sizeName);
    this.onLimitChange(
      typeof value === "object" && value !== null
        ? value
        : { sizePagination: value }
    );
  };

  protected handlePageChange = (payload: any): void => {
    const value = extractEventDetail(payload, this.pageName);
    this.onPageChange(
      typeof value === "object" && value !== null
        ? value
        : { pagination: value }
    );
  };

  protected handleColumnsChange = (payload: any): void => {
    const raw = extractEventDetail(payload, this.columnsSelectorName);
    const value = Array.isArray(raw) ? raw : raw?.value;
    if (Array.isArray(value)) this.onChangeColumns(value);
  };

  protected handleSelectAllEvent = (payload: any): void => {
    const key = payloadKey(payload);
    if (!key) return;
    const value = payload[key];
    const bool = Array.isArray(value) ? value.length > 0 : !!value;
    this.onToggleSelectAll({ [key]: bool });
  };

  protected handleOmnisearchEvent = (payload: any): void => {
    const omnisearch = this.props.omnisearch;
    if (!omnisearch) return;
    const value = extractEventDetail(payload, omnisearch);
    this.applyOmnisearch(value);
  };

  protected handleOmnisearchRawEvent = (payload: any): void => {
    const omnisearch = this.props.omnisearch;
    if (!omnisearch) return;
    const value =
      payload &&
      typeof payload === "object" &&
      Object.prototype.hasOwnProperty.call(payload, omnisearch)
        ? payload[omnisearch]
        : payload;
    this.applyOmnisearch(value);
  };

  protected applyOmnisearch(value: any): void {
    const serialized = serialize(value);
    if (serialized === this.lastOmnisearch) return;
    this.lastOmnisearch = serialized;
    this.onFilterTable({ omnisearch: value }, this.props.filterDelay ?? 2300);
  }

  protected handleTableOrder = (payload: any): void => {
    const order = extractEventDetail(payload, this.tableName);
    this.onTableOrderChange(order ?? null);
  };

  protected handleTableFilter = (payload: any): void => {
    const detail = extractEventDetail(payload, this.tableName);
    this.onFilterTable(detail || {});
  };

  protected handleTableFilterClear = (payload: any): void => {
    const detail = extractEventDetail<Record<string, any>>(
      payload,
      this.tableName
    );
    if (!detail) return;
    this.onFilterClear(detail.columnName, detail.filterName);
  };

  protected handleTableCell = (payload: any): void => {
    const detail = extractEventDetail<AioTableCellEvent>(
      payload,
      this.tableName
    );
    if (!detail || !detail.name) return;
    const derivedId = parseCheckboxCellName(detail.name);
    if (derivedId === undefined) return;
    this.onToggleSelectOne({
      data: detail.data,
      id: detail.id ?? derivedId,
      [detail.name]: detail.value,
    });
  };

  // ---------------------------------------------------------------------------
  // Data loading / params
  // ---------------------------------------------------------------------------

  public async loadData(
    params: Record<string, any> = {},
    timeoutValue = this.props.loadDelay ?? 1333
  ): Promise<void> {
    clearTimeout(this.timeoutLoadData);
    const nextParams = mergeTableParams(this.currentParams, params);
    this.currentParams = nextParams;

    const effectiveLoadData = async (): Promise<void> => {
      delete this.timeoutLoadData;
      if (!this.props.apiService) {
        await this.commitState({ params: nextParams, isLoading: false });
        return;
      }
      this.isFetching = true;
      const cleanedFilters = cleanFilters(nextParams.filters);
      const cleanedParams: TableParams = {
        ...nextParams,
        filters: cleanedFilters,
      };
      this.currentParams = cleanedParams;
      const body = buildRequestBody(cleanedParams, {
        transformBody: this.props.transformBody,
      });
      this.emit("load", { params: body });
      await this.commitState({
        params: cleanedParams,
        isLoading: true,
        error: false,
        errorContent: null,
        selected: 0,
        selectedRows: new Set<string | number>(),
      });
      emitEvent(`update.${this.props.name}-todoSelectAll`, { value: false });
      emitEvent("update.todoSelectAll", { value: false });

      const queue = this.props.fetchQueue || fetchQueueDefault;
      const payload = await queue
        .addRequest(
          String(this.props.apiService),
          { method: "POST", body },
          this.props.fetcher
        )
        .catch((e) => e);
      if (isRepeatedResponse(payload)) {
        this.isFetching = false;
        return;
      }

      const normalized = normalizeTableResponse(payload, cleanedParams);
      if (!normalized.ok) {
        this.isFetching = false;
        const message = normalized.message || this.texts.error;
        await this.commitState({
          isLoading: false,
          error: normalized.error,
          errorContent: message,
          errorVariant: normalized.variant,
          params: cleanedParams,
        });
        this.emit("error", {
          error: normalized.error,
          message,
          variant: normalized.variant,
        });
        this.emit("change", { params: cleanedParams });
        return;
      }

      const data = normalized.data.map((row) => ({
        ...row,
        _todo: false,
      }));
      const resolvedParams: TableParams = {
        ...cleanedParams,
        limit: normalized.limit,
        page: normalized.page,
      };
      this.currentParams = resolvedParams;
      this.isFetching = false;

      await this.commitState({
        isLoading: false,
        error: false,
        errorContent: null,
        data,
        totalRows: normalized.totalRows,
        totalPages: normalized.totalPages,
        total: normalized.totalPages,
        params: resolvedParams,
        selected: 0,
        selectedRows: new Set<string | number>(),
      });

      const name = this.props.name;
      emitEvent(`update.${name}-pagination`, {
        total: normalized.totalPages,
        value: normalized.page,
      });
      emitEvent(`update.${name}-sizePagination`, {
        value: normalized.limit,
      });
      emitEvent(`update.${name}-todoSelectAll`, { value: false });
      emitEvent("update.todoSelectAll", { value: false });
      this.emit("loaded", {
        data,
        totalRows: normalized.totalRows,
        totalPages: normalized.totalPages,
        page: normalized.page,
        limit: normalized.limit,
        params: resolvedParams,
      });
      this.emit("change", {
        params: resolvedParams,
        data,
        totalRows: normalized.totalRows,
        totalPages: normalized.totalPages,
      });
    };

    if (this.state.isLoading || this.isFetching) {
      this.timeoutLoadData = setTimeout(() => {
        void effectiveLoadData();
      }, timeoutValue);
    } else {
      await effectiveLoadData();
    }
  }

  public onFilterTable(dataFilters: Record<string, any> = {}, delay = 2300): void {
    clearTimeout(this.timeoutFilter);
    const filters = dataFilters || {};
    const effectiveFilter = () => {
      delete this.timeoutFilter;
      this.emit("filter", {
        filters: filters.omnisearch !== undefined ? {} : filters,
        search:
          filters.omnisearch !== undefined
            ? filters.omnisearch
            : this.currentParams.search,
      });
      if (filters.omnisearch !== undefined) {
        void this.loadData({ search: filters.omnisearch }, 330);
      } else {
        void this.loadData(filters, 330);
      }
    };
    const wait = Number.isFinite(delay) ? delay : 2300;
    if (wait <= 0) {
      effectiveFilter();
    } else {
      this.timeoutFilter = setTimeout(effectiveFilter, wait);
    }
  }

  public onFilterReady(filterName: string): void {
    const value = getFilterValue(this.currentParams.filters, filterName);
    emitEvent(`update.${filterName}`, { value });
    if (typeof document !== "undefined") {
      const filterDom = document.getElementById(filterName);
      if (filterDom && typeof (filterDom as HTMLElement).focus === "function") {
        (filterDom as HTMLElement).focus();
      }
    }
  }

  public onLimitChange(input: any): void {
    const value =
      typeof input === "object" && input !== null
        ? input.sizePagination ?? input.value
        : input;
    const limit = value === false ? false : Number(value);
    this.emit("limit", { limit });
    void this.loadData({ limit }, 50);
  }

  public onPageChange(input: any): void {
    const value =
      typeof input === "object" && input !== null
        ? input.pagination ?? input.value
        : input;
    const page = Number(value) || 1;
    this.emit("page", { page });
    void this.loadData({ page }, 50);
  }

  public onTableOrderChange(order: any): void {
    this.emit("order", { order: order ?? null });
    void this.loadData({ order: order ?? null }, 50);
  }

  public onFilterClear(name: string, filterName?: string): void {
    const col = this.allColumns.find((column) => column.name === name);
    const resolvedFilterName =
      filterName || (col ? this.filterNameOf(col) : undefined);
    const key = filterParamKey(resolvedFilterName, name);
    const filters = { ...this.currentParams.filters };
    delete filters[key];
    const nextParams = { ...this.currentParams, filters };
    this.currentParams = nextParams;
    this.setState({ params: nextParams });
    if (resolvedFilterName) {
      emitEvent(`update.${resolvedFilterName}`, { reset: true });
    }
    if (key) {
      emitEvent(`filters.${key}`, { [`filters.${key}`]: undefined });
    }
    this.emit("filter", { filters, cleared: key });
    void this.loadData({}, 10);
  }

  // ---------------------------------------------------------------------------
  // Selection
  // ---------------------------------------------------------------------------

  public onToggleSelectAll(input: any): void {
    const value =
      input &&
      typeof input === "object" &&
      !Array.isArray(input)
        ? Object.values(input).find((v) => typeof v === "boolean")
        : input;
    const selectAll = !!value;
    const data = this.state.data;
    const selectedRows = new Set<string | number>();
    const nextData = data.map((row) => {
      if (selectAll) selectedRows.add(row.id);
      return { ...row, _todo: selectAll };
    });
    nextData.forEach((row) => {
      emitEvent(`update.checkbox-${row.id}.cell`, { value: selectAll });
    });
    const detail: AioTableSelectDetail = {
      selected: selectAll ? nextData.length : 0,
      selectedRows: Array.from(selectedRows),
      value: selectAll,
    };
    this.setState(
      {
        data: nextData,
        selected: detail.selected,
        selectedRows,
      },
      () => {
        this.syncSelectAllField(selectAll);
        this.emit("select", detail);
      }
    );
  }

  public onToggleSelectOne(input: any): void {
    if (!input || typeof input !== "object") return;
    const checkboxKey = Object.keys(input).find((key) =>
      key.startsWith("checkbox-")
    );
    const checkboxValue = checkboxKey ? input[checkboxKey] : input.value;
    const id = input.id;
    const stateRow = this.state.data.find(
      (candidate) => String(candidate.id) === String(id)
    );
    const row = stateRow || input.data;
    if (!row) return;
    const rowId = row.id !== undefined ? row.id : id;
    const selected = !!checkboxValue;
    if (stateRow && !!stateRow._todo === selected) return;

    clearTimeout(this.timeoutToggle);
    this.timeoutToggle = setTimeout(() => {
      row._todo = selected;
      const selectedRows = new Set(this.state.selectedRows);
      if (selected) selectedRows.add(rowId);
      else selectedRows.delete(rowId);
      const allSelected =
        this.state.data.length > 0 &&
        selectedRows.size === this.state.data.length;
      this.setState(
        {
          data: this.state.data.map((r) => ({ ...r })),
          selected: selectedRows.size,
          selectedRows,
        },
        () => {
          this.syncSelectAllField(allSelected);
          this.emit("select", {
            selected: selectedRows.size,
            selectedRows: Array.from(selectedRows),
            rowId,
            value: selected,
            row,
          });
        }
      );
    }, 50);
  }

  protected syncSelectAllField(value: boolean): void {
    emitEvent(`update.${this.props.name}-todoSelectAll`, { value });
    emitEvent("update.todoSelectAll", { value });
  }

  // ---------------------------------------------------------------------------
  // Column selector
  // ---------------------------------------------------------------------------

  public onChangeColumns(input: string[] | { value?: string[] }): void {
    const columnNames = Array.isArray(input) ? input : input?.value;
    if (!Array.isArray(columnNames)) return;
    const columns = this.allColumns
      .filter((col) => columnNames.includes(col.name))
      .map((col) => ({ ...col }));
    const names = columnNamesOf(columns);
    this.setState(
      { columns, columnNames: names },
      () => {
        this.emit("columns", { columnNames: names, columns });
      }
    );
  }

  // ---------------------------------------------------------------------------
  // Template mutations
  // ---------------------------------------------------------------------------

  protected pageOptions(): ColumnOption[] {
    return (this.props.pageSizes || [10, 50, 100, 200, 500]).map((value) => ({
      label: value,
      value: String(value),
    }));
  }

  protected ownMutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { state } = this;
    const texts = this.texts;
    switch (key) {
      case "leftHeaderTable":
        return { active: true };
      case "leftHeaderSlot":
        return { active: hasSlotContent(this.props.leftHeaderTable) };
      case "centerHeaderTable":
        return { active: hasSlotContent(this.props.centerHeaderTable) };
      case "centerHeaderSlot":
        return { active: hasSlotContent(this.props.centerHeaderTable) };
      case "rightHeaderTable":
        return {
          active:
            hasSlotContent(this.props.rightHeaderTable) ||
            this.props.columnSelector !== false,
        };
      case "rightHeaderSlot":
        return { active: hasSlotContent(this.props.rightHeaderTable) };
      case "leftFooterTable":
        return { active: hasSlotContent(this.props.leftFooterTable) };
      case "rightFooterTable":
        return { active: hasSlotContent(this.props.rightFooterTable) };
      case "centerFooterTable":
        return { active: true };
      case "centerFooterSlot":
        return { active: hasSlotContent(this.props.centerFooterTable) };
      case "refresh":
        return {
          active: true,
          disabled: state.isLoading,
          iconClasses: joinClasses(state.isLoading ? "spinner" : ""),
          classes: joinClasses(section?.classes, state.isLoading ? "disabled" : ""),
          _props: { title: texts.refresh, "aria-label": texts.refresh },
        };
      case "sizePagination":
        return {
          disabled: state.isLoading,
          label: texts.show,
          value:
            this.currentParams.limit === false
              ? ""
              : this.currentParams.limit,
          options: this.pageOptions(),
        };
      case "sizePaginationText":
        return { content: texts.records };
      case "showColumnsSelector":
        return {
          active: this.props.columnSelector !== false,
        };
      case "columnsSelectorSummary":
        return { content: texts.columns };
      case "columnsSelector":
        return {
          options: state.allOptions,
          value: state.columnNames,
          inline: false,
        };
      case "scrollXTable":
        return {
          scrollBarMode: "external" as const,
          scrollBarTarget: `${this.props.name}-gridTableFooterControls`,
          scrollBarOrientation: "horizontal" as const,
          scrollBarAriaLabel: `Horizontal scroll for ${this.props.name}`,
          scrollBarStyle: { marginTop: "0.25rem" },
        };
      case "theTable":
        return {
          vertical: resolveVertical(this.props.vertical, this.props.breakpoint),
          mapRows: this.props.mapRows,
          mapCells: this.props.mapCells,
          mutations: this.props.mutations,
          onChange: this.props.onChange,
          headerCustom: this.props.headerCustom,
          columns: state.columns,
          columnsCustom: this.props.columnsCustom,
          footerCustom: this.props.footerCustom,
          data: state.data,
          disabled: state.isLoading,
          style: { "--dbl-table-width": `${state.tableW || 0}px` },
          headerClasses: this.props.headerClasses ?? "table-dark",
          tableClasses: this.props.tableClasses ?? "bg-white mb-0",
          orderActiveClasses:
            this.props.orderActiveClasses ?? "text-success",
          colClasses: this.props.colClasses ?? "",
        };
      case "statusLoading":
        return { active: !!state.isLoading };
      case "loadingText":
        return { content: texts.loading };
      case "statusError":
        return {
          active: !!state.error,
          classes: joinClasses(
            section?.classes,
            `alert-${state.errorVariant || "danger"}`
          ),
        };
      case "errorMessage":
        return {
          active: !!state.error,
          content: state.errorContent || texts.error,
        };
      case "retry":
        return {
          active: !!state.error,
          disabled: state.isLoading,
          iconClasses: joinClasses(state.isLoading ? "spinner" : ""),
          content: texts.retry,
          _props: { title: texts.retry, "aria-label": texts.retry },
        };
      case "statusEmpty":
        return {
          active:
            !state.isLoading && !state.error && state.data.length === 0,
        };
      case "emptyText":
        return { content: texts.empty };
      case "pagination":
        return {
          disabled: state.isLoading,
          total: state.totalPages || 1,
          value: this.currentParams.page || 1,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }

  override mutations(sectionName: string, section: any): any {
    const own = this.ownMutations(sectionName, section);
    if (typeof this.props.mutations !== "function") return own;
    const custom = this.props.mutations(sectionName, section);
    if (!custom || typeof custom !== "object") return own;
    return mergeSectionData(own || {}, custom);
  }

  override render(): React.ReactElement {
    this.evalTemplate();
    this.classes = joinClasses("dbl-aio-table");
    return super.render();
  }
}

export type { Fetcher };
