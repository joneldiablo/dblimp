import React, { createRef } from "react";
import Strength from "bootstrap/js/dist/strength.js";

import { defineStyleContract } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export type PasswordStrengthLevel = "weak" | "fair" | "good" | "strong";

export interface PasswordStrengthFieldProps extends FieldProps {
  /** Number of visual segments (default 4). */
  segments?: number;
  /** Pass-through Strength plugin options (`messages`, `thresholds`, `weights`, `scorer`, `minLength`). */
  strengthOptions?: Record<string, any>;
}

export interface PasswordStrengthFieldState extends FieldState {}

/**
 * Bootstrap 6 password field with the native Strength meter (`.strength`,
 * `.strength-segment`, `.strength-text`). Emits standard field events plus
 * `strength.<name>` with `{ strength, score }` whenever the strength changes.
 */
export default class PasswordStrengthField<
  TProps extends PasswordStrengthFieldProps = PasswordStrengthFieldProps,
  TState extends PasswordStrengthFieldState = PasswordStrengthFieldState
> extends Field<TProps, TState> {
  static jsClass = "PasswordStrengthField";
  static template = Field.template;
  static defaultProps: Partial<PasswordStrengthFieldProps> = {
    ...Field.defaultProps,
    type: "password",
    default: "",
    segments: 4,
    strengthOptions: {},
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "var(--field-gap, 0.375rem)",
      "field-strength-height": "var(--strength-height, 0.375rem)",
    },
    slots: ["root", "label", "control", "error", "message"],
  });
  static events = {
    ...Field.events,
    strength: {
      description: "Password strength level changed.",
      payload: { strength: "string|null", score: "number" },
    },
  };

  protected strengthRef = createRef<HTMLDivElement>();
  protected strengthInstance: Strength | null = null;
  protected strengthListeners: Array<() => void> = [];

  get type(): string {
    return this.props.type || "password";
  }

  get controlContent(): React.ReactNode {
    const { name, segments = 4, label, placeholder } = this.props;
    const { error } = this.state as FieldState;
    const count = Math.max(1, Number(segments) || 4);
    return React.createElement(
      React.Fragment,
      {},
      React.createElement("input", {
        ...this.inputProps,
        type: this.type,
        className: joinClasses(this.inputProps.className, error ? "is-invalid" : ""),
        "data-testid": `${name}-password-input`,
      }),
      React.createElement(
        "div",
        {
          ref: this.strengthRef,
          className: "strength",
          "aria-label": `${typeof label === "string" ? label : name} strength`,
          "data-testid": `${name}-strength`,
        },
        ...Array.from({ length: count }, (_, index) =>
          React.createElement("div", {
            key: index,
            className: "strength-segment",
          })
        )
      ),
      React.createElement("span", {
        className: "strength-text",
        "data-testid": `${name}-strength-text`,
      })
    );
  }

  protected handleStrengthChange = (event: any): void => {
    this.emit("strength", {
      strength: event?.strength ?? null,
      score: Number(event?.score ?? 0),
    });
  };

  protected disposeStrength(): void {
    this.strengthListeners.forEach((cleanup) => cleanup());
    this.strengthListeners = [];
    const el = this.strengthRef.current;
    if (el) el.removeEventListener("strengthChange.bs.strength", this.handleStrengthChange);
    try {
      this.strengthInstance?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.strengthInstance = null;
  }

  protected initStrength(): void {
    const el = this.strengthRef.current;
    const input = this.input.current as HTMLInputElement | null;
    if (!el || this.strengthInstance) return;
    try {
      this.strengthInstance = new Strength(el, {
        ...(this.props.strengthOptions ?? {}),
        input: input ?? undefined,
      } as any);
      el.addEventListener("strengthChange.bs.strength", this.handleStrengthChange);
    } catch (error) {
      console.warn("[PasswordStrengthField] Unable to initialize Strength plugin", error);
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.initStrength();
  }

  override componentDidUpdate(prevProps: TProps, prevState: TState): void {
    if (prevProps.strengthOptions !== this.props.strengthOptions) {
      this.disposeStrength();
      this.initStrength();
      return;
    }
    if (prevState.value !== this.state.value && this.strengthInstance) {
      try {
        this.strengthInstance.evaluate();
      } catch {
        /* ignore plugin errors when evaluating strength */
      }
    }
  }

  override componentWillUnmount(): void {
    this.disposeStrength();
    super.componentWillUnmount();
  }
}
