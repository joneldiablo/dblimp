import AioTable from "./aio-table";
import Table from "./table";

export { default as AioTable } from "./aio-table";
export type {
  AioTableProps,
  AioTableState,
} from "./aio-table";
export { default as DataTable } from "./aio-table";
export { default as Table, HeaderCell } from "./table";
export type { HeaderCellProps } from "./header-cell";
export type {
  TableProps,
  TableState,
} from "./table";
export { default as aioTableTemplate } from "./aio-table.template";
export { default as tableTemplate } from "./table-template";

export * from "./types";
export * from "./formatters";
export * from "./fetch-queue";
export * from "./table-engine";
export * from "./event-utils";

/**
 * Bootstrap 6 table family map (name -> component), ready to spread into
 * `appCtrl.init({ components })` or `addComponents(bs6Tables)`.
 */
export const bs6Tables: Record<string, any> = {
  Table,
  AioTable,
  DataTable: AioTable,
};

export default bs6Tables;
