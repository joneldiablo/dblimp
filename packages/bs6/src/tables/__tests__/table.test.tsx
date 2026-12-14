import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

vi.mock("@dblimp/floating", () => ({
  default: ({ children }: any) => (
    <div className="mock-floating">{children}</div>
  ),
}));

import {
  addComponents,
  emitComponentEvent,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

import Table from "../table";

const listen = (
  event: string,
  name: string,
  callback: (payload: any) => void
) => {
  const owner = `test-table-${event}-${name}-${Math.random()}`;
  onComponentEvent(event, name, callback, owner);
  return () => offComponentEvent(event, name, owner);
};

beforeEach(() => {
  resetComponents();
  addComponents({ Table });
});

describe("bs6 Table", () => {
  it("declares template, dependencies, events and style contract", () => {
    expect(Table.template?.view).toBeTruthy();
    expect(Table.dependencies).toBeTypeOf("object");
    expect(Table.events.order).toBeTruthy();
    expect(Table.events.filter).toBeTruthy();
    expect(Table.events.cell).toBeTruthy();
    expect(Table.styleContract?.container).toBe("inline-size");
    expect(Table.styleContract?.breakpoints.md).toBe(768);
    expect(Table.slots).toEqual([
      "headerCustom",
      "columnsCustom",
      "footerCustom",
    ]);
  });

  it("renders columns, rows, custom formatters and slots", () => {
    const columns = {
      id: { label: "ID", orderable: true },
      name: { label: "Name" },
      age: {
        label: "Age",
        type: "number",
        format: (raw: any) => `${raw} yrs`,
      },
    };
    const data = [
      { id: 1, name: "Alice", age: 30 },
      { id: 2, name: "Bob", age: 25 },
    ];
    const { container } = render(
      <Table
        name="tbl"
        columns={columns}
        data={data}
        headerCustom={
          <tr>
            <th colSpan={10}>TOP-SLOT</th>
          </tr>
        }
        footerCustom={
          <tr>
            <td colSpan={10}>BOTTOM-SLOT</td>
          </tr>
        }
        mapCells={(_name, colName) =>
          colName === "age" ? { classes: "text-end" } : undefined
        }
      />
    );

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("30 yrs")).toBeInTheDocument();
    expect(screen.getByText("TOP-SLOT")).toBeInTheDocument();
    expect(screen.getByText("BOTTOM-SLOT")).toBeInTheDocument();
    expect(container.querySelector(".text-end")).toBeTruthy();
    expect(container.querySelector("table.table-striped.table-hover")).toBeTruthy();
  });

  it("emits normalized order/change events on sort clicks", () => {
    const onChange = vi.fn();
    const listener = vi.fn();
    const off = listen("order", "tbl", listener);
    render(
      <Table
        name="tbl"
        columns={{ name: { label: "Name", orderable: true } }}
        data={[{ id: 1, name: "Alice" }]}
        onChange={onChange}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Ordenar name ascendente" })
    );
    expect(listener).toHaveBeenLastCalledWith(
      { tbl: { name: "ASC" } },
      expect.anything()
    );
    expect(onChange).toHaveBeenLastCalledWith({ orderBy: { name: "ASC" } });

    fireEvent.click(
      screen.getByRole("button", { name: "Ordenar name descendente" })
    );
    expect(listener).toHaveBeenLastCalledWith(
      { tbl: { name: "DESC" } },
      expect.anything()
    );
    off();
  });

  it("emits filter events when a header filter changes", () => {
    const listener = vi.fn();
    const off = listen("filter", "tbl", listener);
    render(
      <Table
        name="tbl"
        columns={{
          name: {
            label: "Name",
            filter: { name: "filters.name", component: "Field" },
          },
        }}
        data={[{ id: 1, name: "Alice" }]}
      />
    );

    emitComponentEvent("change", "filters.name", "Ali");
    expect(listener).toHaveBeenLastCalledWith(
      { tbl: { "filters.name": "Ali" } },
      expect.anything()
    );
    off();
  });

  it("renders an empty content row", () => {
    render(
      <Table
        name="emptyTbl"
        columns={{ name: { label: "Name" } }}
        data={[]}
        emptyContent={<span>Nothing here</span>}
      />
    );
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });
});
