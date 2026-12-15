import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export interface JsonEditorFieldProps extends FieldProps {}
export interface JsonEditorFieldState extends FieldState {
  /** Raw text currently shown in the editor. */
  text?: string;
  /** Whether the current text parses as JSON. */
  valid?: boolean;
}

interface EditorValue {
  text: string;
  value: any;
  valid: boolean;
}

/**
 * Schema-first JSON editor field.
 *
 * Uses a native monospace textarea with live JSON parsing, validation,
 * Format/Minify actions and the standard Field event contract. Valid values
 * are emitted as parsed JSON (object/array/primitive); invalid text keeps the
 * editor content and emits `invalid.<name>` instead of `change.<name>`.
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

  constructor(props: TProps) {
    super(props);
    const initial = this.fromExternal(this.state.value);
    Object.assign(this.state, {
      text: initial.text,
      value: initial.value,
      valid: initial.valid,
      error: false,
    });
  }

  protected fromExternal(raw: any): EditorValue {
    if (raw === undefined || raw === null || raw === "") {
      return { text: "", value: raw === null ? null : "", valid: true };
    }
    if (typeof raw === "string") {
      if (!raw.trim()) return { text: raw, value: "", valid: true };
      try {
        const parsed = JSON.parse(raw);
        return {
          text: JSON.stringify(parsed, null, 2),
          value: parsed,
          valid: true,
        };
      } catch {
        return { text: raw, value: raw, valid: false };
      }
    }
    try {
      return { text: JSON.stringify(raw, null, 2), value: raw, valid: true };
    } catch {
      return { text: String(raw), value: raw, valid: false };
    }
  }

  isInvalid(value: any = this.state.text): boolean {
    const text =
      typeof value === "string"
        ? value
        : String(this.state.text ?? this.state.value ?? "");
    if (!text.trim()) return !!this.props.required;
    let parsed: any;
    try {
      parsed = JSON.parse(text);
    } catch {
      return true;
    }
    if (
      typeof this.props.checkValidity === "function" &&
      !this.props.checkValidity(parsed)
    ) {
      return true;
    }
    if (this.props.pattern) {
      try {
        return !new RegExp(this.props.pattern, "i").test(text);
      } catch {
        return false;
      }
    }
    return false;
  }

  onChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ): void {
    const text = e.target.value;
    const trimmed = text.trim();
    let valid = true;
    let value: any = text;
    if (trimmed) {
      try {
        value = JSON.parse(text);
      } catch {
        valid = false;
      }
    } else {
      value = text;
    }
    const error = !valid || this.isInvalid(text);
    this.setState(
      {
        text,
        value,
        valid,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => {
        if (!valid || error) {
          this.emit("invalid", text);
          return;
        }
        this.returnData(value);
      }
    );
  }

  onUpdate(updateObj: any): void {
    if (
      updateObj === null ||
      typeof updateObj !== "object" ||
      Array.isArray(updateObj)
    ) {
      updateObj = { value: updateObj };
    }
    const { value, reset, clear, ...rest } = updateObj as Record<string, any>;
    const apply = (raw: any): void => {
      const next = this.fromExternal(raw);
      this.setState({
        text: next.text,
        value: next.value,
        valid: next.valid,
        error: false,
      } as any);
    };
    if (typeof value !== "undefined") {
      apply(value);
      if (Object.keys(rest).length) {
        super.onUpdate(rest);
      }
      return;
    }
    if (reset) {
      apply(this.props.default);
      this._reset = true;
      return;
    }
    if (clear) {
      apply("");
      return;
    }
    super.onUpdate(rest);
  }

  protected applyFormat(pretty: boolean): void {
    const { disabled, readOnly } = this.props;
    if (disabled || readOnly) return;
    const text = String(this.state.text ?? "");
    if (!text.trim()) return;
    try {
      const parsed = JSON.parse(text);
      const next = JSON.stringify(parsed, null, pretty ? 2 : 0);
      const error = this.isInvalid(next);
      this.setState(
        {
          text: next,
          value: parsed,
          valid: true,
          error,
          pristine: false,
          dirty: true,
        } as any,
        () => {
          if (!error) this.returnData(parsed);
        }
      );
    } catch {
      this.setState({ error: true, valid: false } as any, () => {
        this.emit("invalid", text);
      });
    }
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    const { controlClasses, disabled, readOnly, _propsControl = {} } =
      this.props;
    const { text = "", error } = this.state;
    return {
      ...props,
      ..._propsControl,
      id: this.props.name,
      name: this.props.name,
      value: text,
      rows: this.props.rows ?? 10,
      spellCheck: false,
      disabled,
      readOnly,
      className: joinClasses(
        "form-control font-monospace dbl-json-editor-input",
        controlClasses,
        error ? "is-invalid" : ""
      ),
      "aria-invalid": error ? true : undefined,
      onChange: this.onChange,
      ref: this.input,
    };
  }

  get inputNode(): React.ReactNode {
    const { disabled, readOnly } = this.props;
    const { valid, error, text = "" } = this.state;
    const canAct = !disabled && !readOnly;
    return React.createElement(
      "div",
      {
        className: joinClasses(
          "dbl-json-editor",
          error ? "dbl-json-editor-invalid" : ""
        ),
      },
      React.createElement(
        "div",
        { className: "dbl-json-editor-toolbar" },
        React.createElement(
          "span",
          {
            className: joinClasses(
              "small dbl-json-editor-status",
              valid ? "text-success" : "text-danger"
            ),
            "data-testid": `${this.props.name}-json-status`,
          },
          valid ? "JSON válido" : "JSON inválido"
        ),
        React.createElement(
          "div",
          { className: "dbl-json-editor-actions" },
          React.createElement(
            "button",
            {
              type: "button",
              className: "btn btn-sm btn-outline theme-secondary",
              disabled: !canAct || !text.trim(),
              onClick: () => this.applyFormat(true),
            },
            "Formatear"
          ),
          React.createElement(
            "button",
            {
              type: "button",
              className: "btn btn-sm btn-outline theme-secondary",
              disabled: !canAct || !text.trim(),
              onClick: () => this.applyFormat(false),
            },
            "Minificar"
          )
        )
      ),
      React.createElement("textarea", { ...this.inputProps })
    );
  }
}
