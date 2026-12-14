import React from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import JsonRender from "../json-render";
import Component from "../component";
import { addComponent, resetComponents } from "../component-registry";

class DemoWidget extends Component {
  static jsClass = "DemoWidget";
  protected content() {
    return <strong data-testid="demo">{this.props.children}</strong>;
  }
}

describe("JsonRender missing component feedback", () => {
  beforeEach(() => {
    resetComponents();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders a visible dev placeholder for unregistered components", () => {
    const renderer = new JsonRender({ name: "demo" });
    const node = renderer.buildContent({
      name: "missing",
      component: "NotRegistered",
    });

    render(<>{node}</>);
    expect(screen.getByText("Missing component: NotRegistered")).toBeInTheDocument();
    expect(console.error).toHaveBeenCalled();
  });

  it("renders registered components through buildContent", () => {
    addComponent(DemoWidget as any, "DemoWidget");
    const renderer = new JsonRender({ name: "demo" });
    const node = renderer.buildContent({
      name: "ok",
      component: "DemoWidget",
      content: "ready",
    });

    render(<>{node}</>);
    expect(screen.getByTestId("demo")).toHaveTextContent("ready");
  });
});
