import React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  addComponents,
  emitEvent,
  offComponentEvent,
  onComponentEvent,
  resetComponents,
} from "@dblimp/core";

vi.mock("bootstrap/js/dist/otp-input.js", () => ({
  default: class MockOtpInput {
    config: any;
    element: HTMLElement;
    input: HTMLInputElement | null;
    disposed = false;
    completed = false;
    constructor(element: HTMLElement, config: any) {
      this.element = element;
      this.config = config;
      this.input = element.querySelector("input");
      element.classList.add("otp-rendered");
      const slots = document.createElement("div");
      slots.className = "otp-slots";
      for (let index = 0; index < (config.length || 6); index += 1) {
        const slot = document.createElement("div");
        slot.className = "otp-slot";
        slots.appendChild(slot);
      }
      element.appendChild(slots);
      (element as any).__otp = this;
    }
    getValue() {
      return this.input?.value ?? "";
    }
    setValue(value: string) {
      if (this.input) this.input.value = value;
    }
    setCompleted(value = true) {
      this.completed = value;
    }
    focus() {
      this.input?.focus();
    }
    clear() {
      this.setValue("");
    }
    dispose() {
      this.disposed = true;
      this.element.classList.remove("otp-rendered");
    }
  },
}));

vi.mock("bootstrap/js/dist/datepicker.js", () => ({
  default: class MockDatepicker {
    config: any;
    element: HTMLElement;
    dates: string[];
    disposed = false;
    constructor(element: HTMLElement, config: any) {
      this.element = element;
      this.config = config;
      this.dates = Array.isArray(config?.selectedDates)
        ? [...config.selectedDates]
        : [];
      (element as any).__datepicker = this;
    }
    getSelectedDates() {
      return [...this.dates];
    }
    setSelectedDates(dates: string[]) {
      this.dates = [...dates];
    }
    show() {
      return Promise.resolve();
    }
    hide() {
      return Promise.resolve();
    }
    toggle() {
      return Promise.resolve();
    }
    dispose() {
      this.disposed = true;
    }
  },
}));

vi.mock("bootstrap/js/dist/combobox.js", () => ({
  default: class MockCombobox {
    config: any;
    element: HTMLElement;
    menu: Element | null;
    selected: Set<string>;
    disposed = false;
    constructor(element: HTMLElement, config: any) {
      this.element = element;
      this.config = config;
      this.menu = element.nextElementSibling;
      this.selected = new Set(
        Array.from(element.nextElementSibling?.querySelectorAll(".menu-item.selected") || []).map(
          (item) => item.getAttribute("data-bs-value") || ""
        )
      );
      (element as any).__combobox = this;
    }
    getValues() {
      if (!this.menu) return [];
      return Array.from(this.menu.querySelectorAll(".menu-item"))
        .filter((item) => this.selected.has(item.getAttribute("data-bs-value") || ""))
        .map((item) => item.getAttribute("data-bs-value") || "");
    }
    clear() {
      this.selected.clear();
    }
    add(value: string) {
      this.selected.add(value);
      return null;
    }
    update() {}
    dispose() {
      this.disposed = true;
    }
  },
}));

vi.mock("bootstrap/js/dist/strength.js", () => ({
  default: class MockStrength {
    config: any;
    element: HTMLElement;
    evaluated = 0;
    disposed = false;
    constructor(element: HTMLElement, config: any) {
      this.element = element;
      this.config = config;
      (element as any).__strength = this;
    }
    evaluate() {
      this.evaluated += 1;
    }
    dispose() {
      this.disposed = true;
    }
  },
}));

import { bs6Components } from "../../index";
import bs6Fields, {
  ComboboxField,
  DatepickerField,
  OTPInputField,
  PasswordStrengthField,
  bs6Fields as fieldsMap,
} from "../index";

const listen = (
  event: string,
  name: string,
  callback: (payload: any) => void
) => {
  const owner = `bs6-fields-test-${event}-${name}-${Math.random()}`;
  onComponentEvent(event, name, (payload) => callback(payload), owner);
  return () => offComponentEvent(event, name, owner);
};

beforeEach(() => {
  resetComponents();
  addComponents(bs6Components);
});

describe("Bootstrap 6 alpha 2 fields registry", () => {
  it("exports ComboboxField, DatepickerField, OTPInputField and PasswordStrengthField", () => {
    expect(bs6Fields).toBe(fieldsMap);
    expect(ComboboxField).toBe(fieldsMap.ComboboxField);
    expect(DatepickerField).toBe(fieldsMap.DatepickerField);
    expect(OTPInputField).toBe(fieldsMap.OTPInputField);
    expect(PasswordStrengthField).toBe(fieldsMap.PasswordStrengthField);
    [ComboboxField, DatepickerField, OTPInputField, PasswordStrengthField].forEach(
      (ComponentClass: any) => {
        expect(ComponentClass.jsClass).toBeTruthy();
        expect(ComponentClass.template?.view).toBeTruthy();
        expect(ComponentClass.styleContract).toBeTruthy();
        expect(ComponentClass.events?.change).toBeTruthy();
      }
    );
  });
});

describe("OTPInputField", () => {
  it("renders BS6 OTP markup, emits change/complete and syncs updates", async () => {
    const change = vi.fn();
    const complete = vi.fn();
    const offChange = listen("change", "otp", change);
    const offComplete = listen("complete", "otp", complete);
    const { container, unmount } = render(
      <OTPInputField
        name="otp"
        label="Verification code"
        length={6}
        groups={[3, 3]}
        required
      />
    );
    const wrapper = container.querySelector('[data-testid="otp-otp"]') as HTMLElement;
    const input = container.querySelector("input.otp-input") as HTMLInputElement;
    expect(wrapper).toBeTruthy();
    expect(input).toBeTruthy();
    expect(input.maxLength).toBe(6);
    expect(input.getAttribute("inputmode")).toBe("numeric");
    expect((wrapper as any).__otp.config).toMatchObject({
      length: 6,
      groups: [3, 3],
      type: "numeric",
    });
    expect(container.querySelector(".otp-slots")).toBeTruthy();

    fireEvent.change(input, { target: { value: "123456" } });
    expect(change).toHaveBeenCalledWith({ otp: "123456" });
    const completeEvent = new Event("complete.bs.otpInput");
    Object.assign(completeEvent, { value: "123456" });
    act(() => {
      wrapper.dispatchEvent(completeEvent);
    });
    expect(complete).toHaveBeenCalledWith({ otp: { value: "123456" } });

    act(() => {
      emitEvent("update.otp", { value: "654321" });
    });
    await waitFor(() => expect(input.value).toBe("654321"));
    unmount();
    expect((wrapper as any).__otp.disposed).toBe(true);
    offChange();
    offComplete();
  });
});

describe("DatepickerField", () => {
  it("renders an adorned datepicker input and syncs single values", async () => {
    const change = vi.fn();
    const offChange = listen("change", "date", change);
    const { container, unmount } = render(
      <DatepickerField
        name="date"
        label="Appointment date"
        toggleLabel="Choose appointment"
      />
    );
    const wrapper = container.querySelector(".form-control.form-adorn") as HTMLElement;
    const input = container.querySelector("input.form-ghost") as HTMLInputElement;
    const toggle = container.querySelector("button.btn-icon") as HTMLButtonElement;
    expect(wrapper).toBeTruthy();
    expect(input).toBeTruthy();
    expect(toggle.getAttribute("aria-label")).toBe("Choose appointment");
    expect((input as any).__datepicker.config.selectionMode).toBe("single");

    const changeEvent = new Event("change.bs.datepicker");
    Object.assign(changeEvent, { dates: ["2026-05-01"] });
    act(() => {
      input.dispatchEvent(changeEvent);
    });
    expect(change).toHaveBeenCalledWith({ date: "2026-05-01" });

    act(() => {
      emitEvent("update.date", { value: "2026-06-02" });
    });
    await waitFor(() =>
      expect((input as any).__datepicker.getSelectedDates()).toEqual(["2026-06-02"])
    );
    unmount();
    expect((input as any).__datepicker.disposed).toBe(true);
    offChange();
  });

  it("supports range selection mode and array values", () => {
    const change = vi.fn();
    const offChange = listen("change", "trip", change);
    const { container, unmount } = render(
      <DatepickerField
        name="trip"
        label="Trip dates"
        selectionMode="multiple-ranged"
        default={["2026-02-01", "2026-02-10"]}
      />
    );
    const input = container.querySelector("input.form-ghost") as HTMLInputElement;
    expect((input as any).__datepicker.config.selectionMode).toBe("multiple-ranged");
    expect((input as any).__datepicker.config.selectedDates).toEqual([
      "2026-02-01",
      "2026-02-10",
    ]);
    const changeEvent = new Event("change.bs.datepicker");
    Object.assign(changeEvent, { dates: ["2026-03-01", "2026-03-15"] });
    act(() => {
      input.dispatchEvent(changeEvent);
    });
    expect(change).toHaveBeenCalledWith({
      trip: ["2026-03-01", "2026-03-15"],
    });
    unmount();
    offChange();
  });
});

describe("ComboboxField", () => {
  const OPTIONS = [
    { value: "en", label: "English" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
  ];

  it("renders single combobox with menu options and emits selected value", () => {
    const change = vi.fn();
    const select = vi.fn();
    const offChange = listen("change", "language", change);
    const offSelect = listen("select", "language", select);
    const { container, unmount } = render(
      <ComboboxField
        name="language"
        label="Language"
        options={OPTIONS}
        _propsControl={{ "data-testid": "language-input" }}
      />
    );
    const wrapper = container.querySelector(".combobox") as HTMLElement;
    const menu = container.querySelector(".menu[role=listbox]") as HTMLElement;
    const input = container.querySelector("input.combobox-input") as HTMLInputElement;
    expect(wrapper).toBeTruthy();
    expect(menu).toBeTruthy();
    expect(input.className).toContain("form-control");
    expect(menu.querySelectorAll(".menu-item").length).toBe(3);
    expect((wrapper as any).__combobox.config.multiple).toBe(false);

    const changeEvent = new Event("change.bs.combobox");
    Object.assign(changeEvent, { value: "fr" });
    act(() => {
      wrapper.dispatchEvent(changeEvent);
    });
    expect(change).toHaveBeenCalledWith({ language: "fr" });
    expect(select).toHaveBeenCalled();

    act(() => {
      emitEvent("update.language", { value: "de" });
    });
    expect((wrapper as any).__combobox.getValues()).toEqual(["de"]);
    unmount();
    expect((wrapper as any).__combobox.disposed).toBe(true);
    offChange();
    offSelect();
  });

  it("renders multiple combobox-control with initial chip selections", () => {
    const change = vi.fn();
    const offChange = listen("change", "interests", change);
    const { container, unmount } = render(
      <ComboboxField
        name="interests"
        label="Interests"
        multiple
        options={[
          { value: "design", label: "Design" },
          { value: "music", label: "Music" },
          { value: "sports", label: "Sports" },
        ]}
        default={["design", "sports"]}
      />
    );
    const wrapper = container.querySelector(".combobox-control") as HTMLElement;
    const input = container.querySelector("input.combobox-input") as HTMLInputElement;
    expect(wrapper).toBeTruthy();
    expect(input.className).toContain("form-ghost");
    expect((wrapper as any).__combobox.config.multiple).toBe(true);
    expect((wrapper as any).__combobox.getValues()).toEqual(["design", "sports"]);
    const selectedItems = container.querySelectorAll(".menu-item.selected");
    expect(selectedItems.length).toBe(2);

    const changeEvent = new Event("change.bs.combobox");
    Object.assign(changeEvent, { value: ["design"] });
    act(() => {
      wrapper.dispatchEvent(changeEvent);
    });
    expect(change).toHaveBeenCalledWith({ interests: ["design"] });
    unmount();
    offChange();
  });
});

describe("PasswordStrengthField", () => {
  it("renders password input with strength segments and emits change/strength", async () => {
    const change = vi.fn();
    const strength = vi.fn();
    const offChange = listen("change", "password", change);
    const offStrength = listen("strength", "password", strength);
    const { container, unmount } = render(
      <PasswordStrengthField
        name="password"
        label="Password"
        segments={4}
        placeholder="Enter password"
      />
    );
    const input = container.querySelector("input.form-control") as HTMLInputElement;
    expect(input.type).toBe("password");
    const meter = container.querySelector(".strength") as HTMLElement;
    expect(meter).toBeTruthy();
    expect(container.querySelectorAll(".strength-segment").length).toBe(4);
    expect(container.querySelector(".strength-text")).toBeTruthy();
    expect((meter as any).__strength.config.input).toBe(input);

    fireEvent.change(input, { target: { value: "Stronger!123" } });
    expect(change).toHaveBeenCalledWith({ password: "Stronger!123" });

    const strengthEvent = new Event("strengthChange.bs.strength");
    Object.assign(strengthEvent, { strength: "strong", score: 8 });
    act(() => {
      meter.dispatchEvent(strengthEvent);
    });
    expect(strength).toHaveBeenCalledWith({
      password: { strength: "strong", score: 8 },
    });

    act(() => {
      emitEvent("update.password", { value: "External!123" });
    });
    await waitFor(() => expect(input.value).toBe("External!123"));
    expect((meter as any).__strength.evaluated).toBeGreaterThan(0);
    unmount();
    expect((meter as any).__strength.disposed).toBe(true);
    offChange();
    offStrength();
  });
});
