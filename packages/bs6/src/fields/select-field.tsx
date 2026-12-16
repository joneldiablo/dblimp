import React from "react";
import { defineStyleContract, extractNodeString } from "@dblimp/core";

import Field, { FieldProps, FieldState, FieldOption } from "./field";
import { joinClasses } from "./field-base";

export interface SelectFieldProps extends FieldProps {}
export interface SelectFieldState extends FieldState {}

export default class SelectField<
  TProps extends SelectFieldProps = SelectFieldProps,
  TState extends SelectFieldState = SelectFieldState
> extends Field<TProps, TState> {
  static jsClass = "SelectField";
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-select-min-width": "0" },
    slots: ["root", "label", "control", "error", "message"],
  });

  onChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    const { value } = e.target;
    const options = this.getOptions();
    const opt = options.find((opt) => String(opt.value) == String(value));
    const nextValue = opt ? opt.value : value;
    const error = this.isInvalid(nextValue);
    this.setState(
      {
        value: nextValue,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => this.returnData(nextValue, opt ? { option: opt } : undefined)
    );
  };

  getOptions(): FieldOption[] {
    return (this.state.options ?? this.props.options ?? []).filter(Boolean);
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    delete props.placeholder;
    delete props.type;
    props.className = joinClasses(props.className);
    return props;
  }

  get inputNode(): React.ReactNode {
    const { placeholder, label, floating, name } = this.props;
    const value = this.state.value ?? "";
    const options = this.getOptions();
    return React.createElement(
      "select",
      { ...this.inputProps, value },
      placeholder &&
        (label || !floating) &&
        React.createElement(
          "option",
          { key: "__placeholder", value: "" },
          extractNodeString(placeholder)
        ),
      placeholder &&
        (label || !floating) &&
        React.createElement(
          "option",
          { key: "__placeholder-divider", disabled: true },
          "──────────"
        ),
      options
        .map((optRaw) => {
          if (!optRaw) return false;
          const modify =
            typeof this.props.mutations === "function" &&
            this.props.mutations(`${name}.${optRaw.value}`, optRaw);
          const opt = Object.assign({}, optRaw, modify || {});
          if (opt.active === false) return false;
          return React.createElement(
            "option",
            {
              key: String(opt.value),
              value: opt.value === null ? "" : opt.value,
              disabled: opt.disabled,
              title: opt.title,
            },
            opt.label as React.ReactNode
          );
        })
        .filter(Boolean)
    );
  }
}
