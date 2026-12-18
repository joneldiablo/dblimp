import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { ScrollBar, ScrollContainer } from "../index";

const originalDescriptors = {
  clientWidth: Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    "clientWidth"
  ),
  scrollWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollWidth"),
};

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.classList?.contains("dbl-scrollbar")) return 200;
      if (this.id === "ctrl-container") return 100;
      return 0;
    },
  });
  Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
    configurable: true,
    get(this: HTMLElement) {
      if (this.id === "ctrl-container") return 500;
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

describe("ScrollBar controlling a transform ScrollContainer", () => {
  it("moves the ScrollContainer via translate without using scrollLeft", async () => {
    const { container } = render(
      <>
        <ScrollContainer name="ctrl" scrollBarMode="none">
          <div data-testid="ctrl-content" style={{ width: 500 }} />
        </ScrollContainer>
        <ScrollBar target="ctrl" testId="ctrl-bar" />
      </>
    );

    const content = container.querySelector("#ctrl-container") as HTMLElement;
    expect(content).toBeTruthy();
    expect(content.style.transform).toContain("translate(0px)");

    const bar = await screen.findByTestId("ctrl-bar");
    await waitFor(() => {
      const spacer = bar.querySelector(
        "[data-dbl-scrollbar-spacer]"
      ) as HTMLElement;
      expect(spacer.style.width).toBe("1000px");
    });

    bar.scrollLeft = 200;
    fireEvent.scroll(bar);

    await waitFor(() => {
      expect(content.style.transform).toContain("translate(-100px)");
    });
    expect(content.scrollLeft).toBe(0);
    expect(bar.getAttribute("aria-valuenow")).toBe("100");

    // Programmatic update events stay in sync with the detached bar track.
    const { emitEvent } = await import("../index");
    emitEvent("update.ctrl", { percentage: 0.5 });
    await waitFor(() => {
      expect(content.style.transform).toContain("translate(-200px)");
    });
  });
});
