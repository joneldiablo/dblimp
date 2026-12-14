import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState, FieldOption } from "./field";
import { joinClasses } from "./field-base";

export interface RadioFieldProps extends FieldProps {}
export interface RadioFieldState extends FieldState {}

export default class RadioField<
  TProps extends RadioFieldProps = RadioFieldProps,
  TState extends RadioFieldState = RadioFieldState
> extends Field<TProps, TState> {
  static jsClass = "RadioField";
  static defaultProps: Partial<RadioFieldProps> = {
    ...Field.defaultProps,
    inline: false,
    labelInline: true,
  };
  static events = {
    ...Field.events,
    change: {
      description: "Selected option changed",
      payload: { value: "Selected value or array of values" },
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-option-gap": "0.5rem",
      "field-check-size": "1.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  get type(): string {
    return "radio";
  }

  protected get controlInputClass(): string {
    const format = this.props.format;
    if (format === "button") return "btn-check";
    if (format === "switch") return "dbl-field-switch-input";
    return this.type === "radio" ? "radio" : "check";
  }

  onChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { value, dataset } = e.target;
    let setValue: any;
    switch (dataset.type) {
      case "number":
        setValue = parseFloat(value);
        break;
      case "boolean":
        setValue = value === "true";
        break;
      default:
        setValue = value;
        break;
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
    const props = super.inputProps as Record<string, any>;
    delete props.ref;
    delete props.className;
    return {
      ...props,
      className: joinClasses(
        this.controlInputClass,
        this.props.controlClasses
      ),
    };
  }

  get labelVisible(): boolean {
    return !!(this.props.label && Array.isArray(this.props.options));
  }

  protected isOptionChecked(value: any, itemValue: any): boolean {
    if (Array.isArray(value)) {
      return value.some(
        (candidate) =>
          candidate === itemValue ||
          (typeof candidate !== "object" &&
            candidate !== null &&
            String(candidate) === String(itemValue))
      );
    }
    if (typeof value === "boolean") {
      return !!value && !!itemValue;
    }
    if (value === undefined || value === null) {
      return itemValue === null || itemValue === "";
    }
    return (
      value === itemValue ||
      (typeof value !== "object" && String(value) === String(itemValue))
    );
  }

  nodeOption = (itemRaw: FieldOption | undefined, i: number): any => {
    if (!itemRaw) return false;
    const {
      inline,
      name,
      labels: las,
      optionClasses,
      format,
      labelClasses,
    } = this.props;
    let { first } = this.props;
    const modify =
      typeof this.props.mutations === "function" &&
      this.props.mutations(`${name}.${itemRaw.value}`, itemRaw);
    const item: FieldOption & Record<string, any> = Object.assign(
      {},
      itemRaw,
      modify || {}
    );
    if (item.active === false) return false;

    const id = `${name}-${item.value}`;
    const labels = (item as any).labels || las;
    const value = this.state.value;
    const checked = this.isOptionChecked(value, item.value);
    const baseInputProps = this.inputProps as Record<string, any>;
    const disabled =
      typeof item.disabled !== "undefined"
        ? item.disabled
        : baseInputProps.disabled;
    const readOnly =
      typeof item.readOnly !== "undefined"
        ? item.readOnly
        : baseInputProps.readOnly;

    const inputProps = {
      ...baseInputProps,
      disabled,
      readOnly,
      id,
      value: item.value === null ? "" : item.value,
      checked,
      "data-type": typeof item.value,
      style: {
        pointerEvents: readOnly ? "none" : undefined,
        backgroundColor: readOnly ? "transparent" : undefined,
      },
    };

    const labelStyle: React.CSSProperties = {};
    if (disabled) labelStyle.opacity = 0.5;

    const labelClass = joinClasses(
      format === "button"
        ? "btn"
        : "dbl-field-option-label form-check-label",
      labelClasses,
      item.labelClasses
    );
    const renderLabel = (labelIn: any, key?: string) =>
      React.createElement(
        "label",
        {
          key,
          className: labelClass,
          htmlFor: id,
          style: labelStyle,
        },
        this.jsonRender.buildContent(labelIn)
      );

    const inputEl = React.createElement("input", inputProps);
    const isSwitch = format === "switch";
    const renderedInput = isSwitch
      ? React.createElement("div", { className: "switch" }, inputEl)
      : inputEl;

    const wrapperStyle: React.CSSProperties = readOnly
      ? { pointerEvents: "none" }
      : {};
    const wrapperClasses = joinClasses(
      format === "button"
        ? "dbl-field-option dbl-field-option-button"
        : "form-field dbl-field-option",
      inline ? "dbl-field-option-inline" : "",
      isSwitch ? "dbl-field-option-switch" : "",
      optionClasses,
      item.classes
    );

    if (Array.isArray(labels)) {
      return React.createElement(
        "div",
        {
          key: `${i}-${item.value}`,
          className: wrapperClasses,
          style: wrapperStyle,
        },
        renderLabel(labels[0], "label-start"),
        renderedInput,
        renderLabel(labels[1], "label-end")
      );
    }

    if (format === "button") first = "control";
    return React.createElement(
      "div",
      {
        key: `${i}-${item.value}`,
        className: wrapperClasses,
        style: wrapperStyle,
      },
      first === "label" && renderLabel(item.label, "label"),
      renderedInput,
      first !== "label" && renderLabel(item.label, "label")
    );
  };

  get controlContent(): React.ReactNode {
    const options = this.props.options;
    if (!Array.isArray(options)) return null;
    const { inline } = this.props;
    return React.createElement(
      "div",
      {
        className: joinClasses(
          inline ? "dbl-field-options-inline" : "dbl-field-options",
          this.props.controlClasses
        ),
      },
      options.map(this.nodeOption).filter((o) => !!o)
    );
  }
}
