import React from "react";
import moment from "moment";
import { defineStyleContract, emitEvent } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";
import NoWrapField from "./no-wrap-field";

const rangeTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      classes: "dbl-field-root",
      content: {
        label: {
          name: ["$props/name", "label"],
          tag: "label",
          classes: "form-label dbl-field-label",
        },
        control: {
          name: ["$props/name", "control"],
          tag: "div",
          classes: "input-group dbl-field-range",
          style: { flexWrap: "nowrap" },
          content: {
            from: {
              name: ["$props/name", "from"],
              component: "NoWrapField",
              wrapper: false,
            },
            divisor: {
              name: ["$props/name", "divisor"],
              tag: "span",
              classes: "input-group-text",
              content: "-",
            },
            to: {
              name: ["$props/name", "to"],
              component: "NoWrapField",
              wrapper: false,
            },
          },
        },
        error: {
          name: ["$props/name", "error"],
          tag: "p",
          classes: "dbl-field-error m-1 lh-1",
        },
        message: {
          name: ["$props/name", "message"],
          tag: "p",
          classes: "dbl-field-message m-1 lh-1",
        },
        extra: {
          name: ["$props/name", "extra"],
          tag: "div",
          classes: "dbl-field-extra",
        },
      },
    },
  },
  definitions: {},
};

export interface RangeFieldProps extends FieldProps {
  from?: Record<string, any>;
  to?: Record<string, any>;
  divisor?: string;
}
export interface RangeFieldState extends FieldState {
  min?: number | string;
  max?: number | string;
}

export default class RangeField<
  TProps extends RangeFieldProps = RangeFieldProps,
  TState extends RangeFieldState = RangeFieldState
> extends Field<TProps, TState> {
  static jsClass = "RangeField";
  static template = rangeTemplate;
  static dependencies = { NoWrapField };
  static defaultProps: Partial<RangeFieldProps> = {
    ...Field.defaultProps,
    type: "number",
    default: [],
    from: {},
    to: {},
    divisor: "-",
    controlClasses: [],
  };
  static events = {
    ...Field.events,
    change: {
      description: "Range start/end values changed",
      payload: { value: "[from, to] values" },
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-range-gap": "0.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  get type(): string {
    return this.props.type || "number";
  }

  protected childNames(): { from: string; to: string } {
    return {
      from: `${this.props.name}-fromControl`,
      to: `${this.props.name}-toControl`,
    };
  }

  componentDidMount(): void {
    super.componentDidMount();
    const { from, to } = this.childNames();
    const channels: Array<[string, (...args: any[]) => void]> = [
      [`change.${from}`, this.onFromChange],
      [`change.${to}`, this.onToChange],
      [`invalid.${from}`, this.onAnyInvalid],
      [`invalid.${to}`, this.onAnyInvalid],
      [`focus.${from}`, this.onAnyFocus],
      [`focus.${to}`, this.onAnyFocus],
    ];
    channels.forEach(([eventName, callback]) => {
      this.off(eventName);
      this.on(eventName, callback);
    });
  }

  getNormalizedValue(value: any = this.state.value): [any, any] {
    if (Array.isArray(value)) return [value[0] ?? "", value[1] ?? ""];
    if (value === null || value === "" || value === undefined) return ["", ""];
    return [value, ""];
  }

  protected coerceValue(value: any): any {
    if (this.type === "number") {
      if (value === "" || value === null || value === undefined) return "";
      const parsed = Number(value);
      return Number.isNaN(parsed) ? value : parsed;
    }
    return value;
  }

  onFromChange = (payload: any): void => {
    const value = payload?.[this.childNames().from];
    this.onValuesChange(0, value);
  };

  onToChange = (payload: any): void => {
    const value = payload?.[this.childNames().to];
    this.onValuesChange(1, value);
  };

  onValuesChange(index: 0 | 1, value: any): void {
    const next = [...this.getNormalizedValue()];
    next[index] = value;
    const normalized: [any, any] = [
      this.coerceValue(next[0]),
      this.coerceValue(next[1]),
    ];
    const error = this.isInvalid(normalized);
    this.setState(
      {
        value: normalized,
        min: normalized[0],
        max: normalized[1],
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => this.returnData(normalized)
    );
  }

  onAnyInvalid = (): void => {
    this.onInvalid();
  };

  onAnyFocus = (): void => {
    this.onFocus();
  };

  isInvalid(value: any = this.state.value): boolean {
    const [min, max] = this.getNormalizedValue(value);
    switch (this.props.type) {
      case "date":
      case "time":
        return !(max && min) || moment(min).isAfter(max);
      default:
        if (
          min === "" ||
          max === "" ||
          min === null ||
          max === null ||
          min === undefined ||
          max === undefined
        ) {
          return true;
        }
        return !(
          typeof Number(min) === "number" &&
          typeof Number(max) === "number" &&
          !Number.isNaN(Number(min)) &&
          !Number.isNaN(Number(max)) &&
          Number(min) <= Number(max)
        );
    }
  }

  onUpdate(updateObj: any): void {
    let updates = updateObj;
    if (updates === null || typeof updates !== "object") {
      updates = { value: updates };
    }
    const { value, reset, clear, ...rest } = updates;
    if (typeof value !== "undefined") {
      const normalized =
        value === null || value === ""
          ? (["", ""] as [any, any])
          : this.getNormalizedValue(value);
      this.setState({
        value: normalized,
        min: normalized[0],
        max: normalized[1],
      } as any);
      const { from, to } = this.childNames();
      emitEvent(`update.${from}`, { value: normalized[0] });
      emitEvent(`update.${to}`, { value: normalized[1] });
      if (Object.keys(rest).length) super.onUpdate(rest);
      return;
    }
    if (reset || clear) {
      const next = reset
        ? this.getNormalizedValue(this.props.default)
        : (["", ""] as [any, any]);
      this.setState({
        value: next,
        min: next[0],
        max: next[1],
      } as any);
      const { from, to } = this.childNames();
      emitEvent(`update.${from}`, { value: next[0] });
      emitEvent(`update.${to}`, { value: next[1] });
    }
    super.onUpdate(updates);
  }

  protected childProps(index: 0 | 1, section: any): Record<string, any> {
    const {
      autoComplete,
      list,
      pattern,
      required,
      disabled,
      min,
      max,
      step,
      noValidate,
      readOnly,
      dir,
      accept,
      multiple,
      maxLength,
      minLength,
    } = this.props;
    const values = this.getNormalizedValue();
    const extra: Record<string, any> =
      ((index === 0 ? this.props.from : this.props.to) || {}) as Record<
        string,
        any
      >;
    const childName =
      index === 0 ? this.childNames().from : this.childNames().to;
    const controlBase = joinClasses(this.props.controlClasses)
      .split(/\s+/)
      .filter(Boolean);
    const controlSet = new Set(controlBase);
    if (readOnly) controlSet.add("form-control-plaintext");
    else controlSet.delete("form-control-plaintext");
    controlSet.add(index === 0 ? "border-end-0" : "border-start-0");
    const limitName = index === 0 ? "max" : "min";
    const limitValue =
      index === 0
        ? values[1] !== "" ? values[1] : max
        : values[0] !== "" ? values[0] : min;
    return Object.assign(
      {
        autoComplete,
        list,
        pattern,
        required,
        type: this.type,
        disabled,
        min,
        max,
        step,
        noValidate,
        readOnly,
        dir,
        accept,
        multiple,
        maxLength,
        minLength,
        value: values[index],
      },
      extra,
      {
        name: childName,
        type: this.type,
        [limitName]: limitValue,
        controlClasses: Array.from(controlSet).join(" "),
        wrapper: false,
        label: extra.label,
        placeholder: extra.placeholder,
      }
    );
  }

  protected mutateSection(id: string, section: any): any {
    switch (id) {
      case "from":
        return this.childProps(0, section);
      case "to":
        return this.childProps(1, section);
      case "divisor": {
        const classes = new Set(
          String(section?.classes || "").split(/\s+/).filter(Boolean)
        );
        if (this.props.readOnly) classes.add("border-0");
        else classes.delete("border-0");
        return {
          classes: Array.from(classes).join(" "),
          style: {
            backgroundColor: this.props.disabled
              ? "var(--bs-secondary-bg)"
              : "transparent",
          },
          content: this.props.divisor ?? "-",
        };
      }
      default:
        return {};
    }
  }
}
