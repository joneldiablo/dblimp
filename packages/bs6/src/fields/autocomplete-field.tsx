import React, { createRef } from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState, FieldOption } from "./field";
import { joinClasses } from "./field-base";

export interface AutocompleteFieldProps extends FieldProps {
  forceUseFilter?: boolean;
  maxItems?: number;
}

export interface AutocompleteFieldState extends FieldState {
  options: FieldOption[];
  loading: boolean;
  more: boolean;
  selected: FieldOption | null;
  showDropdown: string;
  value: any;
}

export default class AutocompleteField<
  TProps extends AutocompleteFieldProps = AutocompleteFieldProps,
  TState extends AutocompleteFieldState = AutocompleteFieldState
> extends Field<TProps, TState> {
  static jsClass = "AutocompleteField";
  static template = Field.template;
  static defaultProps: Partial<AutocompleteFieldProps> = {
    ...Field.defaultProps,
    maxItems: 6,
  };
  static events = {
    ...Field.events,
    filter: {
      description: "User requested remote filtering of options",
      payload: { query: "Filter query string" },
    },
    select: {
      description: "Option selected from the dropdown",
      payload: { value: "Selected option value" },
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-autocomplete-menu-max-height": "16rem",
    },
    slots: ["root", "label", "control", "menu", "error", "message"],
  });

  menuDropdown = createRef<HTMLUListElement>();
  timeoutFilter?: ReturnType<typeof setTimeout>;

  constructor(props: TProps) {
    super(props);
    const maxItems = props.maxItems ?? 6;
    const initialOptions = (props.options || []).slice(0, maxItems);
    const initialValue =
      props.value !== undefined && props.value !== null && props.value !== ""
        ? props.value
        : props.default;
    let displayValue = this.state.value ?? "";
    if (initialValue) {
      const opt = (props.options || []).find(
        (option) => String(option.value) === String(initialValue)
      );
      if (opt) displayValue = opt.label as any;
    }
    Object.assign(this.state, {
      options: initialOptions,
      more: (props.options || []).length > maxItems,
      showDropdown: "",
      loading: false,
      selected: null,
      value: displayValue,
    });
  }

  componentWillUnmount(): void {
    clearTimeout(this.timeoutFilter);
    super.componentWillUnmount();
  }

  get type(): string {
    return "text";
  }

  onChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { value } = e.target;
    this.setState(
      {
        value,
        showDropdown: value ? "show" : "",
        pristine: false,
        dirty: true,
      } as any,
      () => this.onFilter(value)
    );
  }

  onFilter(value: any = this.state.value): void {
    const { options, forceUseFilter, maxItems = 6 } = this.props;
    if (options?.length && !forceUseFilter) {
      const allOpts = options.filter((opt) =>
        String(opt.label).toLowerCase().includes(String(value).toLowerCase())
      );
      this.setState({
        options: allOpts.slice(0, maxItems),
        more: allOpts.length > maxItems,
      } as any);
    } else {
      clearTimeout(this.timeoutFilter);
      this.timeoutFilter = setTimeout(() => {
        this.setState({ loading: true } as any);
        this.emit("filter", value);
      }, 300);
    }
  }

  onUpdate(updateObj: any): void {
    let updates = updateObj;
    if (updates === null || typeof updates !== "object") {
      updates = { value: updates };
    }
    const { options, more, value, reset, loading, ...rest } = updates;
    const maxItems = this.props.maxItems ?? 6;
    if (typeof options !== "undefined") {
      const list = (options || []) as FieldOption[];
      this.setState({
        loading: typeof loading === "boolean" ? loading : false,
        options: list.slice(0, maxItems),
        more: list.length > maxItems || !!more,
      } as any);
    } else if (typeof loading === "boolean") {
      this.setState({ loading } as any);
    }

    if (typeof value !== "undefined") {
      const allOptions = [
        ...((options as FieldOption[]) || this.state.options || []),
        ...(this.props.options || []),
      ];
      const empty = value === null || value === "";
      const opt = empty
        ? null
        : allOptions.find((option) => String(option.value) === String(value));
      if (opt) {
        this.setState(
          {
            selected: opt,
            value: opt.label,
            showDropdown: "",
          } as any,
          () => {
            const error = this.isInvalid(opt.value);
            if (this.state.error !== error) {
              this.setState({ error } as any);
            }
          }
        );
      } else {
        this.setState({
          selected: null,
          value: empty ? "" : String(value),
        } as any);
      }
    }

    if (reset) {
      const defaultValue = this.props.default;
      const allOptions = [
        ...((options as FieldOption[]) || this.state.options || []),
        ...(this.props.options || []),
      ];
      const opt =
        defaultValue === null ||
        defaultValue === "" ||
        defaultValue === undefined
          ? null
          : allOptions.find(
              (option) => String(option.value) === String(defaultValue)
            );
      this.setState(
        {
          value: opt ? opt.label : "",
          selected: opt || null,
        } as any,
        () => {
          this._reset = true;
          this.returnData();
        }
      );
    }
    super.onUpdate(rest);
  }

  show = (): void => {
    this.setState(
      {
        showDropdown: "show",
        value: "",
      } as any,
      () => this.onFilter()
    );
  };

  hide = (): void => {
    const opt = (this.state as AutocompleteFieldState).selected;
    const value = opt ? opt.label : "";
    this.setState(
      {
        showDropdown: "",
        value,
      } as any,
      () => {
        if (opt) {
          const error = this.isInvalid(opt.value);
          if (this.state.error != error) this.setState({ error } as any);
        }
      }
    );
  };

  onSelectOption(opt?: FieldOption | null): void {
    this.setState(
      {
        value: opt && opt.value !== null ? opt.label : "",
        selected: opt || null,
        error: false,
      } as any,
      () => {
        if (!opt) return;
        this.hide();
        this.emit("select", opt.value);
        this.returnData(opt.value, { option: opt });
      }
    );
  }

  mapOptions = (optRaw: FieldOption | undefined, i: number): any => {
    if (!optRaw) return false;
    const modify =
      typeof this.props.mutations === "function" &&
      this.props.mutations(`${this.props.name}.${optRaw.value}`, optRaw);
    const opt: FieldOption & Record<string, any> = Object.assign(
      {},
      optRaw,
      modify || {}
    );
    if (opt.active === false) return false;
    return React.createElement(
      "li",
      {
        key: String(opt.value ?? i),
        className: opt.disabled ? "disabled" : "",
      },
      React.createElement(
        "button",
        {
          type: "button",
          className: "menu-item dbl-autocomplete-item",
          disabled: opt.disabled,
          onClick: !opt.disabled
            ? () => this.onSelectOption(opt)
            : undefined,
        },
        opt.label as React.ReactNode
      ),
      opt.divider &&
        React.createElement("hr", { className: "menu-divider m-0" })
    );
  };

  get inputProps(): Record<string, any> {
    const props = super.inputProps as Record<string, any>;
    const baseFocus = props.onFocus;
    props.onFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      if (!(props.disabled || props.readOnly)) this.show();
      if (typeof baseFocus === "function") baseFocus(e);
    };
    props.autoComplete = "off";
    props.list = "autocompleteOff";
    return props;
  }

  get controlContent(): React.ReactNode {
    const { loading } = this.props;
    const { options, more, showDropdown, loading: localLoading } =
      this.state as AutocompleteFieldState;
    const menuClasses = joinClasses(
      "menu shadow dbl-autocomplete-menu",
      showDropdown
    );
    const dropdown = React.createElement(
      "ul",
      {
        className: menuClasses,
        ref: this.menuDropdown,
        role: "listbox",
      },
      (options || []).map(this.mapOptions).filter((o) => !!o),
      more &&
        React.createElement(
          "li",
          {},
          React.createElement(
            "span",
            { className: "menu-item text-wrap" },
            "..."
          )
        )
    );
    const loadingNode = localLoading && loading ? loading : null;
    return React.createElement(
      "div",
      { className: "dbl-field-autocomplete" },
      this.inputNode,
      loadingNode,
      dropdown
    );
  }
}
