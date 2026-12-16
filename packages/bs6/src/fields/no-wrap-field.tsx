import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { createFieldTemplate } from "./field-base";

export interface NoWrapFieldProps extends FieldProps {}
export interface NoWrapFieldState extends FieldState {}

/**
 * Field variant without an outer wrapper. The template root is a fragment
 * (`tag: false`) so it composes cleanly inside input groups and composite
 * fields such as `RangeField` and `NewPasswordField`.
 */
export default class NoWrapField<
  TProps extends NoWrapFieldProps = NoWrapFieldProps,
  TState extends NoWrapFieldState = NoWrapFieldState
> extends Field<TProps, TState> {
  static jsClass = "NoWrapField";
  static template = createFieldTemplate({ rootTag: false });
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-gap": "0.25rem" },
    slots: ["label", "control", "error", "message"],
  });

  render(): React.ReactElement {
    return React.createElement(React.Fragment, {}, this.content());
  }
}
