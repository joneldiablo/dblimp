import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export interface JsonEditorFieldProps extends FieldProps {}
export interface JsonEditorFieldState extends FieldState {}

/**
 * Imperative rich-editor wrapper (allowed by ADR-001/D-05) registered in the
 * schema registry. Composition still comes from the schema-first field base.
 */
export default class JsonEditorField<
  TProps extends JsonEditorFieldProps = JsonEditorFieldProps,
  TState extends JsonEditorFieldState = JsonEditorFieldState
> extends Field<TProps, TState> {
  static jsClass = "JsonEditorField";
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-json-editor-min-height": "12rem" },
    slots: ["root", "label", "control", "error", "message"],
  });

  get inputProps(): Record<string, any> {
    const { name, controlClasses } = this.props;
    const { value, error } = this.state;
    return {
      id: name,
      name,
      value,
      className: joinClasses(
        "svelte-jsoneditor dbl-json-editor",
        controlClasses,
        error ? "is-invalid" : ""
      ),
      ref: this.input,
    };
  }

  get inputNode(): React.ReactNode {
    return React.createElement(
      "div",
      {
        className: "dbl-json-editor dbl-json-editor-placeholder",
        id: this.props.name,
      },
      "SIN TERMINAR XP"
    );
  }
}
