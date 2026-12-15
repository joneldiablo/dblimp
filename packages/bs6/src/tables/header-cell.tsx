import React from "react";

import FloatingContainer from "@dblimp/floating";
import { emitEvent, offEvent, onEvent } from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import Action from "../actions/action";
import Field from "../fields/field";
import {
  extractEventDetail,
  isFilterValueActive,
  joinClasses,
} from "./event-utils";
import type { ClassValue, TableColumn } from "./types";

export interface HeaderCellProps {
  col: TableColumn;
  icons?: Record<string, string>;
  orderable?: boolean;
  classes?: ClassValue;
  headerClasses?: ClassValue;
  orderClasses?: ClassValue;
  orderActiveClasses?: ClassValue;
  tableName: string;
  vertical?: boolean;
  sort?: boolean;
  fields?: Record<string, any>;
  onSort?: (orderBy: Record<string, string> | null) => void;
  onFilterChange?: (filterName: string, value: any) => void;
  onFilterClear?: (columnName: string, filterName: string) => void;
}

interface HeaderCellState {
  sortDir: string | null;
  searchActive: boolean;
}

const serializeFilterValue = (value: any): string => {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};

/**
 * Table header cell. Renders label, sort controls and (when configured)
 * a floating filter field. All filter interactions flow through the shared
 * eventHandler and the parent Table emits the normalized `filter` /
 * `filterClear` events.
 */
export default class HeaderCell extends React.Component<
  HeaderCellProps,
  HeaderCellState
> {
  static jsClass = "HeaderCell";

  state: HeaderCellState = {
    sortDir: null,
    searchActive: false,
  };

  private thRef = React.createRef<HTMLTableCellElement>();
  private owner = "";
  private subscriptions: string[] = [];
  private lastValueSerialized: string | undefined;

  componentDidMount(): void {
    const filterName = this.filterName;
    if (!filterName) return;
    this.owner = `${this.props.tableName}-Header-${this.props.col.name}`;
    const subscribe = (channel: string, cb: (payload: any) => void) => {
      onEvent(channel, cb, this.owner);
      this.subscriptions.push(channel);
    };
    subscribe(`change.${filterName}`, this.handleCanonicalFilter);
    subscribe(filterName, this.handleRawFilter);
    subscribe(`update.${filterName}`, this.handleFilterUpdate);
    subscribe(`click.${this.triggerName}`, this.handleToggleFilter);
    subscribe(`click.${this.clearName}`, this.handleClear);
  }

  componentDidUpdate(prevProps: HeaderCellProps): void {
    if (!this.props.sort && this.state.sortDir) {
      this.setState({ sortDir: null });
    }
    if (this.filterName !== this.filterNameOf(prevProps)) {
      this.cleanupSubscriptions();
      this.componentDidMount();
    }
  }

  componentWillUnmount(): void {
    this.cleanupSubscriptions();
  }

  private cleanupSubscriptions(): void {
    if (this.owner) {
      this.subscriptions.forEach((channel) =>
        offEvent(channel, this.owner)
      );
    }
    this.subscriptions = [];
  }

  private filterNameOf(props: HeaderCellProps): string | undefined {
    const filter = props.col?.filter;
    if (!filter) return undefined;
    return filter.name || `filters.${props.col.name}`;
  }

  private get filterName(): string | undefined {
    return this.filterNameOf(this.props);
  }

  private get triggerName(): string {
    return `${this.props.col.name}-${this.props.tableName}-triggerFilter`;
  }

  private get floatingName(): string {
    return `${this.props.col.name}-${this.props.tableName}-floatingFilter`;
  }

  private get clearName(): string {
    return `${this.props.tableName}-${this.props.col.name}Clear`;
  }

  private handleToggleFilter = (): void => {
    emitEvent(`update.${this.floatingName}`, { open: "toggle" });
  };

  private handleCanonicalFilter = (payload: any): void => {
    const filterName = this.filterName;
    if (!filterName) return;
    const value = extractEventDetail(payload, filterName);
    this.applyFilterValue(value);
  };

  private handleRawFilter = (payload: any): void => {
    const filterName = this.filterName;
    if (!filterName) return;
    const value =
      payload &&
      typeof payload === "object" &&
      Object.prototype.hasOwnProperty.call(payload, filterName)
        ? payload[filterName]
        : payload;
    this.applyFilterValue(value);
  };

  private applyFilterValue(value: any): void {
    const filterName = this.filterName;
    if (!filterName) return;
    const serialized = serializeFilterValue(value);
    if (serialized === this.lastValueSerialized) return;
    this.lastValueSerialized = serialized;
    const searchActive = isFilterValueActive(value);
    if (searchActive !== this.state.searchActive) {
      this.setState({ searchActive });
    }
    this.props.onFilterChange?.(filterName, value);
  }

  private handleFilterUpdate = (payload: any): void => {
    const filterName = this.filterName;
    if (!filterName) return;
    const update = extractEventDetail<Record<string, any>>(payload, filterName);
    if (!update || typeof update !== "object") return;
    if (update.reset || update.clear) {
      this.lastValueSerialized = undefined;
      if (this.state.searchActive) this.setState({ searchActive: false });
      return;
    }
    if (update.value !== undefined) {
      const searchActive = isFilterValueActive(update.value);
      if (searchActive !== this.state.searchActive) {
        this.setState({ searchActive });
      }
    }
  };

  private handleClear = (): void => {
    const filterName = this.filterName;
    if (!filterName) return;
    this.lastValueSerialized = undefined;
    this.setState({ searchActive: false });
    this.props.onFilterClear?.(this.props.col.name, filterName);
  };

  private sort(dir: string): void {
    const { onSort, col } = this.props;
    const newDir = this.state.sortDir === dir ? null : dir;
    this.setState({ sortDir: newDir });
    const dispatchData = newDir ? { [col.name]: newDir } : null;
    onSort?.(dispatchData);
  }

  private renderFilter(): React.ReactNode {
    const { col, fields = {} } = this.props;
    const filter = col.filter;
    const filterName = this.filterName;
    if (!filter || !filterName) return null;
    const { showClear: _showClear, ...filterProps } = filter;
    const FilterComponent =
      fields[filter.component || ""] ||
      fields[filter.type || ""] ||
      fields.Field ||
      Field;
    const showClear =
      typeof filter.showClear === "boolean" ? filter.showClear : true;
    return (
      <FloatingContainer
        name={this.floatingName}
        floatAround={this.thRef}
        active={false}
        classes="dbl-table-filter-floating"
        placement="bottom-start"
        allowedPlacements={[
          "bottom-start",
          "top-start",
          "bottom-end",
          "top-end",
        ]}
      >
        {showClear && this.state.searchActive && (
          <Action
            name={this.clearName}
            classes="btn btn-link btn-sm p-0"
            style={{ top: 5, position: "absolute", right: 8, zIndex: 4 }}
            icon={this.props.icons?.clear || "x"}
            iconClasses="text-danger"
            _props={{ title: "Limpiar filtro", "aria-label": "Limpiar filtro" }}
          />
        )}
        <FilterComponent {...filterProps} name={filterName} />
      </FloatingContainer>
    );
  }

  render(): React.ReactNode {
    const {
      col,
      icons = {},
      orderable,
      classes,
      headerClasses,
      orderClasses,
      orderActiveClasses,
      vertical,
    } = this.props;
    const { sortDir, searchActive } = this.state;
    const showOrder =
      typeof col.orderable !== "undefined" ? col.orderable : orderable;
    const style = { minWidth: col.width };

    const cn = [
      "header position-relative flex-grow-1",
      col.type,
      col.name + "-header",
      col.classes,
      classes,
    ];
    if (!vertical) cn.push("w-100", col.hClasses, col.hHeadClasses);
    else cn.push("my-1 pe-2 d-inline-block", col.vClasses, col.vHeadClasses);

    const sortClasses = joinClasses(orderClasses, !sortDir ? "opacity-50" : "");
    const ascClasses = joinClasses(
      "cursor-pointer",
      sortDir === "DESC" ? "opacity-50" : "",
      sortDir === "ASC" ? orderActiveClasses : ""
    );
    const descClasses = joinClasses(
      "cursor-pointer",
      sortDir === "ASC" ? "opacity-50" : "",
      sortDir === "DESC" ? orderActiveClasses : ""
    );
    const hClasses = joinClasses("align-middle", col.name, headerClasses);

    return (
      <th
        ref={this.thRef}
        className={hClasses}
        scope="col"
        colSpan={col.colSpan !== undefined ? Number(col.colSpan) : undefined}
        rowSpan={col.rowSpan !== undefined ? Number(col.rowSpan) : undefined}
      >
        <div className={(vertical ? "" : "d-flex") + " align-items-center gap-3"}>
          <div className={joinClasses(cn)} style={style}>
            {col.label}
          </div>
          {(col.filter || showOrder) && (
            <div
              className={
                "d-flex align-items-center flex-shrink-1 justify-content-end gap-2 filter-order-container" +
                (vertical ? " float-end my-2" : "")
              }
            >
              {col.filter && (
                <Action
                  tag="div"
                  classButton={false}
                  name={this.triggerName}
                  classes={joinClasses(
                    "search",
                    searchActive ? "active" : "opacity-75"
                  )}
                  icon={icons.search || "search"}
                  style={{ minWidth: "1.2rem" }}
                  _props={{
                    title: "Filtrar",
                    role: "button",
                    tabIndex: 0,
                  }}
                />
              )}
              {showOrder && (
                <div
                  className={sortClasses}
                  style={{ fontSize: 10 }}
                >
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Ordenar ${col.name} ascendente`}
                    onClick={() => this.sort("ASC")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        this.sort("ASC");
                      }
                    }}
                  >
                    <Icons
                      icon={icons.caretUp || "caret-up"}
                      className={ascClasses}
                    />
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Ordenar ${col.name} descendente`}
                    onClick={() => this.sort("DESC")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        this.sort("DESC");
                      }
                    }}
                  >
                    <Icons
                      icon={icons.caretDown || "caret-down"}
                      className={descClasses}
                    />
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
        {this.renderFilter()}
      </th>
    );
  }
}
