import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import resolveRefs from "dbl-utils/resolve-refs";

import {
  JsonRender,
  ScrollBar,
  addComponents,
  coreComponents,
  resetComponents,
} from "../index";

const originalDescriptors = {
  clientWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth"),
  clientHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientHeight"),
  scrollWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollWidth"),
  scrollHeight: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight"),
};

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.classList?.contains("dbl-scrollbar")) return 200;
      if (this.id === "sb-target") return 100;
      if (this.classList?.contains("sb-target-box")) return 100;
      return 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "clientHeight", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.classList?.contains("dbl-scrollbar")) return 200;
      if (this.id === "sb-target-v") return 100;
      return 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.id === "sb-target") return 500;
      if (this.classList?.contains("sb-target-box")) return 500;
      return 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.id === "sb-target-v") return 500;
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

describe("ScrollBar", () => {
  it("hides when there is no overflow by default", () => {
    const { container } = render(
      <ScrollBar contentSize={100} viewportSize={100} value={0} />
    );
    expect(container.querySelector('[role="scrollbar"]')).toBeNull();
  });

  it("renders controlled mode, sizes the spacer and reports scroll changes", async () => {
    const onChange = vi.fn();
    render(
      <ScrollBar
        contentSize={400}
        viewportSize={100}
        value={0}
        onChange={onChange}
        testId="controlled-bar"
        ariaLabel="Test scrollbar"
      />
    );

    const track = screen.getByTestId("controlled-bar");
    expect(track).toHaveAttribute("role", "scrollbar");
    expect(track).toHaveAttribute("aria-orientation", "horizontal");

    await waitFor(() => {
      const spacer = track.querySelector(
        "[data-dbl-scrollbar-spacer]"
      ) as HTMLElement;
      expect(spacer.style.width).toBe("800px");
    });

    track.scrollLeft = 200;
    fireEvent.scroll(track);
    expect(onChange).toHaveBeenCalledWith(expect.closeTo(100, 2));

    fireEvent.keyDown(track, { key: "End" });
    expect(onChange).toHaveBeenLastCalledWith(300);
    fireEvent.keyDown(track, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith(0);
  });

  it("can stay visible without overflow when hideWhenNoOverflow is false", () => {
    render(
      <ScrollBar
        contentSize={100}
        viewportSize={100}
        value={0}
        hideWhenNoOverflow={false}
        testId="always-visible"
      />
    );
    expect(screen.getByTestId("always-visible")).toBeTruthy();
  });

  it("mirrors a native target element in both directions", async () => {
    render(
      <>
        <div id="sb-target" data-testid="sb-target" />
        <ScrollBar target="sb-target" testId="target-bar" />
      </>
    );

    const track = await screen.findByTestId("target-bar");
    const target = screen.getByTestId("sb-target");

    await waitFor(() => {
      const spacer = track.querySelector(
        "[data-dbl-scrollbar-spacer]"
      ) as HTMLElement;
      expect(spacer.style.width).toBe("1000px");
    });

    target.scrollLeft = 250;
    fireEvent.scroll(target);
    await waitFor(() => {
      expect(track.scrollLeft).toBeCloseTo(500, 0);
    });

    track.scrollLeft = 200;
    fireEvent.scroll(track);
    await waitFor(() => {
      expect(target.scrollLeft).toBeCloseTo(100, 0);
    });
  });

  it("renders from a JSON schema with a bound, name-array target", async () => {
    resetComponents();
    addComponents(coreComponents);
    const renderer = new JsonRender({ name: "schemaRoot" });
    const resolved = resolveRefs(
      {
        name: "schemaBar",
        component: "ScrollBar",
        target: ["$props/prefix", "target"],
        ariaLabel: "Schema scrollbar",
      },
      { props: { prefix: "sb" } }
    );
    const node = renderer.buildContent(resolved);
    render(
      <>
        <div id="sb-target" />
        {node}
      </>
    );
    const bar = await screen.findByRole("scrollbar", {
      name: "Schema scrollbar",
    });
    expect(bar).toBeTruthy();
  });

  it("supports vertical orientation with target elements", async () => {
    render(
      <>
        <div id="sb-target-v" />
        <ScrollBar
          target="sb-target-v"
          orientation="vertical"
          testId="vertical-bar"
          style={{ height: "200px" }}
        />
      </>
    );
    const track = await screen.findByTestId("vertical-bar");
    expect(track).toHaveAttribute("aria-orientation", "vertical");
    await waitFor(() => {
      const spacer = track.querySelector(
        "[data-dbl-scrollbar-spacer]"
      ) as HTMLElement;
      expect(spacer.style.height).toBe("1000px");
    });
  });
});
