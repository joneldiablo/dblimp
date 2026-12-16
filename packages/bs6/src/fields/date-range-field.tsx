import React, { createRef } from "react";
import moment from "moment";
import {
  defineStyleContract,
  extractNodeString,
} from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

const dateRangeTemplate: ComponentTemplateSchema = {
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
          classes: "input-group dbl-field-daterange",
          content: {
            from: {
              name: ["$props/name", "from"],
              tag: "input",
            },
            divider: {
              name: ["$props/name", "divider"],
              tag: "span",
              classes: "input-group-text bg-transparent p-0",
              content: "-",
            },
            to: {
              name: ["$props/name", "to"],
              tag: "input",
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

export interface DateRangeFieldProps extends FieldProps {}
export interface DateRangeFieldState extends FieldState {}

export default class DateRangeField<
  TProps extends DateRangeFieldProps = DateRangeFieldProps,
  TState extends DateRangeFieldState = DateRangeFieldState
> extends Field<TProps, TState> {
  static jsClass = "DateRangeField";
  static template = dateRangeTemplate;
  static defaultProps: Partial<DateRangeFieldProps> = {
    ...Field.defaultProps,
    default: ["", ""],
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-daterange-gap": "0.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  inputEnd = createRef<HTMLInputElement>();

  get type(): string {
    return "date";
  }

  protected getNormalizedValue(value: any = this.state.value): [any, any] {
    if (Array.isArray(value)) return [value[0] ?? "", value[1] ?? ""];
    if (typeof value === "string" && value) return [value, ""];
    return ["", ""];
  }

  isInvalid(value: any = this.state.value): boolean {
    const [start, end] = this.getNormalizedValue(value);
    const baseError = super.isInvalid(value);
    this.inputEnd.current?.setCustomValidity("");
    let missingRequired = false;
    if (this.props.required) missingRequired = !start || !end;
    let isAfter = false;
    if (start && end) {
      isAfter = moment(start).isAfter(end);
      if (isAfter) {
        this.inputEnd.current?.setCustomValidity(
          extractNodeString(this.props.errorMessage) || "Invalid date range"
        );
      }
    }
    return baseError || missingRequired || isAfter;
  }

  onChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const { name } = this.props;
    const next = [...this.getNormalizedValue()];
    const index = e.target.name === `${name}-end` ? 1 : 0;
    next[index] = e.target.value;
    const error = this.isInvalid(next);
    this.setState(
      {
        value: next,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => {
        if (next.every((part) => !!part)) this.returnData(next);
      }
    );
  }

  protected partInputProps(index: 0 | 1): Record<string, any> {
    const base = this.inputProps;
    const { name, controlClasses } = this.props;
    const value = this.getNormalizedValue();
    const partName = index === 0 ? name : `${name}-end`;
    return {
      ...base,
      id: partName,
      name: partName,
      value: value[index],
      ref: index === 0 ? this.input : this.inputEnd,
      className: joinClasses(base.className),
      style: {
        ...(base.style || {}),
        ...(index === 0
          ? { borderInlineEnd: "none" }
          : { borderInlineStart: "none" }),
      },
      onChange: this.onChange,
      onInvalid: this.onInvalid,
      onFocus: this.onFocus,
      "data-dbl-part": index === 0 ? "start" : "end",
      ...(controlClasses ? {} : {}),
    };
  }

  protected mutateSection(id: string, section: any): any {
    switch (id) {
      case "from":
        return { _props: this.partInputProps(0), classes: "" };
      case "to":
        return { _props: this.partInputProps(1), classes: "" };
      case "divider": {
        const error = !!this.state.error;
        return {
          classes: joinClasses(
            section?.classes,
            error ? "border-danger" : "",
            this.props.controlClasses
          ),
          style: {
            backgroundColor: this.props.disabled
              ? "var(--bs-secondary-bg)"
              : "transparent",
          },
          content: "-",
        };
      }
      default:
        return {};
    }
  }
}
