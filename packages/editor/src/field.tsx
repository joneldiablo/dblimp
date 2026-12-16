import React from "react";

import {
  JsonRenderComponent,
  containerStyle,
  defineStyleContract,
  tokenStyle,
  type ComponentTemplateSchema,
  type JsonRenderComponentState,
} from "@dblimp/core";

import TemplateEditor, {
  type TemplateEditorChangeDetail,
  type TemplateEditorProps,
  type TemplateUploadDetail,
} from "./editor";
import {
  extractVariableKeysFromHtml,
  getVariableDelimiters,
  type TemplateVariable,
} from "./html-utils";
import "./style.css";
import { joinClasses, stripHtml } from "./utils";

export interface TemplateEditorFieldProps extends TemplateEditorProps {
  label?: React.ReactNode;
  labelClasses?: string;
  message?: string | boolean | React.ReactNode;
  messageClasses?: string;
  errorMessage?: string | boolean | React.ReactNode;
  required?: boolean;
  checkValidity?: (detail: TemplateEditorChangeDetail) => boolean;
}

export interface TemplateEditorFieldState extends JsonRenderComponentState {
  value: string;
  error: boolean;
  pristine: boolean;
  dirty: boolean;
}

const fieldTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: false,
      wrapper: false,
    },
  },
  definitions: {},
};

/**
 * Form-ready field wrapper around `TemplateEditor` with label, help message,
 * validation and standard `change`/`update`/`invalid` field events.
 */
export default class TemplateEditorField<
  TProps extends TemplateEditorFieldProps = TemplateEditorFieldProps,
  TState extends TemplateEditorFieldState = TemplateEditorFieldState
> extends JsonRenderComponent<TProps, TState> {
  static override jsClass = "TemplateEditorField";
  static override template = fieldTemplate;
  static override slots: string[] = [];
  static override dependencies = { TemplateEditor };

  static override defaultProps: Partial<TemplateEditorFieldProps> = {
    ...TemplateEditor.defaultProps,
    name: "template-editor-field",
    label: "",
    message: "",
    errorMessage: "",
    required: false,
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  static override events = {
    ...TemplateEditor.events,
    change: {
      description: "Template HTML changed (field payload includes value/html)",
      payload: {
        value: "string",
        html: "string",
        json: "object",
        text: "string",
        variables: "string[]",
      },
    },
    update: {
      description: "Incoming value/state update",
      payload: { value: "string", reset: "boolean", clear: "boolean" },
    },
    invalid: {
      description: "Field failed validation",
      payload: { value: "string", detail: "object" },
    },
  };

  constructor(props: TProps) {
    super(props);
    this.classes = "dbl-template-field";
    const contract = (
      this.constructor as typeof TemplateEditorField
    ).styleContract;
    if (contract) {
      this.style = {
        ...containerStyle(contract, props.name),
        ...tokenStyle(contract.tokens),
      };
    }
    const initial =
      props.value !== undefined && props.value !== null && props.value !== ""
        ? props.value
        : props.html !== undefined && props.html !== null && props.html !== ""
          ? props.html
          : props.default ?? "";
    Object.assign(this.state, {
      value: String(initial ?? ""),
      error: false,
      pristine: true,
      dirty: false,
    });
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.off(`update.${this.props.name}`);
    this.on(`update.${this.props.name}`, this.onUpdate);
    this.emit("ready", {});
  }

  override componentDidUpdate(prevProps: TProps): void {
    let next: string | undefined;
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      next = String(this.props.value ?? "");
    } else if (
      prevProps.html !== this.props.html &&
      this.props.html !== undefined
    ) {
      next = String(this.props.html ?? "");
    }
    if (next !== undefined && next !== this.state.value) {
      this.setState({ value: next, error: false } as any);
    }
  }

  protected override get componentProps(): Record<string, any> | undefined {
    return {
      onChange: undefined,
      onClick: undefined,
      onKeyDown: undefined,
      onFocus: undefined,
      ...(this.props._props || {}),
    };
  }

  protected evaluateError(detail: TemplateEditorChangeDetail): boolean {
    const text = detail.text?.trim() ?? "";
    const empty = !text && !stripHtml(detail.html || "").trim();
    let error = !!this.props.required && empty;
    if (!error && typeof this.props.checkValidity === "function") {
      error = !this.props.checkValidity(detail);
    }
    return error;
  }

  protected handleChange = (detail: TemplateEditorChangeDetail): void => {
    const error = this.evaluateError(detail);
    const payload = { ...detail, value: detail.html };
    this.setState(
      {
        value: detail.html,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () => {
        if (error) this.emit("invalid", payload);
        else this.emit("change", payload);
      }
    );
    this.props.onChange?.(detail);
  };

  protected handleUpload = (detail: TemplateUploadDetail): void => {
    this.props.onUpload?.(detail);
    this.emit(`upload.${detail.phase}`, detail);
  };

  protected handleInsertVariable = (variable: TemplateVariable): void => {
    this.props.onInsertVariable?.(variable);
    this.emit("insertVariable", {
      key: variable.key,
      label: variable.label ?? variable.key,
    });
  };

  protected handleFocus = (): void => {
    this.props.onFocus?.();
    this.emit("focus", {});
  };

  protected onUpdate = (payload: any): void => {
    let updates: Record<string, any>;
    if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
      updates = { value: payload };
    } else {
      updates = payload;
    }
    if (
      !("value" in updates) &&
      !("html" in updates) &&
      !("reset" in updates) &&
      !("clear" in updates)
    ) {
      return;
    }
    let next: string | undefined;
    if (updates.reset) next = String(this.props.default ?? "");
    else if (updates.clear) next = "";
    else if (updates.html !== undefined) next = String(updates.html ?? "");
    else if (updates.value !== undefined) {
      const raw = updates.value;
      next =
        raw && typeof raw === "object" && typeof raw.html === "string"
          ? raw.html
          : String(raw ?? "");
    }
    if (next === undefined) return;
    this.setState({ value: next, error: false } as any);
  };

  override mutations(sectionName: string, section: any): any {
    const prefix = `${this.props.name}-`;
    const id = sectionName.startsWith(prefix)
      ? sectionName.slice(prefix.length)
      : sectionName.split("-").pop();
    if (id === "root") {
      const { label, message, errorMessage, required, labelClasses, messageClasses } =
        this.props;
      const delimiters = getVariableDelimiters(
        this.props.variableSyntax ?? "single"
      );
      const labelNode = label
        ? React.createElement(
            "label",
            {
              key: "label",
              className: joinClasses(
                "dbl-template-field-label",
                labelClasses
              ),
              htmlFor: `${this.props.name}-editor`,
            },
            label,
            required
              ? React.createElement(
                  "b",
                  { className: "dbl-template-field-required", title: "Requerido" },
                  " *"
                )
              : null
          )
        : null;

      const editorNode = React.createElement(TemplateEditor, {
        key: "editor",
        name: `${this.props.name}-editor`,
        value: String(this.state.value ?? ""),
        variables: this.props.variables,
        variableSyntax: this.props.variableSyntax,
        mediaUploader: this.props.mediaUploader,
        accept: this.props.accept,
        multiple: this.props.multiple,
        placeholder: this.props.placeholder,
        disabled: this.props.disabled,
        readOnly: this.props.readOnly,
        minHeight: this.props.minHeight,
        maxHeight: this.props.maxHeight,
        toolbar: this.props.toolbar,
        variableBar: this.props.variableBar,
        allowSourceMode: this.props.allowSourceMode,
        toolbarClasses: this.props.toolbarClasses,
        contentClasses: this.props.contentClasses,
        editorClasses: this.props.editorClasses,
        onChange: this.handleChange,
        onUpload: this.handleUpload,
        onInsertVariable: this.handleInsertVariable,
        onFocus: this.handleFocus,
        onReady: this.props.onReady,
        emitEvents: false,
        _props: { id: `${this.props.name}-editor` },
      });

      const errorNode =
        this.state.error && errorMessage
          ? React.createElement(
              "p",
              {
                key: "error",
                className: "dbl-template-field-error",
                role: "alert",
              },
              React.createElement(
                "small",
                {},
                errorMessage === true
                  ? "Template inválido"
                  : (errorMessage as React.ReactNode)
              )
            )
          : null;

      const messageNode = message
        ? React.createElement(
            "p",
            {
              key: "message",
              className: joinClasses(
                "dbl-template-field-message",
                messageClasses
              ),
            },
            React.createElement("small", {}, message as React.ReactNode)
          )
        : null;

      // Keep the children value referenced for completeness of HTML extraction.
      void extractVariableKeysFromHtml(this.state.value || "", delimiters);
      return {
        content: React.createElement(
          React.Fragment,
          {},
          labelNode,
          editorNode,
          errorNode,
          messageNode
        ),
      };
    }
    return super.mutations(sectionName, section);
  }
}

export { TemplateEditorField };
