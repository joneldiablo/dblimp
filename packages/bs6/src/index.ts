import type { ComponentType } from "react";

import { Action } from "./actions";
import bs6Containers from "./containers";
import bs6Display from "./display";
import bs6Fields from "./fields";
import bs6Navigation from "./navigation";
import bs6Tables from "./tables";

/**
 * @dblimp/bs6 — Bootstrap 6 alpha component package.
 *
 * Fresh Bootstrap 6 implementation copied from @dblimp/bs5, intentionally
 * independent from its predecessor. Public names mirror @dblimp/bs5 so apps can
 * swap `bs5Components` for `bs6Components` in `appCtrl.init({ components })`.
 *
 * Alpha status: Bootstrap 6 is pinned to `6.0.0-alpha.2`.
 */
export const bs6Components: Record<string, ComponentType<any>> = {
  Action,
  ...bs6Containers,
  ...bs6Display,
  ...bs6Fields,
  ...bs6Navigation,
  ...bs6Tables,
};

export { Action };
export { bs6Containers };
export { bs6Display };
export { bs6Fields };
export { bs6Navigation };

export * from "./actions";
export * from "./containers";
export * from "./display";
export * from "./fields";
export * from "./navigation";
export { AioTable, DataTable, Table, HeaderCell, bs6Tables } from "./tables";
export { aioTableTemplate, tableTemplate } from "./tables";
export type {
  AioTableProps,
  AioTableState,
  TableProps,
  TableState,
  HeaderCellProps,
} from "./tables";

export default bs6Components;
