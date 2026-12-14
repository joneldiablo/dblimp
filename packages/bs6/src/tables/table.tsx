import React from "react";

import {
  JsonRender,
  JsonRenderComponent,
  containerStyle,
  defineStyleContract,
  emitEvent,
  splitAndFlat,
  tokenStyle,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import FloatingContainer from "@dblimp/floating";
import { Icons } from "@dblimp/icomoon";

import Action from "../actions/action";
import bs6Fields from "../fields";
import HeaderCell from "./header-cell";
import {
  joinClasses,
  payloadKey,
  parseCheckboxCellName,
} from "./event-utils";
import { resolveFormatter } from "./formatters";
import {
  mergeSectionData,
  normalizeColumns,
} from "./table-engine";
import tableTemplate from "./table-template";
import "./tables.css";
import type {
  ClassValue,
  TableColumn,
  TableColumnsInput,
} from "./types";

export interface TableProps extends JsonRenderComponentProps {
  colClasses?: ClassValue;
  headerClasses?: ClassValue;
  tableClasses?: ClassValue;
  orderClasses?: ClassValue;
  orderActiveClasses?: ClassValue;
  columns?: TableColumnsInput;
  data?: Record<string, any>[];
  hover?: boolean;
  striped?: boolean;
  icons?: Record<string, string>;
  mapCells?: (
    tableName: string,
    colName: string,
    rowData: Record<string, any>,
    conf: { cellAttrs: Record<string, any>; fullColumn: TableColumn }
  ) => Record<string, any> | void | undefined;
  mapRows?: (
    tableName: string,
    rowOrColumn: Record<string, any> | TableColumn,
    index: number
  ) => Record<string, any> | void | undefined;
  mutations?: (name: string, section: any) => any;
  onChange?: (data: { orderBy: any }) => void;
  orderable?: boolean;
  vertical?: boolean;
  headerRows?: Array<Record<string, any>>;
  headerCustom?: React.ReactNode;
  columnsCustom?: React.ReactNode;
  footerCustom?: React.ReactNode;
  emptyContent?: React.ReactNode;
  orderBy?: string | null;
  thead?: Record<string, any>;
  tbody?: Record<string, any>;
  tfoot?: Record<string, any>;
  fields?: Record<string, any>;
  onFilterChange?: (detail: Record<string, any>) => void;
  onFilterClear?: (columnName: string, filterName: string) => void;
  onCellEvent?: (detail: {
    name: string;
    value: any;
    id?: string | number;
    data?: Record<string, any>;
  }) => void;
  disabled?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export interface TableState extends JsonRenderComponentState {
  orderBy: string | null;
}

const sectionKey = (sectionName: string, componentName: string): string => {
  const prefix = `${componentName}-`;
  return sectionName.startsWith(prefix)
    ? sectionName.slice(prefix.length)
    : sectionName;
};

/**
 * Bootstrap 6 table primitive, compatible with `@dblimp/bs5` `Table`.
 *
 * The semantic shell (table/thead/tbody/tfoot) is a JSON template; rows,
 * cells and header cells are produced by the headless engine helpers and the
 * `HeaderCell` component. Sorting, header filtering and cell component events
 * are emitted through `eventHandler` using `<event>.<name>` channels with
 * `{ [name]: detail }` envelopes.
 */
export default class Table extends JsonRenderComponent<TableProps, TableState> {
  static override jsClass = "Table";
  static override slots = ["headerCustom", "columnsCustom", "footerCustom"];

  static dependencies = {
    HeaderCell,
    FloatingContainer,
    Action,
    Icons,
    ...bs6Fields,
  };

  static override events = {
    order: {
      description: "Column sort changed. Payload is { [column]: 'ASC'|'DESC' } or null.",
      payload: { orderBy: "Record<string, 'ASC'|'DESC'> | null" },
    },
    change: {
      description: "Sort state changed (bs5 onChange compatibility).",
      payload: { orderBy: "Record<string, 'ASC'|'DESC'> | null" },
    },
    filter: {
      description: "A header filter field changed.",
      payload: { "[filterName]": "any" },
    },
    filterClear: {
      description: "A header filter clear action was triggered.",
      payload: { columnName: "string", filterName: "string" },
    },
    cell: {
      description: "A component rendered inside a cell emitted an event.",
      payload: {
        name: "string",
        value: "any",
        id: "string | number",
        data: "object",
      },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "table-cell-pad-y": "var(--bs-table-cell-padding-y, 0.5rem)",
      "table-cell-pad-x": "var(--bs-table-cell-padding-x, 0.5rem)",
      "table-font-size": "0.875rem",
      "table-radius": "var(--bs-border-radius, 0.5rem)",
      "table-header-weight": "600",
    },
    slots: ["root", "head", "body", "foot", "header", "filters"],
  });

  static override template: ComponentTemplateSchema = tableTemplate;

  static override defaultProps: Partial<TableProps> = {
    ...JsonRenderComponent.defaultProps,
    data: [],
    striped: true,
    hover: true,
    vertical: false,
    orderClasses: "",
    orderActiveClasses: "",
    icons: {
      caretUp: "caret-up",
      caretDown: "caret-down",
      search: "search",
      clear: "x",
    },
    thead: {},
    tbody: {},
    tfoot: {},
  };

  protected cellRenderer: JsonRender;
  protected preparedColumns: TableColumn[] = [];

  constructor(props: TableProps) {
    super(props);
    const contract = (this.constructor as typeof Table).styleContract;
    if (contract) {
      this.style = {
        ...this.style,
        ...containerStyle(contract, props.name),
        ...tokenStyle(contract.tokens),
      };
    }
    this.cellRenderer = new JsonRender(this.fixedProps, this.props.mutations);
    Object.assign(this.state, {
      orderBy: props.orderBy ?? null,
    });
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("change.*.cell", this.handleCellCanonical);
    this.on("checkbox-*.cell", this.handleCellLegacy);
  }

  override componentDidUpdate(prevProps: TableProps): void {
    if (
      prevProps.orderBy !== undefined &&
      prevProps.orderBy !== this.props.orderBy
    ) {
      this.setState({ orderBy: this.props.orderBy ?? null });
    }
  }

  protected syncRenderer(): void {
    this.cellRenderer.props = this.fixedProps;
    this.cellRenderer.mutations = this.props.mutations;
  }

  protected prepareColumns(): TableColumn[] {
    return normalizeColumns(this.props.columns).map((col) => ({
      ...col,
      label:
        col.label !== undefined
          ? this.cellRenderer.buildContent(col.label)
          : col.name,
    }));
  }

  protected get columns(): TableColumn[] {
    return this.preparedColumns;
  }

  protected onSort = (orderBy: any): void => {
    const colName = orderBy ? Object.keys(orderBy).pop() ?? null : null;
    this.setState({ orderBy: colName });
    this.props.onChange?.({ orderBy });
    this.emit("order", orderBy);
    this.emit("change", { orderBy });
  };

  protected handleFilterChange = (filterName: string, value: any): void => {
    const detail = { [filterName]: value };
    this.emit("filter", detail);
    this.props.onFilterChange?.(detail);
  };

  protected handleFilterClear = (
    columnName: string,
    filterName: string
  ): void => {
    const detail = { columnName, filterName };
    this.emit("filterClear", detail);
    this.props.onFilterClear?.(columnName, filterName);
  };

  protected handleCellCanonical = (payload: any): void => {
    const name = payloadKey(payload);
    if (!name) return;
    const value = payload[name];
    this.emitCell({ name, value, id: parseCheckboxCellName(name) });
  };

  protected handleCellLegacy = (payload: any): void => {
    if (!payload || typeof payload !== "object") return;
    const name = Object.keys(payload).find((key) => key.endsWith(".cell"));
    if (!name) return;
    this.emitCell({
      name,
      value: payload[name],
      id: payload.id ?? parseCheckboxCellName(name),
      data: payload.data,
    });
  };

  protected emitCell(detail: {
    name: string;
    value: any;
    id?: string | number;
    data?: Record<string, any>;
  }): void {
    this.emit("cell", detail);
    this.props.onCellEvent?.(detail);
    // Legacy bs5 dispatch: tableName with `.cell` stripped from keys.
    const legacy: Record<string, any> = {};
    const source = detail.data ? { ...detail.data } : {};
    Object.keys(source).forEach((key) => {
      legacy[key.replace(/\.cell$/, "")] = source[key];
    });
    if (detail.id !== undefined) legacy.id = detail.id;
    legacy[detail.name.replace(/\.cell$/, "")] = detail.value;
    emitEvent(this.props.name, legacy);
  }

  protected mapHeaderCell = (
    [key, col]: [string, TableColumn],
    i: number
  ): React.ReactNode => {
    const {
      colClasses,
      headerClasses,
      icons,
      orderable,
      name,
      vertical,
      orderClasses,
      orderActiveClasses,
      fields,
    } = this.props;
    const column: TableColumn = { ...col, name: col.name || key };
    return (
      <HeaderCell
        key={`${i}-${column.name}`}
        col={column}
        orderable={orderable}
        classes={colClasses}
        headerClasses={headerClasses}
        icons={icons}
        onSort={this.onSort}
        sort={this.state.orderBy === column.name}
        tableName={name}
        orderClasses={orderClasses}
        orderActiveClasses={orderActiveClasses}
        vertical={vertical}
        fields={fields || bs6Fields}
        onFilterChange={this.handleFilterChange}
        onFilterClear={this.handleFilterClear}
      />
    );
  };

  protected rowProps = (
    rowOrColumn: Record<string, any> | TableColumn,
    i: number
  ): Record<string, any> => {
    const { name, mapRows: mapRowsFunc, vertical } = this.props;
    const id = vertical
      ? (rowOrColumn as TableColumn).name
      : (rowOrColumn as Record<string, any>).id;
    const rowKey = id !== undefined ? `${i}-${id}` : i;
    const cnRow = [
      `row-${name}`,
      `row-${id !== undefined ? id : i}`,
    ];
    const { classes: rowClasses, ...rowProps } =
      (typeof mapRowsFunc === "function" &&
        mapRowsFunc(name, rowOrColumn, i)) ||
      {};
    if (rowClasses) cnRow.push(rowClasses as any);
    return {
      ...rowProps,
      key: rowKey,
      className: joinClasses(cnRow),
    };
  };

  protected mapCell = (
    rowData: Record<string, any>,
    col: TableColumn,
    i: number
  ): React.ReactNode => {
    const {
      mapCells: mapCellsFunc,
      name,
      colClasses,
      vertical,
    } = this.props;
    const colName = col.name;
    const className: any[] = [
      "cell",
      col.type,
      col.name + "-cell",
      col.classes,
      colClasses,
    ];
    if (vertical) {
      className.push(col.vClasses, col.vCellClasses);
    } else {
      className.push(col.hClasses, col.hCellClasses);
    }

    const cellAttrs: Record<string, any> = {
      className,
      style: vertical
        ? { minWidth: col.width, ...col.style }
        : {
            paddingRight: `var(--${colName}-${name}-Table, 0px)`,
            ...col.style,
          },
      title:
        rowData[colName] !== undefined ? String(rowData[colName]) : undefined,
    };

    const mutation =
      (typeof mapCellsFunc === "function" &&
        mapCellsFunc(name, col.name, rowData, {
          cellAttrs,
          fullColumn: col,
        })) ||
      {};

    let formatOptions: Record<string, any> | undefined;
    if (col.formatOpts) {
      formatOptions = mergeSectionData({ ...col.formatOpts }, mutation);
    } else {
      const mutationRest = { ...(mutation as Record<string, any>) };
      if (mutationRest.classes) {
        cellAttrs.className.push(mutationRest.classes);
        delete mutationRest.classes;
      }
      Object.assign(
        cellAttrs,
        mergeSectionData({}, cellAttrs, mutationRest)
      );
    }

    cellAttrs.className = joinClasses(cellAttrs.className);
    const formatter = resolveFormatter(col);
    const cellData =
      typeof rowData[col.name] !== "undefined" ? rowData[col.name] : true;
    const content = formatter(
      cellData,
      formatOptions || col,
      rowData,
      this.cellRenderer,
      colName
    );
    const cell = (
      <div {...cellAttrs}>{content}</div>
    );

    if (colName === "id") {
      return (
        <th
          key={`${i}-${colName}`}
          className={colName}
          scope="row"
        >
          {cell}
        </th>
      );
    }
    return (
      <td
        key={`${i}-${colName}`}
        className={
          vertical ? splitAndFlat([colName, "row-" + (i - 1)], " ").join(" ") : colName
        }
      >
        {cell}
      </td>
    );
  };

  protected buildThead(): Record<string, any> {
    const {
      vertical,
      headerRows,
      headerCustom,
      columnsCustom,
      thead,
      children,
    } = this.props;
    const columns = this.columns;
    const content: React.ReactNode[] = [];
    const childrenArray = Array.isArray(children) ? children : [];
    const headerSlot =
      (childrenArray[0] as React.ReactNode) ?? this.props.header;
    if (headerSlot) {
      content.push(
        <tr key="slot-header-row">
          <td colSpan={1000}>
            <div>{headerSlot}</div>
          </td>
        </tr>
      );
    }
    [headerCustom]
      .flat()
      .filter(Boolean)
      .forEach((node, index) =>
        content.push(
          <React.Fragment key={"headerCustom-" + index}>
            {node as React.ReactNode}
          </React.Fragment>
        )
      );

    if (!vertical) {
      if (!headerRows) {
        content.push(
          <tr key="header-row">
            {columns.map((col, index) =>
              this.mapHeaderCell([col.name, col], index)
            )}
          </tr>
        );
      } else {
        headerRows.forEach((columnFix, rowIndex) => {
          const cells = Object.entries(columnFix || {}).map(
            ([cName, fix], icol) => {
              const colF = columns.find((c) => c.name === cName);
              if (typeof fix === "string" || !colF) {
                return (
                  <React.Fragment key={"custom" + icol}>
                    {this.cellRenderer.buildContent(fix)}
                  </React.Fragment>
                );
              }
              return fix === true
                ? this.mapHeaderCell([cName, colF], icol)
                : this.mapHeaderCell(
                    [cName, { ...colF, ...(fix as Record<string, any>) }],
                    icol
                  );
            }
          );
          content.push(
            <tr key={`thead-${rowIndex}-${Object.keys(columnFix || {}).join(".")}`}>
              {cells}
            </tr>
          );
        });
      }
    }

    [columnsCustom]
      .flat()
      .filter(Boolean)
      .forEach((node, index) =>
        content.push(
          <React.Fragment key={"columnsCustom-" + index}>
            {node as React.ReactNode}
          </React.Fragment>
        )
      );
    return { content, _props: thead };
  }

  protected buildTbody(): Record<string, any> {
    const { data = [], vertical, tbody, emptyContent } = this.props;
    const columns = this.columns;
    const rows: React.ReactNode[] = [];

    if (!vertical) {
      data.forEach((row, i) => {
        const rp = this.rowProps(row, i);
        const { key, ...rest } = rp;
        rows.push(
          <tr key={key} {...rest}>
            {columns.map((col, j) => this.mapCell(row, col, j))}
          </tr>
        );
      });
    } else {
      columns.forEach((col, j) => {
        const rp = this.rowProps(col, j);
        const { key, ...rest } = rp;
        const cells = [
          this.mapHeaderCell([col.name, col], 0),
          ...data.map((row, i) => this.mapCell(row, col, i + 1)),
        ];
        rows.push(
          <tr key={key} {...rest}>
            {cells}
          </tr>
        );
      });
    }

    if (!rows.length && emptyContent !== undefined) {
      rows.push(
        <tr key="dbl-table-empty" className="dbl-table-empty-row">
          <td colSpan={columns.length || 1} className="dbl-table-empty-cell">
            {emptyContent}
          </td>
        </tr>
      );
    }

    return { content: rows, _props: tbody };
  }

  protected buildTfoot(): Record<string, any> {
    const { footerCustom, tfoot, children } = this.props;
    const childrenArray = Array.isArray(children) ? children : [];
    const footerSlot =
      (childrenArray[1] as React.ReactNode) ?? this.props.footer;
    const content: React.ReactNode[] = [];
    [footerCustom]
      .flat()
      .filter(Boolean)
      .forEach((node, index) =>
        content.push(
          <React.Fragment key={"footerCustom-" + index}>
            {node as React.ReactNode}
          </React.Fragment>
        )
      );
    if (footerSlot) {
      content.push(
        <tr key="slot-footer-row">
          <td colSpan={1000}>
            <div>{footerSlot}</div>
          </td>
        </tr>
      );
    }
    return { content, active: content.length > 0, _props: tfoot };
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    switch (key) {
      case "table": {
        const classes = joinClasses(
          "table",
          this.props.striped && "table-striped",
          this.props.hover && "table-hover",
          this.props.tableClasses,
          this.props.vertical && "dbl-table-vertical",
          this.props.disabled && "disabled"
        );
        return {
          classes,
          _props: {
            "aria-busy": this.props.disabled ? true : undefined,
            "data-dbl-slot": "root",
          },
        };
      }
      case "thead":
        return this.buildThead();
      case "tbody":
        return this.buildTbody();
      case "tfoot":
        return this.buildTfoot();
      default:
        return undefined;
    }
  }

  override render(): React.ReactElement {
    this.evalTemplate();
    this.syncRenderer();
    this.preparedColumns = this.prepareColumns();
    this.classes = joinClasses(
      "dbl-table-container",
      this.props.disabled ? "dbl-table-disabled" : ""
    );
    return super.render();
  }
}

export { HeaderCell };
export type { HeaderCellProps } from "./header-cell";
