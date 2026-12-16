import { vi } from "vitest";
import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { addComponents, resetComponents } from "@dblimp/core";

vi.mock("bootstrap/js/dist/dialog.js", () => ({
  default: class {
    show() {}
    hide() {}
    dispose() {}
  },
}));
vi.mock("bootstrap/js/dist/drawer.js", () => ({
  default: class {
    show() {}
    hide() {}
    dispose() {}
  },
}));
vi.mock("bootstrap/js/dist/menu.js", () => ({
  default: class {
    show() {}
    hide() {}
    dispose() {}
  },
}));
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
  CardContainer,
  Container,
  DropdownButtonContainer,
  DropdownContainer,
  FooterContainer,
  GridContainer,
  ModalButtonContainer,
  ModalContainer,
  OffcanvasContainer,
  PanelContainer,
  ScrollContainer,
  SlideContainer,
  TabsContainer,
  bs6Containers,
} from "../index";

beforeEach(() => {
  resetComponents();
  addComponents({ ...bs6Containers, Action });
});

describe("bs6 containers render smoke", () => {
  const cases: Array<[string, React.ComponentType<any>, any, React.ReactNode]> = [
    [
      "AlertContainer",
      AlertContainer,
      { name: "alert", label: "Info", content: "Body", icon: "check" },
      null,
    ],
    ["CardContainer", CardContainer, { name: "card" }, <div>Card</div>],
    ["Container", Container, { name: "container" }, <div>Content</div>],
    ["ModalContainer", ModalContainer, { name: "modal" }, <div>Modal</div>],
    [
      "OffcanvasContainer",
      OffcanvasContainer,
      { name: "offcanvas", label: "Drawer" },
      <div>Body</div>,
    ],
    ["PanelContainer", PanelContainer, { name: "panel", logo: "logo.png" }, null],
    ["GridContainer", GridContainer, { name: "grid" }, <div>Col</div>],
    [
      "TabsContainer",
      TabsContainer,
      {
        name: "tabs",
        tabs: [{ label: "One", eventKey: "one", content: "First" }],
      },
      null,
    ],
    ["ScrollContainer", ScrollContainer, { name: "scroll" }, <div>Scroll</div>],
    ["SlideContainer", SlideContainer, { name: "slide" }, <div>Slide</div>],
    ["FooterContainer", FooterContainer, { name: "footer" }, <div>Footer</div>],
    [
      "ModalButtonContainer",
      ModalButtonContainer,
      { name: "modalBtn", target: "modal" },
      "Open",
    ],
    [
      "DropdownButtonContainer",
      DropdownButtonContainer,
      { name: "dropdownBtn", menu: [{ label: "Item" }] },
      "Menu",
    ],
    [
      "DropdownContainer",
      DropdownContainer,
      { name: "dropdown", label: "Open", menu: [{ label: "Item" }] },
      null,
    ],
  ];

  test.each(cases)("renders %s", (_label, Comp, props, children) => {
    expect(() =>
      render(
        <MemoryRouter>
          <Comp {...props}>{children}</Comp>
        </MemoryRouter>
      )
    ).not.toThrow();
  });
});

describe("bs6 CSS-first layout and slots", () => {
  it("renders Container children immediately with a query container root", () => {
    const { container } = render(
      <Container name="main">
        <span>hello</span>
      </Container>
    );
    expect(screen.getByText("hello")).toBeInTheDocument();
    const root = container.querySelector(".Container") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.className).toContain("dbl-container");
    const rootStyle = root.getAttribute("style") ?? "";
    expect(rootStyle).toContain("inline-size");
    expect(rootStyle).toContain("dbl-main");
  });

  it("compiles responsive styles into @container rules scoped to the instance", () => {
    const { container } = render(
      <Container
        name="resp"
        responsive={{
          xs: { padding: 8 },
          md: { padding: 16 },
        }}
      >
        <span>child</span>
      </Container>
    );
    const style = container.querySelector(
      'style[data-dbl-responsive="resp"]'
    ) as HTMLStyleElement;
    expect(style).toBeTruthy();
    expect(style.textContent).toContain(
      '@container (width >= 768px)'
    );
    expect(style.textContent).toContain("padding:16px");
    expect(style.textContent).toContain('[data-dbl-slot]');
  });

  it("GridContainer wraps children into columns", () => {
    const { container } = render(
      <GridContainer name="grid" rowClasses="row" colClasses="col-md-6">
        <span>one</span>
        <span>two</span>
      </GridContainer>
    );
    const cols = container.querySelectorAll("[data-dbl-col]");
    expect(cols.length).toBe(2);
    expect(cols[0].className).toContain("col-md-6");
    expect(container.querySelector(".row")).toBeTruthy();
  });

  it("CardContainer routes children to header/body/footer", () => {
    const { container } = render(
      <CardContainer name="card">
        <div container="header">Header</div>
        <div>Body</div>
        <div container="footer">Footer</div>
      </CardContainer>
    );
    expect(container.querySelector(".card-header")?.textContent).toContain(
      "Header"
    );
    expect(container.querySelector(".card-body")?.textContent).toContain(
      "Body"
    );
    expect(container.querySelector(".card-footer")?.textContent).toContain(
      "Footer"
    );
  });

  it("OffcanvasContainer renders BS6 drawer markup and slots", () => {
    const { container } = render(
      <MemoryRouter>
        <OffcanvasContainer name="drawer" label="Title" position="end">
          <div container="body">Drawer body</div>
          <div container="footer">Drawer footer</div>
        </OffcanvasContainer>
      </MemoryRouter>
    );
    const dialog = container.querySelector(
      'dialog[data-dbl-dialog="drawer"]'
    ) as HTMLElement;
    expect(dialog).toBeTruthy();
    expect(dialog.className).toContain("drawer");
    expect(dialog.className).toContain("drawer-end");
    expect(container.querySelector(".drawer-header .drawer-title")?.textContent).toBe(
      "Title"
    );
    expect(container.querySelector(".drawer-body")?.textContent).toContain(
      "Drawer body"
    );
    expect(container.querySelector(".drawer-footer")?.textContent).toContain(
      "Drawer footer"
    );
  });
});
