import React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import {
  addComponents,
  coreComponents,
  emitEvent,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

import TemplateEditor from "../editor";
import TemplateEditorField from "../field";
import {
  editorComponents,
  extractVariableKeysFromHtml,
  extractVariableKeysFromJson,
  formatVariableToken,
  getVariableDelimiters,
  hydrateTemplateHtml,
  normalizeVariables,
  serializeTemplateHtml,
} from "../index";

beforeAll(() => {
  // jsdom lacks layout APIs used by ProseMirror when focusing/scrollIntoView.
  const rects: any = [];
  rects.item = () => null;
  const rect = {
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
    toJSON: () => ({}),
  };
  [Range.prototype, Element.prototype, Text.prototype].forEach((proto: any) => {
    if (typeof proto.getClientRects !== "function") {
      proto.getClientRects = () => rects;
    }
    if (typeof proto.getBoundingClientRect !== "function") {
      proto.getBoundingClientRect = () => rect;
    }
  });
  resetComponents();
  addComponents({ ...coreComponents, ...editorComponents });
});

describe("template editor html utils", () => {
  it("normalizes definition lists and variable delimiters", () => {
    const variables = normalizeVariables([
      "customer",
      { key: "order_id", label: "Pedido" },
      { key: "customer", label: "Duplicado" },
      { key: "", label: "Invalid" },
    ]);
    expect(variables).toEqual([
      { key: "customer", label: "customer" },
      { key: "order_id", label: "Pedido" },
    ]);
    expect(getVariableDelimiters("single")).toEqual(["{", "}"]);
    expect(getVariableDelimiters("double")).toEqual(["{{", "}}"]);
    expect(formatVariableToken("name", ["{{", "}}"])).toBe("{{name}}");
  });

  it("hydrates and serializes variables inside text content only", () => {
    const html =
      '<p data-href="{customer}">Hola {customer}, pedido {order_id}.</p>';
    const hydrated = hydrateTemplateHtml(
      html,
      ["{", "}"],
      normalizeVariables([
        { key: "customer", label: "Cliente" },
        { key: "order_id", label: "Pedido" },
      ])
    );
    expect(hydrated).toContain('data-dbl-variable="customer"');
    expect(hydrated).toContain('data-dbl-variable="order_id"');
    expect(hydrated).toContain('data-href="{customer}"');
    expect(hydrated).toContain("dbl-template-variable");
    const plain = serializeTemplateHtml(hydrated, ["{", "}"]);
    expect(plain).toContain("Hola {customer}, pedido {order_id}.");
    expect(plain).not.toContain("data-dbl-variable");
    expect(plain).not.toContain("dbl-template-variable");
    expect(extractVariableKeysFromHtml(plain, ["{", "}"])).toEqual([
      "customer",
      "order_id",
    ]);
  });

  it("supports double-brace syntax and extracts variable keys from json", () => {
    const html = "<p>Hola {{name}}</p>";
    const hydrated = hydrateTemplateHtml(html, ["{{", "}}"]);
    expect(hydrated).toContain('data-dbl-variable="name"');
    expect(serializeTemplateHtml(hydrated, ["{{", "}}"])).toContain(
      "Hola {{name}}"
    );
    expect(
      extractVariableKeysFromJson({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              { type: "variable", attrs: { key: "name" } },
              { type: "variable", attrs: { key: "name" } },
              { type: "variable", attrs: { key: "order_id" } },
            ],
          },
        ],
      })
    ).toEqual(["name", "order_id"]);
  });
});

describe("TemplateEditor components", () => {
  it("renders TipTap editor with variable chips and field wrapper", async () => {
    render(
      <TemplateEditor
        name="body"
        value="<p>Hola {customer_name}</p>"
        variables={[{ key: "customer_name", label: "Cliente" }]}
      />
    );
    await waitFor(() => {
      expect(document.querySelector(".ProseMirror")).toBeTruthy();
    });
    expect(document.querySelector(".dbl-template-variable")?.textContent).toBe(
      "{customer_name}"
    );
    expect(screen.getByTestId("body-variable-customer_name")).toBeTruthy();
    expect(screen.getByTestId("body-toolbar-bold")).toBeTruthy();
  });

  it("renders TemplateEditorField label, message and editor", async () => {
    render(
      <TemplateEditorField
        name="emailBody"
        label="Email body"
        message="Helpful message"
        value="<p>Hello</p>"
      />
    );
    expect(screen.getByText("Email body")).toBeTruthy();
    expect(screen.getByText("Helpful message")).toBeTruthy();
    await waitFor(() => {
      expect(document.querySelector(".ProseMirror")).toBeTruthy();
    });
  });

  it("inserts variables on click and applies basic HTML formatting", async () => {
    let editor: any = null;
    const onChange = vi.fn();
    const onInsertVariable = vi.fn();
    render(
      <TemplateEditor
        name="formatDemo"
        value="<p>Hello</p>"
        variables={[{ key: "customer", label: "Cliente" }]}
        onChange={onChange}
        onInsertVariable={onInsertVariable}
        onReady={(ready) => {
          editor = ready;
        }}
      />
    );
    await waitFor(() => expect(editor).toBeTruthy());
    fireEvent.click(screen.getByTestId("formatDemo-variable-customer"));
    await waitFor(() => {
      expect(onInsertVariable).toHaveBeenCalledWith({
        key: "customer",
        label: "Cliente",
      });
    });
    expect(onChange.mock.calls.at(-1)?.[0].html).toContain("{customer}");
    expect(onChange.mock.calls.at(-1)?.[0].variables).toContain("customer");

    act(() => {
      editor.commands.selectAll();
      editor.commands.toggleBold();
    });
    await waitFor(() => {
      expect(onChange.mock.calls.at(-1)?.[0].html).toContain("<strong>");
    });
  });

  it("emits upload start/progress/end events and inserts returned media", async () => {
    const onUpload = vi.fn();
    const onProgress = vi.fn();
    render(
      <TemplateEditor
        name="uploadDemo"
        value="<p>Body</p>"
        onUpload={onUpload}
        mediaUploader={async (file, context) => {
          context.onProgress(40);
          onProgress(file.name);
          return { url: "https://cdn.test/logo.png", alt: "Logo" };
        }}
      />
    );
    const input = screen.getByTestId("uploadDemo-media-input");
    const file = new File(["png"], "logo.png", { type: "image/png" });
    fireEvent.change(input, { target: { files: [file] } });
    await waitFor(() => {
      expect(onUpload.mock.calls.at(-1)?.[0].phase).toBe("end");
    });
    const phases = onUpload.mock.calls.map(([detail]) => detail.phase);
    expect(phases).toContain("start");
    expect(phases).toContain("progress");
    expect(onUpload.mock.calls.find(([detail]) => detail.phase === "progress")?.[0].progress).toBe(40);
    expect(onUpload.mock.calls.at(-1)?.[0].url).toBe("https://cdn.test/logo.png");
    expect(onProgress).toHaveBeenCalledWith("logo.png");
    await waitFor(() => {
      expect(
        document.querySelector('.ProseMirror img[src="https://cdn.test/logo.png"]')
      ).toBeTruthy();
    });
  });

  it("applies external update, clear and reset events", async () => {
    render(
      <TemplateEditor
        name="updateDemo"
        value="<p>Inicial</p>"
        default="<p>Default</p>"
      />
    );
    const editor = () => document.querySelector(".ProseMirror") as HTMLElement;
    await waitFor(() => expect(editor()?.textContent).toContain("Inicial"));
    act(() => {
      emitEvent("update.updateDemo", { value: "<p>Externo</p>" });
    });
    await waitFor(() => expect(editor()?.textContent).toContain("Externo"));
    act(() => {
      emitEvent("update.updateDemo", { clear: true });
    });
    await waitFor(() => expect(editor()?.textContent ?? "").toBe(""));
    act(() => {
      emitEvent("update.updateDemo", { reset: true });
    });
    await waitFor(() => expect(editor()?.textContent).toContain("Default"));
  });

  it("validates required field content and emits change/invalid events", async () => {
    let editor: any = null;
    const invalid = vi.fn();
    const change = vi.fn();
    const owner = `editor-field-test-${Math.random()}`;
    onComponentEvent("invalid", "fieldDemo", invalid, owner);
    onComponentEvent("change", "fieldDemo", change, owner);
    const { unmount } = render(
      <TemplateEditorField
        name="fieldDemo"
        label="Body"
        required
        errorMessage="Required template"
        value="<p>Hola</p>"
        onReady={(ready) => {
          editor = ready;
        }}
      />
    );
    await waitFor(() => expect(editor).toBeTruthy());
    act(() => {
      editor.commands.clearContent(true);
    });
    await waitFor(() => {
      expect(invalid).toHaveBeenCalled();
      expect(document.querySelector(".dbl-template-field-error")?.textContent).toBe(
        "Required template"
      );
    });
    expect(invalid.mock.calls[0][0].fieldDemo.value).toBe("<p></p>");
    act(() => {
      editor.commands.insertContent("Hola de nuevo");
    });
    await waitFor(() => {
      expect(change).toHaveBeenCalled();
      expect(document.querySelector(".dbl-template-field-error")).toBeNull();
    });
    expect(change.mock.calls.at(-1)?.[0].fieldDemo.value).toContain("Hola de nuevo");
    act(() => {
      emitEvent("update.fieldDemo", { value: "<p>Externo</p>" });
    });
    await waitFor(() => {
      expect(document.querySelector(".ProseMirror")?.textContent).toContain(
        "Externo"
      );
    });
    unmount();
    offComponentEvent("invalid", "fieldDemo", owner);
    offComponentEvent("change", "fieldDemo", owner);
  });
});
