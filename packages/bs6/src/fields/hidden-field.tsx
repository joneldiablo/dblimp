import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";

export interface HiddenFieldProps extends FieldProps {}
export interface HiddenFieldState extends FieldState {}

export default class HiddenField<
  TProps extends HiddenFieldProps = HiddenFieldProps,
  TState extends HiddenFieldState = HiddenFieldState
> extends Field<TProps, TState> {
  static jsClass = "HiddenField";
  static styleContract = defineStyleContract({
    container: false,
    tokens: {},
    slots: ["root"],
  });

  get type(): string {
    return "hidden";
  }

  render(): React.ReactElement {
    return React.createElement(
      React.Fragment,
      {},
      this.inputNode
    ) as React.ReactElement;
  }
}
