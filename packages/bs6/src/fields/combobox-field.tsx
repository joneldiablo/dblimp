import React, { createRef } from "react";
import Combobox from "bootstrap/js/dist/combobox.js";

import { defineStyleContract } from "@dblimp/core";

import Field, { FieldOption, FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export interface ComboboxFieldProps extends FieldProps {
  search?: boolean;
  searchNormalize?: boolean;
  allowCustom?: boolean;
  createOnBlur?: boolean;
  maxItems?: number;
  separator?: string | null;
  menuClasses?: string;
}

export interface ComboboxFieldState extends FieldState {}

/**
 * Bootstrap 6 Combobox field backed by `combobox.js`. Supports single-select
 * (`.combobox` + `.form-control`) and multi-select chips (`.combobox-control`
 * + `.form-ghost`) with a sibling `.menu[role=listbox]` built from `options`.
 *
 * Options are `{ value, label, disabled? }`; single values emit the original
 * option value, multiple values emit an array of original option values.
 */
export default class ComboboxField<
  TProps extends ComboboxFieldProps = ComboboxFieldProps,
  TState extends ComboboxFieldState = ComboboxFieldState
> extends Field<TProps, TState> {
  static jsClass = "ComboboxField";
  static template = Field.template;
  static defaultProps: Partial<ComboboxFieldProps> = {
    ...Field.defaultProps,
    multiple: false,
    search: false,
    searchNormalize: false,
    allowCustom: false,
    createOnBlur: false,
    separator: null,
    menuClasses: "",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "var(--field-gap, 0.375rem)",
      "field-combobox-menu-max-height": "var(--menu-max-height, 300px)",
    },
    slots: ["root", "label", "control", "menu", "error", "message"],
  });
  static events = {
    ...Field.events,
    select: {
      description: "Combobox selection changed (alias of change).",
      payload: { value: "any" },
    },
  };

  protected comboRef = createRef<HTMLDivElement>();
  protected menuRef = createRef<HTMLDivElement>();
  protected comboInstance: Combobox | null = null;
  protected comboListeners: Array<() => void> = [];
  protected syncingCombo = false;
  protected initialValue: any;

  constructor(props: TProps) {
    super(props);
    const initial = props.value !== undefined && props.value !== null && props.value !== ""
      ? props.value
      : props.default;
    this.initialValue = this.normalizeValue(initial);
    Object.assign(this.state, { value: this.initialValue });
  }

  protected normalizeValue(value: any): any {
    if (this.props.multiple) {
      if (Array.isArray(value)) return value.slice();
      if (value === undefined || value === null || value === "") return [];
      return [value];
    }
    if (Array.isArray(value)) return value[0] ?? "";
    return value === undefined || value === null ? "" : value;
  }

  protected get optionList(): FieldOption[] {
    const raw = (this.state.options ?? this.props.options ?? []) as any[];
    return raw
      .filter(Boolean)
      .map((option) =>
        typeof option === "string" || typeof option === "number"
          ? { value: option, label: String(option) }
          : {
              ...option,
              label: option.label ?? String(option.value ?? ""),
            }
      );
  }

  protected selectedRawValues(value: any = this.state.value): string[] {
    const raw = this.props.multiple
      ? Array.isArray(value) ? value : value ? [value] : []
      : value === undefined || value === null || value === ""
        ? []
        : [value];
    return raw.map((item) => String(item));
  }

  protected mapOptionValue(raw: string): any {
    const option = this.optionList.find((opt) => String(opt.value) === raw);
    return option ? option.value : raw;
  }

  protected get comboboxConfig(): Record<string, any> {
    return {
      multiple: !!this.props.multiple,
      search: !!this.props.search,
      searchNormalize: !!this.props.searchNormalize,
      allowCustom: !!this.props.allowCustom,
      createOnBlur: !!this.props.createOnBlur,
      maxItems: this.props.maxItems ?? null,
      separator: this.props.separator ?? null,
      placeholder: this.props.placeholder ?? "",
    };
  }

  protected get comboboxInputProps(): Record<string, any> {
    const { name, placeholder, disabled, readOnly, controlClasses } = this.props;
    return {
      id: name,
      name,
      ref: this.input,
      type: "text",
      className: joinClasses(
        this.props.multiple ? "form-ghost" : "form-control",
        "combobox-input",
        controlClasses
      ),
      placeholder: placeholder ? String(placeholder) : undefined,
      disabled,
      readOnly,
      autoComplete: "off",
      "aria-label": typeof this.props.label === "string" ? this.props.label : name,
      "data-testid": `${name}-combobox-input`,
    };
  }

  get controlContent(): React.ReactNode {
    const {
      name,
      multiple,
      options,
      menuClasses,
      controlClasses,
      label,
    } = this.props;
    const list = this.optionList;
    const initialSelected = this.selectedRawValues(this.initialValue);
    const { error } = this.state as FieldState;
    return React.createElement(
      React.Fragment,
      {},
      React.createElement(
        "div",
        {
          ref: this.comboRef,
          className: joinClasses(
            multiple ? "combobox-control" : "combobox",
            error ? "is-invalid" : "",
            controlClasses
          ),
          "data-bs-toggle": "combobox",
          "data-testid": `${name}-combobox`,
        },
        React.createElement("input", { ...this.comboboxInputProps })
      ),
      React.createElement(
        "div",
        {
          ref: this.menuRef,
          className: joinClasses("menu", menuClasses),
          role: "listbox",
          "aria-label": typeof label === "string" ? label : name,
          "data-testid": `${name}-combobox-menu`,
        },
        list.map((option, index) => {
          const raw = String(option.value);
          const selected = initialSelected.includes(raw);
          return React.createElement(
            "button",
            {
              key: `${raw}-${index}`,
              type: "button",
              className: joinClasses("menu-item", selected ? "selected" : ""),
              role: "option",
              "data-bs-value": raw,
              "aria-selected": selected,
              disabled: option.disabled,
              "data-testid": `${name}-combobox-option-${raw}`,
            },
            option.label as React.ReactNode
          );
        })
      )
    );
  }

  protected handleComboboxChange = (event: any): void => {
    if (this.syncingCombo) return;
    const raw = event?.value;
    const next = this.props.multiple
      ? (Array.isArray(raw) ? raw : raw ? [raw] : []).map((item: any) =>
          this.mapOptionValue(String(item))
        )
      : raw === undefined || raw === null || raw === ""
        ? ""
        : this.mapOptionValue(String(raw));
    const error = this.isInvalid(next);
    this.setState(
      {
        value: next,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => {
        this.emit("select", { value: next });
        this.returnData(next);
      }
    );
  };

  protected syncCombobox(value: any): void {
    const instance = this.comboInstance;
    const el = this.comboRef.current;
    if (!instance || !el) return;
    const current = (instance.getValues() ?? []).map((item: any) => String(item));
    const target = this.selectedRawValues(value);
    if (
      current.length === target.length &&
      current.every((item: string, index: number) => item === target[index])
    ) {
      return;
    }
    this.syncingCombo = true;
    try {
      instance.clear();
      target.forEach((raw) => instance.add(raw));
    } catch {
      /* ignore plugin sync errors */
    } finally {
      this.syncingCombo = false;
    }
  }

  protected disposeCombobox(): void {
    this.comboListeners.forEach((cleanup) => cleanup());
    this.comboListeners = [];
    try {
      this.comboInstance?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.comboInstance = null;
  }

  protected initCombobox(): void {
    const el = this.comboRef.current;
    if (!el || this.comboInstance) return;
    try {
      this.comboInstance = new Combobox(el, this.comboboxConfig as any);
      const handler = (event: Event) => this.handleComboboxChange(event);
      el.addEventListener("change.bs.combobox", handler);
      this.comboListeners.push(() =>
        el.removeEventListener("change.bs.combobox", handler)
      );
    } catch (error) {
      console.warn("[ComboboxField] Unable to initialize Combobox plugin", error);
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.initCombobox();
  }

  override componentDidUpdate(prevProps: TProps, prevState: TState): void {
    const configChanged =
      prevProps.multiple !== this.props.multiple ||
      prevProps.search !== this.props.search ||
      prevProps.searchNormalize !== this.props.searchNormalize ||
      prevProps.allowCustom !== this.props.allowCustom ||
      prevProps.createOnBlur !== this.props.createOnBlur ||
      prevProps.maxItems !== this.props.maxItems ||
      prevProps.separator !== this.props.separator;
    if (configChanged) {
      this.disposeCombobox();
      this.initCombobox();
      return;
    }
    if (prevState.value !== this.state.value) {
      this.syncCombobox(this.state.value);
    } else if (this.comboInstance) {
      try {
        this.comboInstance.update();
      } catch {
        /* ignore plugin update errors */
      }
    }
  }

  override componentWillUnmount(): void {
    this.disposeCombobox();
    super.componentWillUnmount();
  }

  override isInvalid(value: any = this.state.value): boolean {
    const base = super.isInvalid(value);
    if (base) return true;
    if (!this.props.required) return false;
    const list = this.selectedRawValues(value);
    return this.props.multiple ? list.length < 1 : !list.length;
  }
}
