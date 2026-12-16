import React, { createRef } from "react";
import Datepicker from "bootstrap/js/dist/datepicker.js";

import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export type DatepickerSelectionMode =
  | "single"
  | "multiple"
  | "multiple-ranged"
  | "range";

export interface DatepickerFieldProps extends FieldProps {
  /** BS6 datepicker selection mode (`single` or `multiple-ranged` for ranges). */
  selectionMode?: DatepickerSelectionMode;
  locale?: string;
  firstWeekday?: number;
  displayMonthsCount?: number;
  dateMin?: string | number | Date;
  dateMax?: string | number | Date;
  dateFormat?:
    | Intl.DateTimeFormatOptions
    | ((date: Date, locale?: string) => string)
    | null;
  /** Accessible label for the calendar toggle button. */
  toggleLabel?: string;
  pickerClasses?: string;
}

export interface DatepickerFieldState extends FieldState {}

const normalizeDateList = (value: any): string[] => {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === "string" && item.length > 0
    );
  }
  if (typeof value === "string" && value.length > 0) return [value];
  return [];
};

const sameDates = (a: string[], b: string[]): boolean =>
  a.length === b.length && a.every((value, index) => value === b[index]);

/**
 * Bootstrap 6 Datepicker field using the native BS6 `datepicker.js` plugin
 * (vanilla-calendar-pro) inside an adorned `.form-control.form-adorn` input
 * with a calendar toggle button.
 *
 * Selection modes:
 * - `single` → value is an ISO date string (`"YYYY-MM-DD"` or `""`).
 * - `multiple` → value is a `string[]` of ISO dates.
 * - `multiple-ranged` / `range` → value is a `string[]` range (two ISO dates).
 *
 * Fully supports external `update.<name>` commands via `setSelectedDates`.
 */
export default class DatepickerField<
  TProps extends DatepickerFieldProps = DatepickerFieldProps,
  TState extends DatepickerFieldState = DatepickerFieldState
> extends Field<TProps, TState> {
  static jsClass = "DatepickerField";
  static template = Field.template;
  static defaultProps: Partial<DatepickerFieldProps> = {
    ...Field.defaultProps,
    default: "",
    selectionMode: "single",
    locale: "default",
    firstWeekday: 1,
    displayMonthsCount: 1,
    toggleLabel: "Choose date",
    pickerClasses: "",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "var(--field-gap, 0.375rem)",
      "field-picker-pad": "var(--datepicker-padding, 1rem)",
      "field-picker-min-width": "var(--datepicker-min-width, 280px)",
    },
    slots: ["root", "label", "control", "error", "message"],
  });
  static events = {
    ...Field.events,
    open: {
      description: "Datepicker calendar opened.",
      payload: { name: "string" },
    },
    close: {
      description: "Datepicker calendar closed.",
      payload: { name: "string" },
    },
  };

  protected pickerRef = createRef<HTMLInputElement>();
  protected toggleRef = createRef<HTMLButtonElement>();
  protected pickerInstance: Datepicker | null = null;

  get type(): string {
    return "text";
  }

  get isRangeMode(): boolean {
    const mode = this.props.selectionMode ?? "single";
    return mode === "multiple-ranged" || mode === "range";
  }

  protected get normalizedValue(): string | string[] {
    const value = this.state.value;
    const mode = this.props.selectionMode ?? "single";
    if (mode === "single") {
      if (Array.isArray(value)) return value[0] ?? "";
      return value === undefined || value === null ? "" : String(value);
    }
    if (Array.isArray(value)) {
      return normalizeDateList(value);
    }
    return value ? [String(value)] : [];
  }

  protected get pickerConfig(): Record<string, any> {
    const {
      selectionMode = "single",
      locale,
      firstWeekday,
      displayMonthsCount,
      dateMin,
      dateMax,
      dateFormat,
      placeholder,
      disabled,
      readOnly,
    } = this.props;
    const inputEl = this.pickerRef.current;
    return {
      selectionMode: selectionMode === "range" ? "multiple-ranged" : selectionMode,
      locale,
      firstWeekday,
      displayMonthsCount,
      dateMin: dateMin ?? null,
      dateMax: dateMax ?? null,
      dateFormat: dateFormat ?? null,
      selectedDates: normalizeDateList(this.normalizedValue),
      showOnFocus: false,
      toggleElement: this.toggleRef.current ?? null,
      input: inputEl,
      placeholder,
      disabled,
      readOnly,
    };
  }

  protected buildInputProps(): Record<string, any> {
    const { name, placeholder, disabled, readOnly, required } = this.props;
    return {
      id: name,
      name,
      ref: this.pickerRef,
      type: "text",
      className: "form-ghost",
      placeholder: placeholder || "Choose a date…",
      disabled,
      readOnly: readOnly || disabled,
      required,
      autoComplete: "off",
      "data-testid": `${name}-datepicker-input`,
    };
  }

  get controlContent(): React.ReactNode {
    const {
      name,
      disabled,
      readOnly,
      pickerClasses,
      toggleLabel = "Choose date",
    } = this.props;
    const { error } = this.state as FieldState;
    return React.createElement(
      "div",
      {
        className: joinClasses(
          "form-control form-adorn dbl-field-datepicker",
          error ? "is-invalid" : "",
          pickerClasses
        ),
        "data-testid": `${name}-datepicker`,
      },
      React.createElement("input", { ...this.buildInputProps() }),
      React.createElement(
        "button",
        {
          ref: this.toggleRef,
          type: "button",
          className: "btn-icon",
          disabled: !!disabled || !!readOnly,
          "aria-label": toggleLabel,
          "data-testid": `${name}-datepicker-toggle`,
        },
        React.createElement(
          "svg",
          {
            xmlns: "http://www.w3.org/2000/svg",
            width: 16,
            height: 16,
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.5,
            "aria-hidden": "true",
          },
          React.createElement("rect", {
            x: 2,
            y: 3,
            width: 12,
            height: 10.5,
            rx: 2,
          }),
          React.createElement("path", {
            d: "M5 1.5v3M11 1.5v3M2 6.5h12",
          })
        )
      )
    );
  }

  protected handlePickerChange = (event: any): void => {
    const dates = normalizeDateList(event?.dates);
    const mode = this.props.selectionMode ?? "single";
    const next: string | string[] =
      mode === "single"
        ? dates[0] ?? ""
        : mode === "multiple-ranged" || mode === "range"
          ? dates.slice(0, 2)
          : dates;
    const error = this.isInvalid(next);
    this.setState(
      {
        value: next,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => this.returnData(next)
    );
  };

  protected handleOpen = (): void => {
    this.emit("open", { name: this.props.name });
  };

  protected handleClose = (): void => {
    this.emit("close", { name: this.props.name });
  };

  protected disposePicker(): void {
    const input = this.pickerRef.current;
    if (input) {
      input.removeEventListener("change.bs.datepicker", this.handlePickerChange);
      input.removeEventListener("show.bs.datepicker", this.handleOpen);
      input.removeEventListener("hide.bs.datepicker", this.handleClose);
    }
    try {
      this.pickerInstance?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.pickerInstance = null;
  }

  protected initPicker(): void {
    const input = this.pickerRef.current;
    if (!input || this.pickerInstance) return;
    try {
      this.pickerInstance = new Datepicker(input, this.pickerConfig as any);
      input.addEventListener("change.bs.datepicker", this.handlePickerChange);
      input.addEventListener("show.bs.datepicker", this.handleOpen);
      input.addEventListener("hide.bs.datepicker", this.handleClose);
    } catch (error) {
      console.warn("[DatepickerField] Unable to initialize Datepicker plugin", error);
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.initPicker();
  }

  override componentDidUpdate(prevProps: TProps, prevState: TState): void {
    const configChanged =
      prevProps.selectionMode !== this.props.selectionMode ||
      prevProps.locale !== this.props.locale ||
      prevProps.firstWeekday !== this.props.firstWeekday ||
      prevProps.displayMonthsCount !== this.props.displayMonthsCount ||
      prevProps.dateMin !== this.props.dateMin ||
      prevProps.dateMax !== this.props.dateMax ||
      prevProps.dateFormat !== this.props.dateFormat;
    if (configChanged) {
      this.disposePicker();
      this.initPicker();
      return;
    }
    if (prevState.value !== this.state.value && this.pickerInstance) {
      const target = normalizeDateList(this.normalizedValue);
      const current = normalizeDateList(this.pickerInstance.getSelectedDates());
      if (!sameDates(current, target)) {
        try {
          this.pickerInstance.setSelectedDates(target);
        } catch {
          /* ignore invalid syncing values */
        }
      }
    }
  }

  override componentWillUnmount(): void {
    this.disposePicker();
    super.componentWillUnmount();
  }

  override isInvalid(value: any = this.state.value): boolean {
    const base = super.isInvalid(value);
    if (base) return true;
    if (!this.props.required) return false;
    const list = normalizeDateList(value);
    if (this.props.selectionMode === "single") return list.length < 1;
    if (this.isRangeMode) return list.length < 2;
    return list.length < 1;
  }
}
