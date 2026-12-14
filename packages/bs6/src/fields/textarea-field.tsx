import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";

export interface TextareaFieldProps extends FieldProps {
  cols?: number;
  rows?: number;
}
export interface TextareaFieldState extends FieldState {}

export default class TextareaField<
  TProps extends TextareaFieldProps = TextareaFieldProps,
  TState extends TextareaFieldState = TextareaFieldState
> extends Field<TProps, TState> {
  static jsClass = "TextareaField";
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-textarea-min-height": "5rem" },
    slots: ["root", "label", "control", "error", "message"],
  });

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    props.cols = this.props.cols;
    props.rows = this.props.rows;
    return props;
  }

  get inputNode(): React.ReactNode {
    return React.createElement("textarea", { ...this.inputProps });
  }
}
