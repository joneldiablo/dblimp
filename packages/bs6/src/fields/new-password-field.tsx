import React from "react";
import { defineStyleContract, emitEvent } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState, NewPasswordFieldPattern } from "./field";
import NoWrapField from "./no-wrap-field";

const newPasswordTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      classes: "dbl-field-root",
      content: {
        inlineWrapper: {
          name: ["$props/name", "inlineWrapper"],
          tag: "div",
          classes: "row g-2 dbl-field-new-password-row",
          content: {
            mainCol: {
              name: ["$props/name", "mainCol"],
              tag: "div",
              classes: "md:col-6",
              content: {
                label: {
                  name: ["$props/name", "label"],
                  tag: "label",
                  classes: "form-label dbl-field-label",
                },
                control: {
                  name: ["$props/name", "control"],
                  tag: false,
                  wrapper: false,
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
              },
            },
            repeatCol: {
              name: ["$props/name", "repeatCol"],
              tag: "div",
              classes: "md:col-6",
              content: {
                repeat: {
                  name: ["$props/name", "repeat"],
                  component: "NoWrapField",
                  wrapper: false,
                },
              },
            },
            extra: {
              name: ["$props/name", "extra"],
              tag: "div",
              classes: "dbl-field-extra md:col-12",
            },
          },
        },
        stackedWrapper: {
          name: ["$props/name", "stackedWrapper"],
          tag: "div",
          classes: "dbl-field-stack",
          content: {
            label: {
              name: ["$props/name", "label"],
              tag: "label",
              classes: "form-label dbl-field-label",
            },
            control: {
              name: ["$props/name", "control"],
              tag: false,
              wrapper: false,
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
            divider: {
              name: ["$props/name", "divider"],
              tag: "div",
              classes: "dbl-field-divider",
            },
            repeat: {
              name: ["$props/name", "repeat"],
              component: "NoWrapField",
              wrapper: false,
            },
            extra: {
              name: ["$props/name", "extra"],
              tag: "div",
              classes: "dbl-field-extra",
            },
          },
        },
      },
    },
  },
  definitions: {},
};

export interface NewPasswordFieldProps extends FieldProps {
  labelRepeat?: string | React.ReactNode;
  placeholderRepeat?: string;
  dividerClasses?: string;
  patterns?: NewPasswordFieldPattern[];
}
export interface NewPasswordFieldState extends FieldState {
  valueRepeat?: any;
}

export default class NewPasswordField<
  TProps extends NewPasswordFieldProps = NewPasswordFieldProps,
  TState extends NewPasswordFieldState = NewPasswordFieldState
> extends Field<TProps, TState> {
  static jsClass = "NewPasswordField";
  static template = newPasswordTemplate;
  static dependencies = { NoWrapField };
  static defaultProps: Partial<NewPasswordFieldProps> = {
    ...Field.defaultProps,
    dividerClasses: "mb-3",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-password-gap": "0.75rem",
    },
    slots: ["root", "label", "control", "repeat", "error", "message"],
  });

  constructor(props: TProps) {
    super(props);
    Object.assign(this.state, {
      valueRepeat: "",
    });
  }

  get type(): string {
    return "password";
  }

  get repeatName(): string {
    return `${this.props.name}-repeat`;
  }

  componentDidMount(): void {
    super.componentDidMount();
    const channel = `change.${this.repeatName}`;
    this.off(channel);
    this.on(channel, this.onRepeatChange);
  }

  get errorVisible(): boolean {
    const { errorMessage, patterns } = this.props;
    const hasMessage = !!(errorMessage || (patterns && patterns.length));
    return !!(this.state.error && hasMessage);
  }

  get errorContent(): React.ReactNode {
    const { errorMessage, patterns } = this.props;
    if (!patterns || !patterns.length) return super.errorContent;
    const value = String(this.state.value ?? "");
    const missing = patterns.filter(
      ({ pattern }) => !new RegExp(pattern, "i").test(value)
    );
    return React.createElement(
      React.Fragment,
      {},
      errorMessage as React.ReactNode,
      React.createElement(
        "ul",
        { className: "dbl-field-password-patterns mb-0 ps-3" },
        ...missing.map((item, index) =>
          React.createElement(
            "li",
            { key: `${index}-${item.pattern}` },
            typeof item.errorMessage === "object"
              ? this.jsonRender.buildContent(item.errorMessage)
              : item.errorMessage
          )
        )
      )
    );
  }

  isInvalid(
    value: any = this.state.value,
    valueRepeat: any = (this.state as NewPasswordFieldState).valueRepeat
  ): boolean {
    let error = super.isInvalid(value);
    const { patterns } = this.props;
    if (!error && patterns && patterns.length && value) {
      error = patterns.some(
        ({ pattern }) => !new RegExp(pattern, "i").test(String(value))
      );
    }
    const diff = value !== valueRepeat;
    emitEvent(`update.${this.repeatName}`, { error: diff });
    return error;
  }

  onRepeatChange = (payload: any): void => {
    const valueRepeat = payload?.[this.repeatName];
    this.setState({ valueRepeat } as any, () => {
      if (!this.isInvalid() && this.state.value === valueRepeat) {
        this.returnData();
      }
    });
  };

  returnData(
    value: any = this.state.value,
    valueRepeat: any = (this.state as NewPasswordFieldState).valueRepeat
  ): void {
    if (value === valueRepeat) super.returnData(value);
  }

  protected repeatProps(): Record<string, any> {
    const {
      labelClasses,
      controlClasses,
      disabled,
      readOnly,
      autoComplete,
      pattern,
      min,
      max,
      step,
      noValidate,
      dir,
      minLength,
      maxLength,
      first,
      floating,
      labelRepeat,
      placeholderRepeat,
      errorMessageRepeat,
    } = this.props;
    return {
      name: this.repeatName,
      type: "password",
      label: labelRepeat,
      placeholder: placeholderRepeat,
      errorMessage: errorMessageRepeat,
      required: true,
      value: (this.state as NewPasswordFieldState).valueRepeat ?? "",
      labelClasses,
      controlClasses,
      disabled,
      readOnly,
      autoComplete,
      pattern,
      min,
      max,
      step,
      noValidate,
      dir,
      minLength,
      maxLength,
      first,
      floating,
      wrapper: false,
    };
  }

  protected mutateSection(id: string, section: any): any {
    switch (id) {
      case "inlineWrapper":
        return { active: !!this.props.inlineFields };
      case "stackedWrapper":
        return { active: !this.props.inlineFields };
      case "repeat":
        return this.repeatProps();
      case "divider":
        return {
          classes: [
            section?.classes,
            this.props.dividerClasses,
          ]
            .filter(Boolean)
            .join(" "),
          content: undefined,
        };
      default:
        return {};
    }
  }
}
