import React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("bootstrap/js/dist/menu.js", () => ({
  default: class {
    show() {}
    hide() {}
    dispose() {}
  },
}));

vi.mock("@dblimp/floating", () => ({
  default: ({ children }: any) => (
    <div className="mock-floating">{children}</div>
  ),
}));

import {
  addComponents,
  collectSchemaComponents,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

import * as tables from "../index";

const {
  AioTable,
  Table,
  DataTable,
  bs6Tables,
  fetchQueue,
  FetchQueue,
  FORMATS,
  aioTableTemplate,
} = tables;

const listen = (
  event: string,
  name: string,
  callback: (payload: any) => void
) => {
  const owner = `test-aio-${event}-${name}-${Math.random()}`;
  onComponentEvent(event, name, callback, owner);
  return () => offComponentEvent(event, name, owner);
};

beforeEach(() => {
  resetComponents();
  addComponents(bs6Tables);
});

describe("bs6 tables public surface", () => {
  it("exports Table, AioTable/DataTable aliases, utilities and map", () => {
    expect(Table).toBeTruthy();
    expect(AioTable).toBeTruthy();
    expect(DataTable).toBe(AioTable);
    expect(tables.Table).toBe(Table);
    expect(bs6Tables.Table).toBe(Table);
    expect(bs6Tables.AioTable).toBe(AioTable);
    expect(bs6Tables.DataTable).toBe(AioTable);
    expect(bs6Tables.default).toBeUndefined();
    expect(tables.default).toBe(bs6Tables);
    expect(fetchQueue).toBeInstanceOf(FetchQueue);
    expect(FORMATS.component).toBeTypeOf("function");
    expect(aioTableTemplate.view).toBeTruthy();
    expect(tables.AioTable.template?.view).toBe(aioTableTemplate.view);
  });

  it("declares dependencies for every component referenced in the template", () => {
    const refs = collectSchemaComponents(AioTable.template?.view);
    const names = refs.map((ref) => ref.component);
    expect(names).toEqual(
      expect.arrayContaining([
        "Action",
        "GridContainer",
        "ScrollContainer",
        "SelectField",
        "CheckboxField",
        "PaginationField",
        "Table",
        "Icons",
      ])
    );
    refs.forEach((ref) => {
      expect(
        AioTable.dependencies?.[ref.component as keyof typeof AioTable.dependencies],
        `missing dependency ${ref.component}`
      ).toBeTruthy();
    });
    expect(AioTable.dependencies?.DropdownButtonContainer).toBeTruthy();
    expect(AioTable.dependencies?.ListContainer).toBeTruthy();
    expect(AioTable.dependencies?.DetailsContainer).toBeTruthy();
  });

  it("declares slots, events and style contract metadata", () => {
    expect(AioTable.slots).toEqual([
      "headerCustom",
      "columnsCustom",
      "footerCustom",
    ]);
    [
      "ready",
      "load",
      "loaded",
      "error",
      "change",
      "refresh",
      "filter",
      "order",
      "page",
      "limit",
      "select",
      "columns",
    ].forEach((event) => {
      expect(AioTable.events?.[event as keyof typeof AioTable.events]).toBeTruthy();
    });
    expect(AioTable.styleContract?.container).toBe("inline-size");
    expect(AioTable.styleContract?.breakpoints.md).toBe(768);
  });
});

describe("AioTable behavior", () => {
  const columns = {
    id: { label: "ID", type: "number" },
    name: { label: "Nombre", orderable: true },
  };

  it("loads data through fetch queue and emits loaded/change", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      data: [
        { id: 1, name: "Ana" },
        { id: 2, name: "Luis" },
      ],
      limit: 10,
      page: 1,
      totalRows: 2,
      totalPages: 1,
    });
    const loaded = vi.fn();
    const offLoaded = listen("loaded", "demo", loaded);

    const ref = React.createRef<any>();
    render(
      <AioTable
        ref={ref}
        name="demo"
        apiService="/api/demo"
        fetcher={fetcher}
        columns={columns}
      />
    );

    await waitFor(() => expect(screen.getByText("Ana")).toBeInTheDocument());
    expect(screen.getByText("Luis")).toBeInTheDocument();
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledWith(
      "/api/demo",
      expect.objectContaining({
        method: "POST",
        body: expect.objectContaining({
          limit: 10,
          page: 1,
          filters: {},
          fields: [],
          search: "",
          order: { created_at: "DESC" },
        }),
      })
    );
    await waitFor(() => expect(loaded).toHaveBeenCalled());
    expect(loaded.mock.calls[0][0]).toEqual({
      demo: expect.objectContaining({
        totalRows: 2,
        totalPages: 1,
        page: 1,
        limit: 10,
      }),
    });

    // Toolbar actions and fields render.
    expect(
      screen.getByRole("button", { name: "Refrescar" })
    ).toBeInTheDocument();
    expect(screen.getByText("Columnas")).toBeInTheDocument();

    // Refresh triggers another request and a normalized refresh event.
    const refreshed = vi.fn();
    const offRefresh = listen("refresh", "demo", refreshed);
    fireEvent.click(screen.getByRole("button", { name: "Refrescar" }));
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
    expect(refreshed).toHaveBeenCalled();

    // Paging forwards page in params.
    await act(async () => {
      ref.current.onPageChange({ pagination: 2 });
      await Promise.resolve();
    });
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(3));
    expect(fetcher.mock.calls[2][1].body.page).toBe(2);

    offLoaded();
    offRefresh();
  });

  it("selects rows and changes visible columns", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      data: [
        { id: 1, name: "Ana" },
        { id: 2, name: "Luis" },
      ],
      limit: 10,
      page: 1,
      totalRows: 2,
      totalPages: 1,
    });
    const selectListener = vi.fn();
    const columnsListener = vi.fn();
    const offSelect = listen("select", "demo", selectListener);
    const offColumns = listen("columns", "demo", columnsListener);
    const ref = React.createRef<any>();

    const { container } = render(
      <AioTable
        ref={ref}
        name="demo"
        apiService="/api/demo"
        fetcher={fetcher}
        columns={columns}
      />
    );
    await waitFor(() => expect(screen.getByText("Ana")).toBeInTheDocument());

    act(() => {
      ref.current.onToggleSelectAll({ "demo-todoSelectAll": true });
    });
    await waitFor(() => expect(selectListener).toHaveBeenCalled());
    expect(selectListener.mock.calls[0][0]).toMatchObject({
      demo: { selected: 2, selectedRows: [1, 2], value: true },
    });

    act(() => {
      ref.current.onToggleSelectOne({
        id: 1,
        data: { id: 1, name: "Ana" },
        "checkbox-1.cell": false,
      });
    });
    await waitFor(() =>
      expect(selectListener.mock.calls[1]?.[0]).toMatchObject({
        demo: { selected: 1, selectedRows: [2], rowId: 1, value: false },
      })
    );

    act(() => {
      ref.current.onChangeColumns(["name"]);
    });
    await waitFor(() =>
      expect(columnsListener).toHaveBeenCalledWith(
        {
          demo: {
            columnNames: ["name"],
            columns: [expect.objectContaining({ name: "name" })],
          },
        },
        expect.anything()
      )
    );
    await waitFor(() =>
      expect(container.querySelector(".id-header")).toBeNull()
    );
    expect(container.querySelector(".name-header")).toBeTruthy();

    offSelect();
    offColumns();
  });

  it("renders loading/error/empty states and retries", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({ data: [], limit: 10, page: 1, totalRows: 0, totalPages: 1 })
      .mockRejectedValueOnce(new Error("Fallo de red"))
      .mockResolvedValueOnce({
        data: [{ id: 1, name: "Recuperado" }],
        limit: 10,
        page: 1,
        totalRows: 1,
        totalPages: 1,
      });
    const errorListener = vi.fn();
    const offError = listen("error", "demo", errorListener);
    const ref = React.createRef<any>();

    render(
      <AioTable
        ref={ref}
        name="demo"
        apiService="/api/demo"
        fetcher={fetcher}
        columns={columns}
      />
    );

    await waitFor(() =>
      expect(screen.getByText("Sin registros")).toBeInTheDocument()
    );
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(ref.current.state.isLoading).toBe(false));

    act(() => {
      void ref.current.loadData({}, 0);
    });
    await waitFor(() =>
      expect(screen.getByText("Fallo de red")).toBeInTheDocument()
    );
    expect(errorListener).toHaveBeenCalledWith(
      {
        demo: expect.objectContaining({ message: "Fallo de red" }),
      },
      expect.anything()
    );

    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    await waitFor(() =>
      expect(screen.getByText("Recuperado")).toBeInTheDocument()
    );
    expect(fetcher).toHaveBeenCalledTimes(3);
    offError();
  });

  it("clears filters and emits filter/order events", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      data: [{ id: 1, name: "Ana" }],
      limit: 10,
      page: 1,
      totalRows: 1,
      totalPages: 1,
    });
    const ref = React.createRef<any>();
    render(
      <AioTable
        ref={ref}
        name="demo"
        apiService="/api/demo"
        fetcher={fetcher}
        columns={{
          id: { label: "ID" },
          name: {
            label: "Nombre",
            filter: { name: "filters.name", component: "Field" },
          },
        }}
      />
    );
    await waitFor(() => expect(screen.getByText("Ana")).toBeInTheDocument());

    const filterListener = vi.fn();
    const offFilter = listen("filter", "demo", filterListener);
    await act(async () => {
      ref.current.onFilterTable({ "filters.name": "An" }, 0);
      await Promise.resolve();
    });
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
    expect(fetcher.mock.calls[1][1].body.filters).toEqual({ name: "An" });
    expect(filterListener).toHaveBeenCalled();

    await act(async () => {
      ref.current.onFilterClear("name", "filters.name");
      await Promise.resolve();
    });
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(3));
    expect(fetcher.mock.calls[2][1].body.filters).toEqual({});
    offFilter();
  });
});
