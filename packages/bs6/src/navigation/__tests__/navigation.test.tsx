import { vi } from "vitest";
import React from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  addComponents,
  coreComponents,
  emitComponentEvent,
  emitEvent,
  offComponentEvent,
  onComponentEvent,
} from "@dblimp/core";
import { icomoonComponents } from "@dblimp/icomoon";

vi.mock("bootstrap/js/dist/collapse.js", () => {
  class MockCollapse {
    static instances = new Map<Element, MockCollapse>();
    element: Element;
    shown = false;

    static getInstance(element: Element) {
      return MockCollapse.instances.get(element) ?? null;
    }

    static getOrCreateInstance(element: Element) {
      return (
        MockCollapse.getInstance(element) ??
        new MockCollapse(element)
      );
    }

    constructor(element: Element) {
      this.element = element;
      MockCollapse.instances.set(element, this);
    }

    show() {
      if (!this.shown) {
        this.shown = true;
        this.element.classList.add("show");
        this.element.dispatchEvent(new Event("shown.bs.collapse"));
      }
      return Promise.resolve();
    }

    hide() {
      if (this.shown) {
        this.shown = false;
        this.element.classList.remove("show");
        this.element.dispatchEvent(new Event("hidden.bs.collapse"));
      }
      return Promise.resolve();
    }

    toggle() {
      return this.shown ? this.hide() : this.show();
    }

    dispose() {
      MockCollapse.instances.delete(this.element);
      this.element.classList.remove("show");
    }
  }
  return { default: MockCollapse };
});

import {
  BrandNavigation,
  CardListNavigation,
  CardsNavigation,
  CardNavigation,
  CardPanelNavigation,
  HeaderNavigation,
  MenuItem,
  Navbar,
  Navigation,
  SideNavigation,
  bs6Navigation,
  default as defaultNavigation,
} from "../index";

beforeAll(() => {
  addComponents({
    ...coreComponents,
    ...icomoonComponents,
    ...bs6Navigation,
  });
});

type Cleanup = () => void;
const cleanups: Cleanup[] = [];

const subscribe = (
  event: string,
  name: string,
  callback: (payload: any) => void
): void => {
  const owner = `test-${Math.random().toString(36).slice(2)}`;
  onComponentEvent(event, name, callback, owner);
  cleanups.push(() => offComponentEvent(event, name, owner));
};

afterEach(() => {
  cleanup();
  cleanups.splice(0).forEach((fn) => fn());
  cleanup();
});

describe("navigation registration and contracts", () => {
  const components = {
    BrandNavigation,
    CardListNavigation,
    CardsNavigation,
    CardNavigation,
    CardPanelNavigation,
    HeaderNavigation,
    MenuItem,
    Navbar,
    Navigation,
    SideNavigation,
  } as const;

  test("exports named components and default map", () => {
    expect(defaultNavigation).toBe(bs6Navigation);
    expect(Object.keys(bs6Navigation).sort()).toEqual(
      Object.keys(components).sort()
    );
    Object.entries(components).forEach(([name, component]) => {
      expect((bs6Navigation as any)[name]).toBe(component);
    });
  });

  test.each(Object.keys(components))(
    "%s declares template, dependencies, events and styleContract",
    (name) => {
      const component = (components as any)[name];
      expect(component.template?.view).toBeDefined();
      expect(component.dependencies).toBeTypeOf("object");
      expect(component.events).toBeTypeOf("object");
      expect(Object.keys(component.events).length).toBeGreaterThan(0);
      expect(component.styleContract).toBeDefined();
      expect(component.styleContract.container).toBe("inline-size");
      expect(component.styleContract.breakpoints).toEqual({
        xs: 0,
        sm: 576,
        md: 768,
        lg: 1024,
        xl: 1280,
        "2xl": 1536,
      });
      expect(component.styleContract.slots.length).toBeGreaterThan(0);
      Object.keys(component.styleContract.tokens).forEach((token) => {
        expect(token.startsWith("--dbl-") || token.startsWith("--")).toBe(true);
      });
    }
  );

  test.each(Object.keys(components))(
    "%s template component references are declared in static dependencies",
    (name) => {
      const component = (components as any)[name];
      const refs = new Set<string>();
      const visit = (node: any): void => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(visit);
          return;
        }
        if (typeof node.component === "string") refs.add(node.component);
        Object.values(node).forEach(visit);
      };
      visit(component.template);
      refs.delete("Component");
      refs.forEach((ref) => {
        expect(component.dependencies[ref], `${name} -> ${ref}`).toBeDefined();
      });
    }
  );
});

describe("Navigation", () => {
  const menu = [
    { name: "home", label: "Home", path: "/", icon: "house" },
    {
      name: "parent",
      label: "Parent",
      path: "/child",
      icon: "folder",
      menu: [{ name: "child", label: "Child", path: "/child", icon: "circle" }],
    },
  ];

  test("renders collapsed navigation and floating labels safely", () => {
    expect(() =>
      render(
        <MemoryRouter initialEntries={["/"]}>
          <Navigation
            name="collapsed"
            menu={menu}
            location={{ pathname: "/" }}
            open={false}
          />
        </MemoryRouter>
      )
    ).not.toThrow();
  });

  test("renders nested menu and emits select event", () => {
    const selected = vi.fn();
    subscribe("select", "nav", selected);

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <Navigation
          name="nav"
          menu={menu}
          location={{ pathname: "/" }}
          toggle="toggleNav"
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Home", { selector: "span.label" })).toBeInTheDocument();
    expect(screen.getByText("Parent", { selector: "span.label" })).toBeInTheDocument();
    const nav = container.querySelector("nav") as HTMLElement;
    expect(nav).toBeTruthy();
    expect(nav.getAttribute("style") ?? "").toContain("inline-size");

    fireEvent.click(screen.getByText("Home", { selector: "span.label" }));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      nav: { name: "home", path: "/" },
    });
  });

  test("toggles submenus through the bootstrap 6 collapse bridge", () => {
    const opened = vi.fn();
    const closed = vi.fn();
    subscribe("open", "subnav", opened);
    subscribe("close", "subnav", closed);

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <Navigation name="subnav" menu={menu} location={{ pathname: "/" }} />
      </MemoryRouter>
    );

    const caret = container.querySelector(".caret-icon") as HTMLElement;
    expect(caret).toBeTruthy();
    const collapseEl = container.querySelector("#parent-collapse") as HTMLElement;
    expect(collapseEl).toBeTruthy();
    expect(collapseEl.classList.contains("show")).toBe(false);

    fireEvent.click(caret);
    expect(collapseEl.classList.contains("show")).toBe(true);
    expect(opened).toHaveBeenCalledTimes(1);
    expect(opened.mock.calls[0][0]).toMatchObject({
      subnav: { open: true, item: "parent" },
    });

    const caretAfter = container.querySelector(".caret-icon") as HTMLElement;
    fireEvent.click(caretAfter);
    expect(collapseEl.classList.contains("show")).toBe(false);
    expect(closed).toHaveBeenCalledTimes(1);
    expect(closed.mock.calls[0][0]).toMatchObject({
      subnav: { open: false, item: "parent" },
    });
  });

  test("responds to toggle event channel and cleans subscriptions on unmount", () => {
    const closed = vi.fn();
    subscribe("close", "toggleNavTest", closed);
    const { container, unmount } = render(
      <MemoryRouter>
        <Navigation
          name="toggleNavTest"
          menu={menu}
          location={{ pathname: "/" }}
          toggle="toggleSidebar"
        />
      </MemoryRouter>
    );
    expect(container.querySelector(".label-collapsed")).toBeNull();
    act(() => {
      emitEvent("toggleSidebar.toggleNavTest", {});
    });
    expect(closed).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".label-collapsed")).toBeTruthy();

    unmount();
    act(() => {
      emitEvent("toggleSidebar.toggleNavTest", {});
    });
    expect(closed).toHaveBeenCalledTimes(1);
  });
});

describe("Brand and Header navigation", () => {
  test("BrandNavigation renders logo, slogan and menu", () => {
    const { container } = render(
      <MemoryRouter>
        <BrandNavigation
          name="brand"
          brandName="MyBrand"
          logoSrc="logo.png"
          path="/home"
          slogan="My slogan"
          menu={[{ name: "home", label: "Home", path: "/" }]}
        />
      </MemoryRouter>
    );
    const img = screen.getByRole("img") as HTMLImageElement;
    expect(img).toHaveAttribute("src", "logo.png");
    expect(screen.getByText("MyBrand")).toBeInTheDocument();
    expect(screen.getByText("My slogan")).toBeInTheDocument();
    expect(container.querySelector("nav")).toBeTruthy();
  });

  test("HeaderNavigation uses a header element", () => {
    const { container } = render(
      <MemoryRouter>
        <HeaderNavigation
          name="header"
          menu={[{ name: "home", label: "Home", path: "/" }]}
        />
      </MemoryRouter>
    );
    expect(container.querySelector("header")).toBeTruthy();
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});

describe("Card list and cards navigation", () => {
  const menu = [
    { name: "profile", label: "Profile", path: "/profile", icon: "user" },
    { name: "plain", label: "Plain entry", icon: "circle" },
  ];

  test("CardListNavigation switches list/cards and emits select", async () => {
    const selected = vi.fn();
    subscribe("select", "cl", selected);
    const { container, rerender } = render(
      <MemoryRouter>
        <CardListNavigation name="cl" menu={menu} />
      </MemoryRouter>
    );
    expect(container.querySelector(".list-group")).toBeTruthy();
    expect(screen.getByText("Profile")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Profile"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      cl: { name: "profile", path: "/profile" },
    });

    rerender(
      <MemoryRouter>
        <CardListNavigation name="cl" menu={menu} viewType="cards" />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(container.querySelector(".card")).toBeTruthy();
    });
  });

  test("CardsNavigation renders bs6 container-query columns and emits select", () => {
    const selected = vi.fn();
    subscribe("select", "cards", selected);
    const { container } = render(
      <MemoryRouter>
        <CardsNavigation name="cards" menu={menu} />
      </MemoryRouter>
    );
    expect(
      container.querySelector('[class*="sm:col-6"]')
    ).toBeTruthy();
    expect(screen.getByText("Profile")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Profile"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      cards: { name: "profile", path: "/profile" },
    });
  });

  test("CardNavigation renders schema cards and emits select", async () => {
    const selected = vi.fn();
    subscribe("select", "cnav", selected);
    const { container } = render(
      <MemoryRouter>
        <CardNavigation
          name="cnav"
          location={{ pathname: "/" }}
          menu={[
            {
              name: "docs",
              label: "Documentation",
              to: "/docs",
              icon: "book",
              background: "bg.png",
            },
          ]}
        />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText("Documentation")).toBeInTheDocument();
    });
    const card = container.querySelector(".card-navigation-item") as HTMLElement;
    expect(card).toBeTruthy();
    fireEvent.click(screen.getByText("Documentation"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      cnav: { name: "docs", to: "/docs" },
    });
  });
});

describe("CardPanelNavigation", () => {
  test("switches cards/route panels and reacts to global location event", async () => {
    const changes = vi.fn();
    subscribe("change", "cpn", changes);
    const menu = [{ name: "intro", label: "Introduction", path: "/docs/intro" }];
    const { container, rerender, unmount } = render(
      <MemoryRouter initialEntries={["/docs"]}>
        <CardPanelNavigation
          name="cpn"
          basePath="/docs"
          location={{ pathname: "/docs" }}
          menu={menu}
        >
          <span>Panel child</span>
        </CardPanelNavigation>
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText("Introduction")).toBeInTheDocument();
    });
    expect(screen.queryByText("Panel child")).toBeNull();

    rerender(
      <MemoryRouter initialEntries={["/docs"]}>
        <CardPanelNavigation
          name="cpn"
          basePath="/docs"
          location={{ pathname: "/docs/intro" }}
          menu={menu}
        >
          <span>Panel child</span>
        </CardPanelNavigation>
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(screen.getByText("Panel child")).toBeInTheDocument();
    });
    expect(
      container.querySelector(".cpn-list-nav")?.className
    ).toContain("d-none");
    expect(changes).toHaveBeenCalled();

    changes.mockClear();
    act(() => {
      emitEvent("location", { pathname: "/docs/other" });
    });
    await waitFor(() => {
      expect(changes).toHaveBeenCalled();
    });
    expect(changes.mock.calls[0][0]).toMatchObject({
      cpn: { pathname: "/docs/other", basePath: "/docs" },
    });

    unmount();
    changes.mockClear();
    act(() => {
      emitEvent("location", { pathname: "/docs/third" });
    });
    expect(changes).not.toHaveBeenCalled();
  });
});

describe("Navbar", () => {
  test("renders logo, menu and toggles collapse through bootstrap 6 bridge", () => {
    const opened = vi.fn();
    const selected = vi.fn();
    subscribe("open", "topbar", opened);
    subscribe("select", "topbar", selected);
    const { container } = render(
      <MemoryRouter>
        <Navbar
          name="topbar"
          logo="logo.png"
          site={<span>Site</span>}
          menu={{
            home: { path: "/", label: "Home" },
            about: { path: "/about", label: "About" },
          }}
        />
      </MemoryRouter>
    );

    const img = screen.getByRole("img") as HTMLImageElement;
    expect(img).toHaveAttribute("src", "logo.png");
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(container.querySelector(".navbar")).toBeTruthy();

    const toggler = container.querySelector(
      ".navbar-toggler"
    ) as HTMLElement;
    const collapse = container.querySelector(".navbar-collapse") as HTMLElement;
    fireEvent.click(toggler);
    expect(collapse.classList.contains("show")).toBe(true);
    expect(toggler.getAttribute("aria-expanded")).toBe("true");
    expect(opened).toHaveBeenCalledTimes(1);
    expect(opened.mock.calls[0][0]).toMatchObject({
      topbar: { open: true },
    });

    fireEvent.click(screen.getByText("Home"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      topbar: { href: "/", label: "Home" },
    });
  });

  test("renders with default name when name prop is omitted", () => {
    expect(() =>
      render(
        <MemoryRouter>
          <Navbar
            menu={{
              home: { path: "/", label: "Home" },
            }}
          />
        </MemoryRouter>
      )
    ).not.toThrow();
  });

  test("supports centered logo layout with bs6 expand class", () => {
    const { container } = render(
      <MemoryRouter>
        <Navbar
          name="centered"
          centeredLogo
          expand="lg"
          logo="logo.png"
          menuLeft={{ a: { path: "/a", label: "A" } }}
          menuRight={{ b: { path: "/b", label: "B" } }}
        />
      </MemoryRouter>
    );
    expect(container.querySelector(".lg\\:navbar-expand")).toBeTruthy();
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });
});

describe("SideNavigation and MenuItem", () => {
  test("SideNavigation renders with default props", () => {
    expect(() =>
      render(
        <MemoryRouter>
          <SideNavigation
            menu={[{ path: "/", label: "Home", icon: "house" }]}
          />
        </MemoryRouter>
      )
    ).not.toThrow();
  });

  test("SideNavigation toggles stick mode and emits events", () => {
    const changed = vi.fn();
    const selected = vi.fn();
    subscribe("change", "side", changed);
    subscribe("select", "side", selected);
    const { container } = render(
      <MemoryRouter>
        <SideNavigation
          name="side"
          menu={[{ path: "/", label: "Home", icon: "house" }]}
        />
      </MemoryRouter>
    );
    const list = screen.getByRole("list");
    const wrapper = list.parentElement as HTMLElement;
    expect(wrapper.className).not.toContain("stick");
    const arrow = container.querySelector(
      ".wrap-collapse-arrow"
    ) as HTMLElement;
    fireEvent.click(arrow);
    expect(wrapper.className).toContain("stick");
    expect(changed).toHaveBeenCalled();
    expect(changed.mock.calls[0][0]).toMatchObject({
      side: { stick: true, icon: "thumb-tack" },
    });

    fireEvent.click(screen.getByText("Home"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      side: { path: "/" },
    });
  });

  test("MenuItem renders schema link/badge and emits select", () => {
    const selected = vi.fn();
    subscribe("select", "mi", selected);
    const { container } = render(
      <MemoryRouter>
        <MenuItem
          name="mi"
          label="Profile"
          icon="user"
          to="/profile"
          badge={3}
        />
      </MemoryRouter>
    );
    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(container.querySelector(".MenuItem")).toBeTruthy();
    fireEvent.click(screen.getByText("Profile"));
    expect(selected).toHaveBeenCalled();
    expect(selected.mock.calls[0][0]).toMatchObject({
      mi: { name: "mi", to: "/profile" },
    });
  });

  test("MenuItem supports href links through schema mutation", () => {
    const { container } = render(
      <MemoryRouter>
        <MenuItem name="ext" label="External" href="https://example.com" />
      </MemoryRouter>
    );
    const link = container.querySelector("a") as HTMLAnchorElement;
    expect(link).toBeTruthy();
    expect(link.getAttribute("href")).toBe("https://example.com");
    expect(link.getAttribute("target")).toBe("_blank");
  });
});

// Keep emitComponentEvent imported reference exercised for envelope sanity.
test("core emitComponentEvent envelope remains compatible", () => {
  const received = vi.fn();
  const owner = "envelope-check";
  onComponentEvent("select", "probe", received, owner);
  emitComponentEvent("select", "probe", { name: "x" });
  expect(received.mock.calls[0][0]).toEqual({ probe: { name: "x" } });
  offComponentEvent("select", "probe", owner);
});
