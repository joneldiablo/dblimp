import React from "react";
import { defineStyleContract } from "@dblimp/core";

import RadioField, { RadioFieldProps, RadioFieldState } from "./radio-field";

export interface CheckboxFieldProps extends RadioFieldProps {}
export interface CheckboxFieldState extends RadioFieldState {}

export default class CheckboxField<
  TProps extends CheckboxFieldProps = CheckboxFieldProps,
  TState extends CheckboxFieldState = CheckboxFieldState
> extends RadioField<TProps, TState> {
  static jsClass = "CheckboxField";
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-option-gap": "0.5rem",
      "field-check-size": "1.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  get type(): string {
    return "checkbox";
  }

  protected get controlInputClass(): string {
    const format = this.props.format;
    if (format === "button") return "dbl-field-option-input";
    if (format === "switch") return "dbl-field-switch-input";
    return "check";
  }

  onChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { checked, value, dataset } = e.target;
    const { options } = this.props;
    let setValue: any = this.state.value;
    if (Array.isArray(options)) {
      setValue = Array.isArray(setValue) ? [...setValue] : [];
      const valueSet = new Set(setValue);
      const parsedValue =
        dataset.type === "number" ? parseFloat(value) : value;
      if (checked) valueSet.add(parsedValue);
      else valueSet.delete(parsedValue);
      setValue = Array.from(valueSet);
    } else {
      setValue = checked;
    }
    const error = this.isInvalid(setValue);
    this.setState(
      {
        value: setValue,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => this.returnData()
    );
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    const value = this.state.value;
    const empty = Array.isArray(value) ? value.length === 0 : !value;
    props.required = this.props.required && empty;
    return props;
  }

  get controlContent(): React.ReactNode {
    const {
      options,
      disabled,
      readOnly,
      hidden,
      label,
      inline,
      controlClasses,
    } = this.props;
    if (Array.isArray(options)) {
      return React.createElement(
        "div",
        {
          className: inline
            ? "dbl-field-options-inline"
            : "dbl-field-options",
        },
        options.map(this.nodeOption).filter((o) => !!o)
      );
    }
    const option = this.nodeOption(
      {
        disabled,
        hidden,
        label,
        readOnly,
        value: true,
      },
      0
    );
    if (!option) return null;
    return controlClasses
      ? React.createElement(
          "div",
          { className: controlClasses as any },
          option
        )
      : option;
  }
}
