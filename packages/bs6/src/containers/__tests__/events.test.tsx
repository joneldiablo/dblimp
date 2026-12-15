import { vi } from "vitest";
import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  addComponents,
  emitComponentEvent,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

const hoisted = vi.hoisted(() => ({
  dialogs: [] as any[],
  drawers: [] as any[],
  menus: [] as any[],
}));

vi.mock("bootstrap/js/dist/dialog.js", () => {
  class MockDialog {
    show = vi.fn();
    hide = vi.fn();
    dispose = vi.fn();
    constructor(public element: Element, public config: any) {
      hoisted.dialogs.push(this);
    }
  }
  return { default: MockDialog };
});
vi.mock("bootstrap/js/dist/drawer.js", () => {
  class MockDrawer {
    show = vi.fn();
    hide = vi.fn();
    dispose = vi.fn();
    constructor(public element: Element, public config: any) {
      hoisted.drawers.push(this);
    }
  }
  return { default: MockDrawer };
});
vi.mock("bootstrap/js/dist/menu.js", () => {
  class MockMenu {
    show = vi.fn();
    hide = vi.fn();
    dispose = vi.fn();
    constructor(public element: Element, public config: any) {
      hoisted.menus.push(this);
    }
  }
  return { default: MockMenu };
});
vi.mock("@dblimp/core/navigation/react-router-link", () => ({
  default: ({ children }: any) => <a href="#">{children}</a>,
}));
vi.mock("@dblimp/core/navigation/react-router-navlink", () => ({
  default: ({ children }: any) => <a href="#">{children}</a>,
}));
vi.mock("@splidejs/react-splide", () => ({
  Splide: ({ children }: any) => <div className="splide">{children}</div>,
  SplideSlide: ({ children }: any) => (
    <div className="splide__slide">{children}</div>
  ),
  SplideTrack: ({ children }: any) => <div>{children}</div>,
}));

import Action from "../../actions/action";
import {
  AlertContainer,
  DropdownButtonContainer,
  ModalButtonContainer,
  ModalContainer,
  OffcanvasContainer,
  PanelContainer,
  TabsContainer,
  bs6Containers,
} from "../index";

beforeEach(() => {
  resetComponents();
  addComponents({ ...bs6Containers, Action });
  hoisted.dialogs.length = 0;
  hoisted.drawers.length = 0;
  hoisted.menus.length = 0;
});

describe("bs6 eventHandler contract", () => {
  it("Action emits click.<name> with the canonical envelope and update.<target>", () => {
    const clickListener = vi.fn();
    const updateListener = vi.fn();
    onComponentEvent("click", "save", clickListener, "test-action");
    onComponentEvent("update", "modal", updateListener, "test-action");

    render(
      <MemoryRouter>
        <Action name="save" value={7} open="modal">
          Save
        </Action>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(clickListener).toHaveBeenCalledTimes(1);
    expect(clickListener.mock.calls[0][0]).toMatchObject({
      save: { name: "save", value: 7, open: "modal" },
    });
    expect(updateListener).toHaveBeenCalledTimes(1);
    expect(updateListener.mock.calls[0][0]).toEqual({
      modal: { open: true },
    });

    offComponentEvent("click", "save", "test-action");
    offComponentEvent("update", "modal", "test-action");
  });

  it("Action supports navigation via type=link", () => {
    const navigate = vi.fn();
    render(
      <MemoryRouter>
        <Action
          name="linkAction"
          type="link"
          to="/target"
          navigate={navigate}
        >
          Go
        </Action>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("button", { name: /go/i }));
    expect(navigate).toHaveBeenCalledWith(
      { pathname: "/target", search: undefined, hash: undefined },
      expect.objectContaining({
        state: { name: "linkAction", id: undefined, value: undefined },
      })
    );
  });

  it("TabsContainer emits select.<name> when a tab is clicked", () => {
    const listener = vi.fn();
    onComponentEvent("select", "tabs", listener, "test-tabs");
    render(
      <TabsContainer
        name="tabs"
        tabs={[
          { label: "One", eventKey: "one", content: <div>first</div> },
          { label: "Two", eventKey: "two", content: <div>second</div> },
        ]}
      />
    );
    fireEvent.click(screen.getByRole("tab", { name: "Two" }));
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0]).toEqual({
      tabs: expect.objectContaining({ eventKey: "two" }),
    });
    offComponentEvent("select", "tabs", "test-tabs");
  });

  it("AlertContainer emits close.<name> and hides itself", () => {
    const listener = vi.fn();
    onComponentEvent("close", "alert", listener, "test-alert");
    render(
      <AlertContainer name="alert" label="Heads up" content="Message" />
    );
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0][0]).toEqual({
      alert: { name: "alert", color: "primary" },
    });
    expect(screen.queryByText("Heads up")).not.toBeInTheDocument();
    offComponentEvent("close", "alert", "test-alert");
  });

  it("ModalContainer bridges update.<name> and BS6 dialog events", () => {
    const openListener = vi.fn();
    const closeListener = vi.fn();
    onComponentEvent("open", "modal", openListener, "test-modal");
    onComponentEvent("close", "modal", closeListener, "test-modal");

    const { container } = render(
      <ModalContainer name="modal" showClose>
        <div container="header">Title</div>
        <div container="body">Body</div>
      </ModalContainer>
    );
    expect(hoisted.dialogs.length).toBe(1);
    const dialogInstance = hoisted.dialogs[0];
    const dialogEl = container.querySelector(
      'dialog[data-dbl-dialog="modal"]'
    ) as HTMLElement;
    expect(dialogEl).toBeTruthy();

    emitComponentEvent("update", "modal", { open: true });
    expect(dialogInstance.show).toHaveBeenCalledTimes(1);

    dialogEl.dispatchEvent(new Event("shown.bs.dialog"));
    expect(openListener).toHaveBeenCalledWith(
      { modal: { open: true, phase: "shown" } },
      expect.anything()
    );

    dialogEl.dispatchEvent(new Event("hidden.bs.dialog"));
    expect(closeListener).toHaveBeenCalledWith(
      { modal: { open: false, phase: "hidden" } },
      expect.anything()
    );

    emitComponentEvent("update", "modal", { open: false });
    expect(dialogInstance.hide).toHaveBeenCalledTimes(1);

    // close button emits hide through the bridge
    dialogInstance.hide.mockClear();
    const closeBtn = dialogEl.querySelector("button.btn-close") as HTMLElement;
    expect(closeBtn).toBeTruthy();
    fireEvent.click(closeBtn);
    expect(dialogInstance.hide).toHaveBeenCalledTimes(1);

    offComponentEvent("open", "modal", "test-modal");
    offComponentEvent("close", "modal", "test-modal");
  });

  it("OffcanvasContainer bridges update.<name> and BS6 drawer events", () => {
    const closeListener = vi.fn();
    onComponentEvent("close", "offcanvas", closeListener, "test-offcanvas");

    const { container } = render(
      <OffcanvasContainer name="offcanvas" label="Panel">
        <div>Body</div>
      </OffcanvasContainer>
    );
    expect(hoisted.drawers.length).toBe(1);
    const drawerInstance = hoisted.drawers[0];
    const dialogEl = container.querySelector(
      'dialog[data-dbl-dialog="drawer"]'
    ) as HTMLElement;
    expect(dialogEl).toBeTruthy();

    emitComponentEvent("update", "offcanvas", { open: true });
    expect(drawerInstance.show).toHaveBeenCalledTimes(1);

    dialogEl.dispatchEvent(new Event("hidden.bs.drawer"));
    expect(closeListener).toHaveBeenCalledWith(
      { offcanvas: { open: false, phase: "hidden" } },
      expect.anything()
    );

    emitComponentEvent("update", "offcanvas", { open: false });
    expect(drawerInstance.hide).toHaveBeenCalledTimes(1);
    offComponentEvent("close", "offcanvas", "test-offcanvas");
  });

  it("DropdownButtonContainer mounts BS6 menu bridge and emits select/open", () => {
    const selectListener = vi.fn();
    const openListener = vi.fn();
    onComponentEvent("select", "dd", selectListener, "test-dropdown");
    onComponentEvent("open", "dd", openListener, "test-dropdown");

    const { container } = render(
      <MemoryRouter>
        <DropdownButtonContainer
          name="dd"
          menu={[{ label: "Alpha", value: 1 }]}
        >
          Toggle
        </DropdownButtonContainer>
      </MemoryRouter>
    );
    expect(hoisted.menus.length).toBe(1);
    const trigger = container.querySelector(
      '[data-bs-toggle="menu"]'
    ) as HTMLElement;
    expect(trigger).toBeTruthy();
    trigger.dispatchEvent(new Event("shown.bs.menu"));
    expect(openListener).toHaveBeenCalledWith(
      { dd: { open: true, phase: "shown" } },
      expect.anything()
    );

    fireEvent.click(screen.getByRole("menuitem", { name: "Alpha" }));
    expect(selectListener).toHaveBeenCalledTimes(1);
    expect(selectListener.mock.calls[0][0]).toMatchObject({
      dd: { index: 0, value: 1, label: "Alpha" },
    });

    offComponentEvent("select", "dd", "test-dropdown");
    offComponentEvent("open", "dd", "test-dropdown");
  });

  it("ModalButtonContainer emits update.<target> and click", () => {
    const updateListener = vi.fn();
    const clickListener = vi.fn();
    onComponentEvent("update", "modalTarget", updateListener, "test-modal-btn");
    onComponentEvent("click", "openBtn", clickListener, "test-modal-btn");
    render(
      <MemoryRouter>
        <ModalButtonContainer name="openBtn" target="modalTarget">
          Open
        </ModalButtonContainer>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(updateListener.mock.calls[0][0]).toEqual({
      modalTarget: { open: true },
    });
    expect(clickListener.mock.calls[0][0]).toEqual({
      openBtn: { target: "modalTarget" },
    });
    offComponentEvent("update", "modalTarget", "test-modal-btn");
    offComponentEvent("click", "openBtn", "test-modal-btn");
  });

  it("PanelContainer exposes labels on hover and emits update.<name> on toggle", async () => {
    const updateListener = vi.fn();
    onComponentEvent("update", "panel", updateListener, "test-panel");
    const { container } = render(
      <MemoryRouter>
        <PanelContainer
          name="panel"
          logo="logo.png"
          icon="home"
          width={220}
          menu={[{ label: "Home", to: "/" }]}
        />
      </MemoryRouter>
    );
    const root = container.querySelector(".PanelContainer") as HTMLElement;
    expect(root).toBeTruthy();
    expect(screen.queryByText("Home")).not.toBeInTheDocument();
    fireEvent.mouseEnter(root);
    expect(screen.getByText("Home")).toBeInTheDocument();
    fireEvent.mouseLeave(root);
    await waitFor(() =>
      expect(screen.queryByText("Home")).not.toBeInTheDocument()
    );

    const toggle = container.querySelector(".im-toggle-fixed") as HTMLElement;
    fireEvent.click(toggle);
    expect(updateListener).toHaveBeenCalledWith(
      { panel: { fixed: true } },
      expect.anything()
    );
    offComponentEvent("update", "panel", "test-panel");
  });
});
