import React, { createRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import {
  addComponents,
  collectSchemaComponents,
  emitEvent,
  onComponentEvent,
  offComponentEvent,
} from "@dblimp/core";

import bs6Fields, {
  AutocompleteField,
  CheckboxField,
  DateRangeField,
  DropFileField,
  Field,
  FileButtonField,
  FileField,
  GroupField,
  HiddenField,
  JsonEditorField,
  NewPasswordField,
  NoWrapField,
  PaginationField,
  RadioField,
  RangeField,
  SelectField,
  SwitchField,
  TextareaField,
  bs6Fields as fieldsMap,
  checkbox,
  hidden,
  radio,
  select,
} from "../index";

beforeAll(() => {
  addComponents(bs6Fields);
});

const listen = (
  event: string,
  name: string,
  callback: (payload: any) => void
) => {
  const owner = `test-${event}-${name}-${Math.random()}`;
  onComponentEvent(event, name, (payload) => callback(payload), owner);
  return () => offComponentEvent(event, name, owner);
};

describe("bs6Fields registry", () => {
  it("exports all components, aliases and map entries", () => {
    expect(bs6Fields).toBe(fieldsMap);
    const names = [
      "AutocompleteField",
      "CheckboxField",
      "DateRangeField",
      "DropFileField",
      "Field",
      "FileButtonField",
      "FileField",
      "GroupField",
      "HiddenField",
      "JsonEditorField",
      "NewPasswordField",
      "NoWrapField",
      "PaginationField",
      "RadioField",
      "RangeField",
      "SelectField",
      "SwitchField",
      "TextareaField",
      "checkbox",
      "radio",
      "select",
      "hidden",
    ];
    names.forEach((name) => expect(bs6Fields[name]).toBeTruthy());
    expect(bs6Fields.SelectField).toBe(SelectField);
    expect(bs6Fields.select).toBe(SelectField);
    expect(select).toBe(SelectField);
    expect(bs6Fields.CheckboxField).toBe(CheckboxField);
    expect(bs6Fields.checkbox).toBe(CheckboxField);
    expect(checkbox).toBe(CheckboxField);
    expect(bs6Fields.RadioField).toBe(RadioField);
    expect(bs6Fields.radio).toBe(RadioField);
    expect(radio).toBe(RadioField);
    expect(bs6Fields.HiddenField).toBe(HiddenField);
    expect(bs6Fields.hidden).toBe(HiddenField);
    expect(hidden).toBe(HiddenField);
    expect(bs6Fields.GroupField).toBe(GroupField);
    expect(bs6Fields.Group).toBeUndefined();
    expect(bs6Fields.CardGroup).toBeUndefined();
    expect(bs6Fields.GridGroup).toBeUndefined();
  });

  it("declares schema templates, dependencies, events and style contracts", () => {
    const classes = [
      AutocompleteField,
      CheckboxField,
      DateRangeField,
      DropFileField,
      Field,
      FileButtonField,
      FileField,
      GroupField,
      HiddenField,
      JsonEditorField,
      NewPasswordField,
      NoWrapField,
      PaginationField,
      RadioField,
      RangeField,
      SelectField,
      SwitchField,
      TextareaField,
    ];
    classes.forEach((ComponentClass: any) => {
      expect(ComponentClass.jsClass).toBeTruthy();
      expect(ComponentClass.template?.view).toBeTruthy();
      expect(ComponentClass.styleContract).toBeTruthy();
      expect(ComponentClass.events?.change).toBeTruthy();

      const dependencyChain: Record<string, any> = {};
      for (
        let current = ComponentClass;
        current && current !== Function.prototype;
        current = Object.getPrototypeOf(current)
      ) {
        Object.assign(dependencyChain, current.dependencies || {});
      }
      const refs = collectSchemaComponents(ComponentClass.template.view);
      refs.forEach((ref) => {
        expect(
          dependencyChain[ref.component],
          `${ComponentClass.jsClass} missing dependency ${ref.component}`
        ).toBeTruthy();
      });
    });
  });

  it("has no legacy group containers", () => {
    expect(Object.keys(bs6Fields)).not.toContain("Group");
    expect(Object.keys(bs6Fields)).not.toContain("CardGroup");
    expect(Object.keys(bs6Fields)).not.toContain("GridGroup");
  });
});

describe("fields rendering and events", () => {
  it("renders Field from its JSON template and emits change/update/invalid", () => {
    const change = vi.fn();
    const invalid = vi.fn();
    const offChange = listen("change", "email", change);
    const offInvalid = listen("invalid", "email", invalid);
    const { container, unmount } = render(
      <Field name="email" label="Email" placeholder="you@example.com" required />
    );
    const input = screen.getByLabelText(/Email/) as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.className).toContain("form-control");
    expect(screen.getByText("Email")).toBeTruthy();
    expect(container.querySelector(".dbl-field-root")).toBeTruthy();

    fireEvent.change(input, { target: { value: "a@b.c" } });
    expect(change).toHaveBeenCalledTimes(1);
    expect(change.mock.calls[0][0]).toEqual({ email: "a@b.c" });
    expect(input.value).toBe("a@b.c");

    act(() => {
      emitEvent("update.email", { value: "other@b.c" });
    });
    expect(input.value).toBe("other@b.c");

    fireEvent.change(input, { target: { value: "" } });
    expect(input.className).toContain("is-invalid");
    fireEvent.invalid(input);
    expect(invalid).toHaveBeenCalled();

    unmount();
    offChange();
    offInvalid();
  });

  it("cleans up update subscriptions on unmount", () => {
    const { unmount } = render(<Field name="cleanup" label="Cleanup" />);
    const input = screen.getByLabelText("Cleanup") as HTMLInputElement;
    expect(input.value).toBe("");
    unmount();
    expect(() => {
      act(() => {
        emitEvent("update.cleanup", { value: "after-unmount" });
      });
    }).not.toThrow();
  });

  it("renders SelectField and emits the selected option value", () => {
    const change = vi.fn();
    const off = listen("change", "fruit", change);
    render(
      <SelectField
        name="fruit"
        label="Fruit"
        options={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
        ]}
      />
    );
    const select = screen.getByLabelText("Fruit") as HTMLSelectElement;
    expect(select.tagName).toBe("SELECT");
    expect(select.className).toContain("form-control");
    fireEvent.change(select, { target: { value: "pear" } });
    expect(select.value).toBe("pear");
    expect(change).toHaveBeenCalledWith({ fruit: "pear" });
    off();
  });

  it("renders CheckboxField single and option arrays", () => {
    const single = vi.fn();
    const offSingle = listen("change", "agree", single);
    const { unmount } = render(<CheckboxField name="agree" label="Agree" />);
    const input = screen.getByLabelText("Agree") as HTMLInputElement;
    expect(input.type).toBe("checkbox");
    expect(input.className).toContain("check");
    fireEvent.click(input);
    expect(single).toHaveBeenCalledWith({ agree: true });
    unmount();
    offSingle();

    const multi = vi.fn();
    const offMulti = listen("change", "colors", multi);
    render(
      <CheckboxField
        name="colors"
        label="Colors"
        inline
        options={[
          { value: "red", label: "Red" },
          { value: "blue", label: "Blue" },
        ]}
      />
    );
    fireEvent.click(screen.getByLabelText("Red"));
    fireEvent.click(screen.getByLabelText("Blue"));
    expect(multi).toHaveBeenLastCalledWith({
      colors: ["red", "blue"],
    });
    offMulti();
  });

  it("renders RadioField options and SwitchField with BS6 classes", () => {
    const radioChange = vi.fn();
    const offRadio = listen("change", "size", radioChange);
    render(
      <RadioField
        name="size"
        label="Size"
        options={[
          { value: "s", label: "Small" },
          { value: "m", label: "Medium" },
        ]}
      />
    );
    const radioInput = screen.getByLabelText("Small") as HTMLInputElement;
    expect(radioInput.className).toContain("radio");
    fireEvent.click(radioInput);
    expect(radioChange).toHaveBeenCalledWith({ size: "s" });
    offRadio();

    const switchChange = vi.fn();
    const offSwitch = listen("change", "active", switchChange);
    const { container } = render(
      <SwitchField name="active" label="Active" />
    );
    const checkboxInput = screen.getByLabelText("Active") as HTMLInputElement;
    expect(checkboxInput.type).toBe("checkbox");
    expect(container.querySelector(".switch")).toBeTruthy();
    fireEvent.click(checkboxInput);
    expect(switchChange).toHaveBeenCalledWith({ active: true });
    offSwitch();
  });

  it("renders TextareaField and emits change", () => {
    const change = vi.fn();
    const off = listen("change", "notes", change);
    render(<TextareaField name="notes" label="Notes" rows={4} />);
    const textarea = screen.getByLabelText("Notes") as HTMLTextAreaElement;
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea.rows).toBe(4);
    fireEvent.change(textarea, { target: { value: "hello" } });
    expect(change).toHaveBeenCalledWith({ notes: "hello" });
    off();
  });

  it("renders HiddenField without label wrapper", () => {
    const { container } = render(
      <HiddenField name="secret" value="token" />
    );
    const input = container.querySelector(
      'input[type="hidden"]'
    ) as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.value).toBe("token");
    expect(container.querySelector(".dbl-field-root")).toBeNull();
  });

  it("renders NoWrapField without exposing the outer field wrapper", () => {
    const { container } = render(
      <NoWrapField name="bare" label="Bare" />
    );
    expect(container.querySelector(".dbl-field")).toBeNull();
    expect(screen.getByLabelText("Bare")).toBeTruthy();
  });

  it("renders GroupField start/end children around the input", () => {
    const { container } = render(
      <GroupField name="price" label="Price">
        <span position="start">$</span>
        <span position="end">USD</span>
      </GroupField>
    );
    const group = container.querySelector(".input-group");
    expect(group).toBeTruthy();
    expect(group?.textContent).toContain("$");
    expect(group?.textContent).toContain("USD");
    expect(group?.querySelector('input[name="price"]')).toBeTruthy();
  });

  it("renders DateRangeField template inputs and emits an array", () => {
    const change = vi.fn();
    const off = listen("change", "range", change);
    const { container } = render(
      <DateRangeField name="range" label="Range" />
    );
    const inputs = Array.from(
      container.querySelectorAll('input[type="date"]')
    ) as HTMLInputElement[];
    expect(inputs).toHaveLength(2);
    expect(inputs[0].name).toBe("range");
    expect(inputs[1].name).toBe("range-end");
    fireEvent.change(inputs[0], { target: { value: "2026-01-01" } });
    fireEvent.change(inputs[1], { target: { value: "2026-01-05" } });
    expect(change).toHaveBeenCalledWith({
      range: ["2026-01-01", "2026-01-05"],
    });
    off();
  });

  it("renders RangeField via NoWrapField dependency and emits numbers", () => {
    const change = vi.fn();
    const off = listen("change", "amount", change);
    const { container } = render(
      <RangeField name="amount" label="Amount" />
    );
    const inputs = Array.from(
      container.querySelectorAll('input[type="number"]')
    ) as HTMLInputElement[];
    expect(inputs).toHaveLength(2);
    expect(inputs[0].name).toBe("amount-fromControl");
    expect(inputs[1].name).toBe("amount-toControl");
    fireEvent.change(inputs[0], { target: { value: "10" } });
    fireEvent.change(inputs[1], { target: { value: "20" } });
    expect(change).toHaveBeenCalledWith({ amount: [10, 20] });
    off();
  });

  it("renders NewPasswordField with repeat field and validates match", () => {
    const change = vi.fn();
    const off = listen("change", "pwd", change);
    const { container } = render(
      <NewPasswordField
        name="pwd"
        label="Password"
        labelRepeat="Repeat password"
        patterns={[{ pattern: "[A-Z]", errorMessage: "Needs uppercase" }]}
      />
    );
    const inputs = Array.from(
      container.querySelectorAll('input[type="password"]')
    ) as HTMLInputElement[];
    expect(inputs).toHaveLength(2);
    fireEvent.change(inputs[0], { target: { value: "Secret1" } });
    fireEvent.change(inputs[1], { target: { value: "Secret1" } });
    expect(change).toHaveBeenCalledWith({ pwd: "Secret1" });
    off();
  });

  it("renders PaginationField and emits page changes", () => {
    const change = vi.fn();
    const off = listen("change", "page", change);
    const { container } = render(
      <PaginationField name="page" total={5} default={1} />
    );
    expect(container.querySelector("nav")).toBeTruthy();
    const next = screen.getByText("›");
    fireEvent.click(next);
    expect(change).toHaveBeenCalledWith({ page: 2 });
    const input = container.querySelector(
      ".dbl-pagination-input"
    ) as HTMLInputElement;
    expect(input.value).toBe("2");
    off();
  });

  it("renders AutocompleteField dropdown and selects options", () => {
    const change = vi.fn();
    const off = listen("change", "city", change);
    render(
      <AutocompleteField
        name="city"
        label="City"
        options={[
          { value: "mx", label: "México" },
          { value: "co", label: "Bogotá" },
        ]}
      />
    );
    const input = screen.getByLabelText("City") as HTMLInputElement;
    fireEvent.focus(input);
    fireEvent.click(screen.getByText("Bogotá"));
    expect(change).toHaveBeenLastCalledWith({ city: "co" });
    expect(input.value).toBe("Bogotá");
    off();
  });

  it("renders DropFileField and FileButtonField file controls", () => {
    const { container } = render(
      <DropFileField name="doc" label="Document">
        <span>Drop here</span>
        <span>Selected</span>
      </DropFileField>
    );
    const fileInput = container.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(fileInput).toBeTruthy();
    expect(fileInput.className).toContain("dbl-drop-file-input");
    expect(container.querySelector(".card")).toBeTruthy();
    const outer = container.querySelector(".dbl-field");
    fireEvent.dragOver(fileInput);
    expect(outer?.className).toContain("active");

    const { container: buttonContainer } = render(
      <FileButtonField name="avatar" label="Avatar">
        <span>Pick</span>
      </FileButtonField>
    );
    expect(buttonContainer.querySelector(".btn")).toBeTruthy();
    expect(
      buttonContainer.querySelector('input[type="file"]')
    ).toBeTruthy();
  });

  it("renders FileField and resolves blob reads", async () => {
    const ref = createRef<FileField>();
    const { container } = render(
      <FileField ref={ref} name="upload" label="Upload" format="blob" />
    );
    const input = container.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    expect(input).toBeTruthy();
    const file = new File(["hello"], "hello.txt", { type: "text/plain" });
    const result = await ref.current!.readAs(file, "blob");
    expect(result).toBe(file);
  });

  it("renders JsonEditorField with parsing, validation, format and events", () => {
    const change = vi.fn();
    const invalid = vi.fn();
    const offChange = listen("change", "json", change);
    const offInvalid = listen("invalid", "json", invalid);
    const { container } = render(
      <JsonEditorField
        name="json"
        label="JSON"
        default={'{"hello":"world"}'}
        errorMessage="Invalid JSON"
      />
    );
    expect(screen.getByText("JSON")).toBeTruthy();
    const textarea = container.querySelector(
      'textarea[name="json"]'
    ) as HTMLTextAreaElement;
    expect(textarea).toBeTruthy();
    expect(textarea.value).toBe('{\n  "hello": "world"\n}');
    expect(container.querySelector(".dbl-json-editor-status")?.textContent).toBe(
      "JSON válido"
    );

    fireEvent.change(textarea, {
      target: { value: '{"count": 2, "items": [1, 2]}' },
    });
    expect(change).toHaveBeenLastCalledWith({
      json: { count: 2, items: [1, 2] },
    });
    expect(invalid).not.toHaveBeenCalled();

    fireEvent.change(textarea, { target: { value: '{"count": ' } });
    expect(invalid).toHaveBeenCalled();
    expect(container.querySelector(".is-invalid")).toBeTruthy();
    expect(container.querySelector(".dbl-json-editor-status")?.textContent).toBe(
      "JSON inválido"
    );

    fireEvent.change(textarea, { target: { value: '{"b":2,"a":1}' } });
    fireEvent.click(screen.getByRole("button", { name: "Formatear" }));
    expect(textarea.value).toBe('{\n  "b": 2,\n  "a": 1\n}');
    fireEvent.click(screen.getByRole("button", { name: "Minificar" }));
    expect(textarea.value).toBe('{"b":2,"a":1}');

    act(() => {
      emitEvent("update.json", { value: { updated: 7 } });
    });
    expect(textarea.value).toBe('{\n  "updated": 7\n}');
    offChange();
    offInvalid();
  });

  it("hides radio inputs in button format and aligns option labels", () => {
    const { container } = render(
      <RadioField
        name="plan"
        label="Plan"
        format="button"
        default="free"
        options={[
          { value: "free", label: "Free" },
          { value: "pro", label: "Pro" },
        ]}
      />
    );
    const buttons = container.querySelectorAll("label.btn-check");
    expect(buttons.length).toBe(2);
    buttons.forEach((button) => {
      expect(button.querySelector('input[type="radio"]')).toBeTruthy();
    });
    expect(container.querySelector("input.btn-check")).toBeNull();

    const single = render(
      <CheckboxField name="agree" label="Agree" />
    ).container;
    const option = single.querySelector(".dbl-field-option");
    expect(option?.firstElementChild?.tagName).toBe("INPUT");
    expect(option?.querySelector("label")?.textContent).toBe("Agree");
  });

  it("applies container style contract to the field root", () => {
    const { container } = render(<Field name="styled" label="Styled" />);
    const outer = container.querySelector(".dbl-field") as HTMLElement;
    expect(outer.style.containerType).toBe("inline-size");
    expect(outer.style.getPropertyValue("--dbl-field-gap")).toBe("0.375rem");
  });
});
