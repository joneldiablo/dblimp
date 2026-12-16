import React from "react";
import { defineStyleContract } from "@dblimp/core";

import CheckboxField, {
  CheckboxFieldProps,
  CheckboxFieldState,
} from "./checkbox-field";

export interface SwitchFieldProps extends CheckboxFieldProps {}
export interface SwitchFieldState extends CheckboxFieldState {}

export default class SwitchField<
  TProps extends SwitchFieldProps = SwitchFieldProps,
  TState extends SwitchFieldState = SwitchFieldState
> extends CheckboxField<TProps, TState> {
  static jsClass = "SwitchField";
  static defaultProps: Partial<SwitchFieldProps> = {
    ...CheckboxField.defaultProps,
    format: "switch",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-option-gap": "0.5rem",
      "field-switch-height": "1.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });
}
