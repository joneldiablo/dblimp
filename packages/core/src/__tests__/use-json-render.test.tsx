import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useJsonRender } from "../hooks/use-json-render";
import type { ComponentProps } from "../component";

function Harness(props: ComponentProps & { label?: string }) {
  return (
    <>
      {useJsonRender(props, {
        view: {
          name: "greeting",
          component: "Component",
          tag: "span",
          content: "Hello",
        },
      })}
    </>
  );
}

describe("useJsonRender", () => {
  it("renders a schema view from a functional component", () => {
    render(<Harness name="greeter" />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
