import { vi } from "vitest";
import React from "react";
import { describe, expect, it } from "vitest";
import { collectSchemaComponents } from "@dblimp/core";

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
vi.mock("@splidejs/react-splide", () => ({
  Splide: ({ children }: any) => <div>{children}</div>,
  SplideSlide: ({ children }: any) => <div>{children}</div>,
  SplideTrack: ({ children }: any) => <div>{children}</div>,
}));

import Action from "../../actions/action";
import bs6Containers, {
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
  bs6Containers as namedContainers,
} from "../index";

const EXPECTED_CONTAINERS = [
  "AlertContainer",
  "CardContainer",
  "Container",
  "ModalContainer",
  "OffcanvasContainer",
  "PanelContainer",
  "GridContainer",
  "TabsContainer",
  "ScrollContainer",
  "SlideContainer",
  "FooterContainer",
  "ModalButtonContainer",
  "DropdownButtonContainer",
  "DropdownContainer",
];

const ALL_COMPONENTS: Array<[string, any]> = [
  ["Action", Action],
  ["AlertContainer", AlertContainer],
  ["CardContainer", CardContainer],
  ["Container", Container],
  ["ModalContainer", ModalContainer],
  ["OffcanvasContainer", OffcanvasContainer],
  ["PanelContainer", PanelContainer],
  ["GridContainer", GridContainer],
  ["TabsContainer", TabsContainer],
  ["ScrollContainer", ScrollContainer],
  ["SlideContainer", SlideContainer],
  ["FooterContainer", FooterContainer],
  ["ModalButtonContainer", ModalButtonContainer],
  ["DropdownButtonContainer", DropdownButtonContainer],
  ["DropdownContainer", DropdownContainer],
];

describe("bs6 containers public surface", () => {
  it("exports the bs5-compatible container map without Action", () => {
    expect(Object.keys(namedContainers).sort()).toEqual(
      [...EXPECTED_CONTAINERS].sort()
    );
    expect(namedContainers).toBe(bs6Containers);
    expect((namedContainers as Record<string, unknown>).Action).toBeUndefined();
    expect(bs6Containers.Action).toBeUndefined();
  });

  it("every container has a schema template, styleContract and dependencies", () => {
    ALL_COMPONENTS.forEach(([name, Comp]) => {
      expect(Comp.template, `${name} template`).toBeTruthy();
      expect(Comp.template.view, `${name} template.view`).toBeTruthy();
      expect(Comp.styleContract, `${name} styleContract`).toBeTruthy();
      expect(Array.isArray(Comp.styleContract.slots)).toBe(true);
      expect(Comp.styleContract.slots.length).toBeGreaterThan(0);
      Object.keys(Comp.styleContract.tokens).forEach((token) => {
        expect(token.startsWith("--"), `${name} token ${token}`).toBe(true);
      });
      expect(Comp.dependencies, `${name} dependencies`).toBeTypeOf("object");
    });
  });

  it("declares static dependencies for every component referenced in its template", () => {
    ALL_COMPONENTS.forEach(([name, Comp]) => {
      const refs = collectSchemaComponents(Comp.template.view);
      refs.forEach((ref) => {
        expect(
          Comp.dependencies?.[ref.component],
          `${name} must declare dependency "${ref.component}"`
        ).toBeTruthy();
      });
    });
  });

  it("declares event metadata for business events", () => {
    expect(Action.events?.click).toBeTruthy();
    expect(AlertContainer.events?.close).toBeTruthy();
    expect(ModalContainer.events?.open).toBeTruthy();
    expect(ModalContainer.events?.close).toBeTruthy();
    expect(ModalContainer.events?.cancel).toBeTruthy();
    expect(OffcanvasContainer.events?.open).toBeTruthy();
    expect(OffcanvasContainer.events?.close).toBeTruthy();
    expect(OffcanvasContainer.events?.cancel).toBeTruthy();
    expect(TabsContainer.events?.select).toBeTruthy();
    expect(DropdownButtonContainer.events?.select).toBeTruthy();
    expect(DropdownContainer.events?.select).toBeTruthy();
    expect(PanelContainer.events?.update).toBeTruthy();
    expect(ModalButtonContainer.events?.click).toBeTruthy();
  });

  it("uses Bootstrap 6 alpha 2 breakpoints in style contracts", () => {
    const contract = Container.styleContract;
    expect(contract.breakpoints).toMatchObject({
      xs: 0,
      sm: 576,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    });
  });
});
