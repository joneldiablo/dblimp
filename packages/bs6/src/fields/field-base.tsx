import React, { createRef } from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
  defineStyleContract,
  containerStyle,
  tokenStyle,
  emitEvent,
  extractNodeString,
} from "@dblimp/core";

import "./fields.css";

export interface FieldOption {
  active?: boolean;
  classes?: string;
  disabled?: boolean;
  divider?: boolean;
  hidden?: boolean;
  label?: React.ReactNode | boolean | object | string;
  labelClasses?: string;
  readOnly?: boolean;
  title?: string;
  value?: any;
  [key: string]: any;
}

export interface NewPasswordFieldPattern {
  pattern: string;
  errorMessage: string | React.ReactNode;
}

export interface FieldProps extends JsonRenderComponentProps {
  accept?: string;
  autoComplete?: string | boolean;
  checkValidity?: (value: any) => boolean;
  cols?: number;
  controlClasses?: string | string[];
  data?: any;
  default?: any;
  dir?: string;
  disabled?: boolean;
  divisor?: string;
  dividerClasses?: string;
  errorMessage?: string | boolean | React.ReactNode;
  errorMessageRepeat?: React.ReactNode;
  first?: "label" | "control";
  floating?: boolean;
  forceUseFilter?: boolean;
  format?: string;
  from?: Record<string, any>;
  groupClasses?: string;
  hidden?: boolean;
  id?: string;
  inline?: boolean;
  inlineControlClasses?: string | string[];
  inlineFields?: boolean;
  label?: string | React.ReactNode;
  labelClasses?: string | string[];
  labelInline?: boolean;
  labelRepeat?: string | React.ReactNode;
  labels?: any;
  list?: string;
  max?: string | number;
  maxItems?: number;
  maxLength?: number;
  maxSize?: string | number;
  message?: string | boolean | React.ReactNode;
  messageClasses?: string | string[];
  min?: string | number;
  minLength?: number;
  multiple?: boolean;
  mutations?: (sectionName: string, section: any) => any;
  noValidate?: boolean;
  optionClasses?: string | string[];
  options?: FieldOption[];
  pattern?: string;
  patterns?: NewPasswordFieldPattern[];
  paginationClasses?: string | string[];
  placeholder?: string | React.ReactNode;
  placeholderRepeat?: string;
  readOnly?: boolean;
  required?: boolean;
  rows?: number;
  step?: string | number;
  texts?: Record<string, string>;
  to?: Record<string, any>;
  total?: number;
  firstBtn?: boolean;
  previusBtn?: boolean;
  nextBtn?: boolean;
  lastBtn?: boolean;
  type?: string;
  value?: any;
  zip?: boolean | number;
  _propsControl?: Record<string, unknown>;
}

export interface FieldState extends JsonRenderComponentState {
  value?: any;
  error?: any;
  options?: FieldOption[];
  pristine?: boolean;
  dirty?: boolean;
}

export const joinClasses = (...inputs: any[]): string => {
  const out: string[] = [];
  const add = (value: any) => {
    if (!value) return;
    if (typeof value === "string") {
      out.push(...value.split(/\s+/).filter(Boolean));
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(add);
      return;
    }
    if (typeof value === "object") {
      Object.entries(value).forEach(([key, active]) => {
        if (active) add(key);
      });
    }
  };
  inputs.forEach(add);
  return Array.from(new Set(out)).join(" ");
};

/**
 * Base JSON template for field composition. Subclasses may reuse it or provide
 * a custom template with the same section ids (`label`, `control`, `error`,
 * `message`, `extra`) so shared mutations keep working.
 */
export const createFieldTemplate = (
  options: { rootTag?: string | false; rootClasses?: string } = {}
): ComponentTemplateSchema => ({
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: options.rootTag === undefined ? "div" : options.rootTag,
      wrapper: false,
      classes: joinClasses("dbl-field-root", options.rootClasses),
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
        extra: {
          name: ["$props/name", "extra"],
          tag: "div",
          classes: "dbl-field-extra",
        },
      },
    },
  },
  definitions: {},
});

export const fieldTemplate = createFieldTemplate();

/**
 * Schema-first field base. UI composition comes from `static template` rendered
 * by `JsonRenderComponent`; input/file/editor behavior stays imperative.
 *
 * Events flow through the `eventHandler` contract using `change.<name>`,
 * `update.<name>`, `invalid.<name>`, `focus.<name>` and `ready.<name>` with
 * `{ [name]: detail }` envelopes. The legacy raw `<name>` channel is also
 * emitted (debounced) for compatibility with existing `Form`/`FormContainer`
 * consumers; new code should subscribe to `change.<name>`.
 */
export default class FieldBase<
  TProps extends FieldProps = FieldProps,
  TState extends FieldState = FieldState
> extends JsonRenderComponent<TProps, TState> {
  static jsClass = "FieldBase";
  static template: ComponentTemplateSchema = fieldTemplate;
  static defaultProps: Partial<FieldProps> = {
    ...JsonRenderComponent.defaultProps,
    type: "text",
    default: "",
    value: "",
    first: "label",
    floating: true,
  };
  static events = {
    change: {
      description: "Field value changed",
      payload: { value: "Current field value" },
    },
    update: {
      description: "Incoming value/state update",
      payload: { value: "Next field value" },
    },
    invalid: {
      description: "Field failed validation",
      payload: { value: "Invalid field value" },
    },
    focus: {
      description: "Field received focus",
      payload: {},
    },
    ready: {
      description: "Field mounted and is ready",
      payload: {},
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-control-min-width": "0",
      "field-option-gap": "0.5rem",
    },
    slots: ["root", "label", "control", "error", "message", "extra"],
  });

  /**
   * Field templates render their own control/children sections; appending
   * `props.children` outside the template duplicates addons/content.
   */
  override get childrenIn(): string | boolean {
    return true;
  }

  unique = Math.random().toString(36).slice(2, 10);
  input: React.RefObject<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
  >;
  timeoutReturnData?: ReturnType<typeof setTimeout>;
  timeoutRevalidate?: ReturnType<typeof setTimeout>;
  _reset = false;

  constructor(props: TProps) {
    super(props);
    this.classes = "dbl-field";
    const contract = (this.constructor as typeof FieldBase).styleContract;
    if (contract) {
      this.style = {
        ...containerStyle(contract, props.name),
        ...tokenStyle(contract.tokens),
      };
    }
    this.input = createRef<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >();
    this.onChange = this.onChange.bind(this);
    this.onInvalid = this.onInvalid.bind(this);
    this.onUpdate = this.onUpdate.bind(this);
    const initialValue =
      props.value !== undefined && props.value !== null && props.value !== ""
        ? props.value
        : props.default;
    Object.assign(this.state, {
      value: initialValue,
      options: props.options,
      error: false,
      pristine: true,
      dirty: false,
    });
  }

  componentDidMount(): void {
    super.componentDidMount();
    this.off("update." + this.props.name);
    this.on("update." + this.props.name, this.onUpdate);
    this.emit("ready", {});
  }

  componentWillUnmount(): void {
    clearTimeout(this.timeoutReturnData);
    clearTimeout(this.timeoutRevalidate);
    super.componentWillUnmount();
  }

  protected sectionId(sectionName: string): string {
    const prefix = `${this.props.name}-`;
    return sectionName.startsWith(prefix)
      ? sectionName.slice(prefix.length)
      : sectionName;
  }

  protected baseSectionMutation(id: string, section: any): any {
    const { inline, floating, placeholder, label } = this.props;
    switch (id) {
      case "root": {
        const rootClasses = joinClasses(
          "dbl-field-root",
          section?.classes,
          inline ? "dbl-field-inline d-flex align-items-center" : "",
          floating && placeholder && !label ? "form-floating" : ""
        );
        return { classes: rootClasses };
      }
      case "label": {
        if (!this.labelVisible) return { active: false };
        const labelClasses = joinClasses(
          "dbl-field-label",
          inline ? "py-2" : "form-label",
          section?.classes,
          this.props.labelClasses
        );
        return {
          active: true,
          classes: labelClasses,
          _props: {
            htmlFor: this.props.name,
            style: this.props.disabled ? { opacity: 0.9 } : undefined,
          },
          content: this.labelContent,
        };
      }
      case "control": {
        if (section && section.content !== undefined) return {};
        return { content: this.controlContent };
      }
      case "error": {
        if (!this.errorVisible) return { active: false };
        return {
          active: true,
          classes: joinClasses(
            "dbl-field-error m-1 lh-1",
            section?.classes
          ),
          content: this.errorContent,
        };
      }
      case "message": {
        if (!this.props.message) return { active: false };
        return {
          active: true,
          classes: joinClasses(
            "dbl-field-message m-1 lh-1",
            section?.classes,
            this.props.messageClasses
          ),
          content: React.createElement(
            "small",
            {},
            this.props.message as React.ReactNode
          ),
        };
      }
      case "extra": {
        if (!this.props.children) return { active: false };
        return {
          active: true,
          classes: joinClasses("dbl-field-extra", section?.classes),
          content: this.props.children,
        };
      }
      default:
        return {};
    }
  }

  protected mutateSection(_id: string, _section: any): any {
    return {};
  }

  mutations(sectionName: string, section: any): any {
    const id = this.sectionId(sectionName);
    const base = this.baseSectionMutation(id, section) || {};
    const custom = this.mutateSection(id, section) || {};
    const userMutation =
      typeof this.props.mutations === "function"
        ? this.props.mutations(sectionName, section)
        : undefined;
    const merged: Record<string, any> = {
      ...base,
      ...custom,
      ...(userMutation && typeof userMutation === "object"
        ? userMutation
        : {}),
    };
    merged.classes = joinClasses(
      base.classes,
      custom.classes,
      userMutation?.classes
    ) || section?.classes;
    return merged;
  }

  /**
   * Disable the generic base `Component` DOM event bridge on field roots so
   * business interactions emit only through the normalized field events.
   * Explicit `_props` handlers still win when supplied by the project.
   */
  protected get componentProps(): Record<string, any> | undefined {
    return {
      onChange: undefined,
      onClick: undefined,
      onMouseOver: undefined,
      onMouseOut: undefined,
      onMouseEnter: undefined,
      onMouseLeave: undefined,
      onKeyDown: undefined,
      onLoad: undefined,
      ...(this.props._props || {}),
    };
  }

  get labelVisible(): boolean {
    const { label, placeholder, floating } = this.props;
    return !!(label || (floating && placeholder));
  }

  get labelContent(): React.ReactNode {
    const { label, placeholder, required } = this.props;
    return React.createElement(
      React.Fragment,
      {},
      label ? label : placeholder,
      required &&
        React.createElement(
          "b",
          {
            title: "Este campo es indispensable",
            className: "text-inherit",
          },
          " *"
        )
    );
  }

  get controlContent(): React.ReactNode {
    return this.inputNode;
  }

  get errorVisible(): boolean {
    return !!(this.state.error && this.props.errorMessage);
  }

  get errorContent(): React.ReactNode {
    return React.createElement(
      "small",
      { className: "text-danger" },
      this.props.errorMessage as React.ReactNode
    );
  }

  get type(): string {
    return this.props.type || "text";
  }

  get inputProps(): Record<string, any> {
    const {
      disabled,
      readOnly,
      accept,
      minLength,
      required,
      name,
      controlClasses,
      maxLength,
      list,
      placeholder: prePlaceholder,
      step,
      noValidate,
      multiple,
      autoComplete,
      min,
      max,
      pattern,
      dir,
      _propsControl = {},
      hidden,
    } = this.props;
    const { value, error } = this.state as FieldState;
    const cn = ["form-control"];
    if (controlClasses) cn.push(controlClasses as any);
    if (error) cn.push("is-invalid");
    let autocomplete = autoComplete;
    let list1 = list;
    if (autoComplete === false) {
      autocomplete = "off";
      list1 = "autocompleteOff";
    }
    const placeholder = prePlaceholder
      ? extractNodeString(prePlaceholder)
      : null;
    return {
      id: name,
      name,
      autoComplete: autocomplete,
      list: list1,
      pattern,
      placeholder,
      hidden,
      required,
      type: this.type,
      value: value ?? "",
      className: joinClasses(cn),
      min,
      max,
      step,
      noValidate,
      disabled,
      readOnly,
      ref: this.input,
      dir,
      accept,
      multiple,
      maxLength,
      minLength,
      onChange: this.onChange,
      onInvalid: this.onInvalid,
      onFocus: this.onFocus,
      ..._propsControl,
    };
  }

  get inputNode(): React.ReactNode {
    return React.createElement("input", { ...this.inputProps });
  }

  get labelNode(): React.ReactNode {
    const labelClasses = joinClasses(
      "dbl-field-label",
      this.props.inline ? "py-2" : "form-label",
      this.props.labelClasses
    );
    return React.createElement(
      "label",
      {
        className: labelClasses,
        htmlFor: this.props.name,
        style: this.props.disabled ? { opacity: 0.9 } : undefined,
      },
      this.labelContent
    );
  }

  get errorMessageNode(): React.ReactNode {
    if (!this.errorVisible) return false;
    return React.createElement(
      "p",
      { className: "dbl-field-error m-1 lh-1" },
      this.errorContent
    );
  }

  get messageNode(): React.ReactNode {
    if (!this.props.message) return false;
    return React.createElement(
      "p",
      {
        className: joinClasses(
          "dbl-field-message m-1 lh-1",
          this.props.messageClasses
        ),
      },
      React.createElement(
        "small",
        {},
        this.props.message as React.ReactNode
      )
    );
  }

  isInvalid(value: any = this.state.value): boolean {
    const { checkValidity, pattern, required } = this.props;
    const input = this.input.current;
    let inputValid = true;
    if (input && typeof input.setCustomValidity === "function") {
      input.setCustomValidity("");
    }
    if (input && typeof input.checkValidity === "function") {
      inputValid = input.checkValidity();
    }
    let valueInvalid = Array.isArray(value) ? value.length === 0 : !value;
    if (typeof value === "boolean" || typeof value === "number") {
      valueInvalid = false;
    }
    let error = !inputValid || (!!required && valueInvalid);
    if (!error && typeof checkValidity === "function") {
      error = !checkValidity(value);
    } else if (!error && pattern) {
      error = !new RegExp(pattern, "i").test(String(value ?? ""));
    }
    if (!required && !value) error = false;
    if (error && input && typeof input.setCustomValidity === "function") {
      const errorMessage = extractNodeString(this.props.errorMessage);
      if (errorMessage) input.setCustomValidity(errorMessage);
    }
    return error;
  }

  returnData(value: any = this.state.value, extra?: any): void {
    const { name, id, data } = this.props;
    const { error } = this.state as FieldState;
    const toDispatch: Record<string, any> = { [name]: value };
    if (id) toDispatch.id = id;
    if (data) toDispatch.data = data;
    if (extra && typeof extra === "object") {
      toDispatch.extra = extra;
    }
    if (this._reset) {
      this._reset = false;
      return;
    }
    if (!error) {
      this.emit("change", value);
      clearTimeout(this.timeoutReturnData);
      this.timeoutReturnData = setTimeout(() => {
        emitEvent(name, toDispatch);
      }, 300);
    }
  }

  onChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ): void {
    const value = (e.target as HTMLInputElement).value;
    const error = this.isInvalid(value);
    this.setState(
      {
        value,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => this.returnData()
    );
  }

  onInvalid(): void {
    const { name, required } = this.props;
    const { value } = this.state as FieldState;
    if (!required && !value) return;
    this.setState({ error: true } as any, () => {
      this.emit("invalid", value);
    });
  }

  onUpdate(updateObj: any): void {
    let updates = updateObj;
    if (updates === null || typeof updates !== "object") {
      updates = { value: updates };
    }
    const { value, options, error, reset, clear } = updates;
    const newState: Partial<FieldState> = {};
    if (typeof value !== "undefined") {
      newState.value = value !== null ? value : this.props.default;
      newState.dirty = newState.value === this.props.default;
      newState.pristine = newState.value !== this.props.default;
    }
    if (options) newState.options = options;
    if (typeof error === "boolean") {
      newState.error = error;
      let message = "";
      if (error) message = extractNodeString(this.props.errorMessage);
      const input = this.input.current;
      if (input && typeof input.setCustomValidity === "function") {
        input.setCustomValidity(message);
      }
    }
    if (clear) {
      newState.value = newState.value ?? this.props.default;
      this.setState(newState as any);
      return;
    }
    if (reset) {
      newState.value = newState.value ?? this.props.default;
      this._reset = true;
      this.setState(newState as any, () => this.returnData());
      return;
    }
    this.setState(newState as any, () => {
      if (value === undefined) return;
      clearTimeout(this.timeoutRevalidate);
      this.timeoutRevalidate = setTimeout(() => {
        const err = this.isInvalid(value);
        if (this.state.error !== err) this.setState({ error: err } as any);
      }, 300);
    });
  }

  onFocus = (): void => {
    this.emit("focus", undefined);
  };
}
