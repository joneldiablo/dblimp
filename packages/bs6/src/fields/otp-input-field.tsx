import React, { createRef } from "react";
import OtpInput from "bootstrap/js/dist/otp-input.js";

import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export type OtpInputType = "numeric" | "alphanumeric" | "alpha";

export interface OTPInputFieldProps extends FieldProps {
  /** Number of OTP slots (default 6). */
  length?: number;
  /** Optional group sizes for separators, e.g. [3, 3]. */
  groups?: number[] | null;
  /** Mask entered characters as bullets. */
  mask?: boolean;
  separator?: string;
  /** Character filter used by the BS6 OTP plugin. */
  otpType?: OtpInputType;
  connected?: boolean;
  otpClasses?: string;
}

export interface OTPInputFieldState extends FieldState {}

/**
 * Bootstrap 6 OTP input field backed by the `otp-input.js` plugin. The plugin
 * renders the visual `.otp-slots` inside the `.otp` wrapper while a real
 * `<input class="otp-input">` captures keyboard, paste and touch input.
 *
 * Emits the standard field events plus `complete.<name>` when all slots fill.
 */
export default class OTPInputField<
  TProps extends OTPInputFieldProps = OTPInputFieldProps,
  TState extends OTPInputFieldState = OTPInputFieldState
> extends Field<TProps, TState> {
  static jsClass = "OTPInputField";
  static template = Field.template;
  static defaultProps: Partial<OTPInputFieldProps> = {
    ...Field.defaultProps,
    default: "",
    length: 6,
    groups: null,
    mask: false,
    separator: "·",
    otpType: "numeric",
    connected: false,
    otpClasses: "",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "var(--field-gap, 0.375rem)",
      "field-otp-gap": "var(--otp-gap, 0.5rem)",
      "field-otp-size": "var(--otp-size, 2.75rem)",
    },
    slots: ["root", "label", "control", "error", "message"],
  });
  static events = {
    ...Field.events,
    complete: {
      description: "OTP value reached the configured length.",
      payload: { value: "string" },
    },
  };

  protected otpRef = createRef<HTMLDivElement>();
  protected otpInstance: OtpInput | null = null;

  get type(): string {
    return "text";
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    const { controlClasses } = this.props;
    const length = this.props.length ?? 6;
    const otpType = this.props.otpType ?? "numeric";
    return {
      ...props,
      type: "text",
      className: joinClasses("otp-input", controlClasses),
      inputMode: otpType === "numeric" ? "numeric" : "text",
      autoComplete: this.props.autoComplete ?? "one-time-code",
      maxLength: length,
      "data-testid": `${this.props.name}-otp-input`,
    };
  }

  get controlContent(): React.ReactNode {
    const { name, connected, otpClasses } = this.props;
    const { error } = this.state as FieldState;
    return React.createElement(
      "div",
      {
        ref: this.otpRef,
        className: joinClasses(
          "otp",
          connected ? "otp-connected" : "",
          error ? "is-invalid" : "",
          otpClasses
        ),
        "data-testid": `${name}-otp`,
      },
      React.createElement("input", { ...this.inputProps })
    );
  }

  protected handleComplete = (event: any): void => {
    const value = String(event?.value ?? this.otpInstance?.getValue() ?? "");
    this.emit("complete", { value });
  };

  protected otpConfig() {
    return {
      length: this.props.length ?? 6,
      groups: this.props.groups ?? null,
      mask: !!this.props.mask,
      separator: this.props.separator ?? "·",
      type: this.props.otpType ?? "numeric",
    };
  }

  protected disposeOtp(): void {
    const el = this.otpRef.current;
    if (el) el.removeEventListener("complete.bs.otpInput", this.handleComplete);
    try {
      this.otpInstance?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.otpInstance = null;
  }

  protected initOtp(): void {
    const el = this.otpRef.current;
    if (!el || this.otpInstance) return;
    try {
      this.otpInstance = new OtpInput(el, this.otpConfig() as any);
      el.addEventListener("complete.bs.otpInput", this.handleComplete);
      this.otpInstance.setValue(String(this.state.value ?? ""));
    } catch (error) {
      console.warn("[OTPInputField] Unable to initialize OTP plugin", error);
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.initOtp();
  }

  override componentDidUpdate(prevProps: TProps, prevState: TState): void {
    const configChanged =
      prevProps.length !== this.props.length ||
      prevProps.groups !== this.props.groups ||
      prevProps.mask !== this.props.mask ||
      prevProps.separator !== this.props.separator ||
      prevProps.otpType !== this.props.otpType;
    if (configChanged) {
      this.disposeOtp();
      this.initOtp();
      return;
    }
    if (prevState.value !== this.state.value && this.otpInstance) {
      const value = String(this.state.value ?? "");
      try {
        this.otpInstance.setValue(value);
      } catch {
        /* ignore plugin errors when syncing values */
      }
    }
  }

  override componentWillUnmount(): void {
    this.disposeOtp();
    super.componentWillUnmount();
  }

  override isInvalid(value: any = this.state.value): boolean {
    const length = this.props.length ?? 6;
    const base = super.isInvalid(value);
    if (base) return true;
    const text = String(value ?? "");
    if (this.props.required && text.length < length) return true;
    return false;
  }
}
