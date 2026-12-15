import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import {
  JsonRender,
  addComponents,
  resetComponents,
} from "@dblimp/core";

import ScrollContainer from "../scroll-container";

const originalDescriptors = {
  clientWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth"),
  scrollWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollWidth"),
};

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.classList?.contains("dbl-scrollbar")) return 200;
      if (this.classList?.contains("ScrollContainer")) return 200;
      return 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.classList?.contains("ScrollContainer")) return 600;
      return 0;
    },
  });
});

afterAll(() => {
  (Object.keys(originalDescriptors) as Array<keyof typeof originalDescriptors>).forEach(
    (key) => {
      const descriptor = originalDescriptors[key];
      if (descriptor) Object.defineProperty(HTMLElement.prototype, key, descriptor);
      else delete (HTMLElement.prototype as any)[key];
    }
  );
});

beforeEach(() => {
  resetComponents();
  addComponents({ ScrollContainer });
});

describe("bs6 ScrollContainer external scrollbar", () => {
  it("marks the root as programmatic and portals a synced ScrollBar", async () => {
    const { container } = render(
      <>
        <ScrollContainer
          name="ext"
          scrollBarMode="external"
          scrollBarTarget="#bar-slot"
          scrollBarOrientation="horizontal"
        >
          <div>Arbitrary content</div>
        </ScrollContainer>
        <div id="bar-slot" data-testid="bar-slot" />
      </>
    );

    const root = container.querySelector(".ScrollContainer") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.className).toContain("dbl-scrollbar-external");
    expect(root.className).toContain("dbl-scrollbar-external-x");

    const slot = screen.getByTestId("bar-slot");
    const bar = await waitFor(
      () => within(slot).getByRole("scrollbar") as HTMLElement
    );
    expect(bar).toBeTruthy();
    expect(bar.getAttribute("aria-controls")).toBe("ext");
    expect(root.querySelector('[role="scrollbar"]')).toBeNull();

    root.scrollLeft = 150;
    fireEvent.scroll(root);
    await waitFor(() => {
      expect(bar.scrollLeft).toBeGreaterThan(0);
    });
  });

  it("works when configured from a JSON schema", async () => {
    const renderer = new JsonRender({ name: "schemaRoot" });
    const node = renderer.buildContent({
      name: "root",
      content: {
        viewport: {
          name: "schema-ext",
          component: "ScrollContainer",
          scrollBarMode: "external",
          scrollBarTarget: "schema-bar-slot",
          classes: "overflow-auto",
          content: "Schema content",
        },
        slot: {
          name: "schema-bar-slot-wrapper",
          tag: "div",
          _props: { id: "schema-bar-slot" },
        },
      },
    });
    render(<>{node}</>);

    const slot = document.getElementById("schema-bar-slot") as HTMLElement;
    expect(slot).toBeTruthy();
    const bar = await waitFor(
      () => within(slot).getByRole("scrollbar") as HTMLElement
    );
    expect(bar).toBeTruthy();
  });

  it("supports the native mode without portal", () => {
    const { container } = render(
      <ScrollContainer name="native-scroll">
        <div>Native content</div>
      </ScrollContainer>
    );
    const root = container.querySelector(".ScrollContainer") as HTMLElement;
    expect(root.className).not.toContain("dbl-scrollbar-external");
    expect(root.className).toContain("dbl-scroll-smooth");
    expect(container.querySelector('[role="scrollbar"]')).toBeNull();
  });

  it("allows disabling smooth scrolling with scrollBehavior='auto'", () => {
    const { container } = render(
      <ScrollContainer name="auto-scroll" scrollBehavior="auto">
        <div>Content</div>
      </ScrollContainer>
    );
    const root = container.querySelector(".ScrollContainer") as HTMLElement;
    expect(root.className).not.toContain("dbl-scroll-smooth");
  });
});
