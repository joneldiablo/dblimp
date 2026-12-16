import React from "react";
import type { Editor } from "@tiptap/react";
import {
  JsonRenderComponent,
  containerStyle,
  defineStyleContract,
  tokenStyle,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import {
  normalizeVariables,
  type MediaUploader,
  type TemplateEditorChangeDetail,
  type TemplateUploadDetail,
  type TemplateVariable,
  type TemplateVariableInput,
  type TemplateVariableSyntax,
} from "./html-utils";
import { TemplateEditorSurface } from "./surface";
import "./style.css";

export type {
  MediaUploader,
  MediaUploadContext,
  MediaUploadResult,
  TemplateEditorChangeDetail,
  TemplateUploadDetail,
  TemplateUploadFileInfo,
  TemplateVariable,
  TemplateVariableInput as TemplateVariableOption,
  TemplateVariableInput,
  TemplateVariableSyntax,
} from "./html-utils";
export { TemplateEditorSurface } from "./surface";

export interface TemplateEditorProps extends JsonRenderComponentProps {
  /** Initial/current HTML value. */
  value?: string;
  /** Alias for `value`. */
  html?: string;
  default?: string;
  variables?: TemplateVariableInput[];
  mediaUploader?: MediaUploader;
  accept?: string;
  multiple?: boolean;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  minHeight?: number | string;
  maxHeight?: number | string;
  toolbar?: boolean;
  variableBar?: boolean;
  allowSourceMode?: boolean;
  variableSyntax?: TemplateVariableSyntax;
  toolbarClasses?: string;
  contentClasses?: string;
  editorClasses?: string;
  onChange?: (detail: TemplateEditorChangeDetail) => void;
  onUpload?: (detail: TemplateUploadDetail) => void;
  onInsertVariable?: (variable: TemplateVariable) => void;
  onReady?: (editor: Editor | null) => void;
  onFocus?: () => void;
  emitEvents?: boolean;
}

export interface TemplateEditorState extends JsonRenderComponentState {
  value: string;
}

export interface EditorFieldProps extends TemplateEditorProps {
  label?: React.ReactNode;
  labelClasses?: string;
  message?: string | boolean | React.ReactNode;
  messageClasses?: string;
  errorMessage?: string | boolean | React.ReactNode;
  required?: boolean;
  checkValidity?: (detail: TemplateEditorChangeDetail) => boolean;
}

const editorTemplate: ComponentTemplateSchema = {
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
 * Imperative TipTap widget wrapped as a schema-first DBLimp component.
 * Selected HTML is emitted as clean basic HTML (with `{variable}` tokens) and
 * media uploads emit `upload.start/progress/end/error.<name>` events.
 */
export default class TemplateEditor<
  TProps extends TemplateEditorProps = TemplateEditorProps,
  TState extends TemplateEditorState = TemplateEditorState
> extends JsonRenderComponent<TProps, TState> {
  static override jsClass = "TemplateEditor";
  static override template = editorTemplate;
  static override slots: string[] = [];

  static override defaultProps: Partial<TemplateEditorProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "template-editor",
    value: "",
    variables: [],
    accept: "image/*",
    multiple: false,
    placeholder: "Escribe tu plantilla…",
    toolbar: true,
    variableBar: true,
    allowSourceMode: true,
    variableSyntax: "single",
    emitEvents: true,
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "editor-min-height": "220px",
      "editor-radius": "0.5rem",
      "editor-border-color": "var(--bs-border-color, #dee2e6)",
      "editor-toolbar-bg": "var(--bs-tertiary-bg, #f8f9fa)",
    },
    slots: ["root", "toolbar", "variables", "content", "source", "status"],
  });

  static override events = {
    change: {
      description: "Template HTML changed",
      payload: {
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
    insertVariable: {
      description: "A variable chip was inserted at the cursor",
      payload: { key: "string", label: "string" },
    },
    "upload.start": {
      description: "Media upload started",
      payload: { id: "string", file: "{ name, size, type }" },
    },
    "upload.progress": {
      description: "Media upload progress (0-100)",
      payload: { id: "string", progress: "number" },
    },
    "upload.end": {
      description: "Media upload finished and image was inserted",
      payload: { id: "string", url: "string", media: "object" },
    },
    "upload.error": {
      description: "Media upload failed",
      payload: { id: "string", error: "string" },
    },
    focus: { description: "Editor received focus", payload: {} },
    ready: { description: "Editor mounted and ready", payload: {} },
  };

  constructor(props: TProps) {
    super(props);
    this.classes = "dbl-template-editor-host";
    const contract = (this.constructor as typeof TemplateEditor).styleContract;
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
    Object.assign(this.state, { value: String(initial ?? "") });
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
      this.setState({ value: next } as any);
    }
  }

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
    this.setState({ value: next } as any);
  };

  protected handleEditorChange = (detail: TemplateEditorChangeDetail): void => {
    if (this.state.value !== detail.html) {
      this.setState({ value: detail.html } as any);
    }
    this.props.onChange?.(detail);
    if (this.props.emitEvents !== false) {
      this.emit("change", detail);
    }
  };

  protected handleUploadEvent = (detail: TemplateUploadDetail): void => {
    this.props.onUpload?.(detail);
    if (this.props.emitEvents !== false) {
      this.emit(`upload.${detail.phase}`, detail);
    }
  };

  protected handleInsertVariable = (variable: TemplateVariable): void => {
    this.props.onInsertVariable?.(variable);
    if (this.props.emitEvents !== false) {
      this.emit("insertVariable", {
        key: variable.key,
        label: variable.label ?? variable.key,
      });
    }
  };

  protected handleReady = (editor: Editor | null): void => {
    this.props.onReady?.(editor);
  };

  protected handleFocus = (): void => {
    this.props.onFocus?.();
    if (this.props.emitEvents !== false) {
      this.emit("focus", {});
    }
  };

  override mutations(sectionName: string, section: any): any {
    const prefix = `${this.props.name}-`;
    const id = sectionName.startsWith(prefix)
      ? sectionName.slice(prefix.length)
      : sectionName.split("-").pop();
    if (id === "root") {
      const variables = normalizeVariables(this.props.variables);
      return {
        content: React.createElement(TemplateEditorSurface, {
          key: `${this.props.name}-surface`,
          name: this.props.name,
          value: String(this.state.value ?? ""),
          variables,
          variableSyntax: this.props.variableSyntax ?? "single",
          mediaUploader: this.props.mediaUploader,
          accept: this.props.accept ?? "image/*",
          multiple: !!this.props.multiple,
          placeholder: this.props.placeholder ?? "Escribe tu plantilla…",
          disabled: !!this.props.disabled,
          readOnly: !!this.props.readOnly,
          minHeight: this.props.minHeight,
          maxHeight: this.props.maxHeight,
          toolbar: this.props.toolbar !== false,
          variableBar: this.props.variableBar !== false,
          allowSourceMode: this.props.allowSourceMode !== false,
          toolbarClasses: this.props.toolbarClasses,
          contentClasses: this.props.contentClasses,
          editorClasses: this.props.editorClasses,
          onChange: this.handleEditorChange,
          onUploadEvent: this.handleUploadEvent,
          onInsertVariable: this.handleInsertVariable,
          onReady: this.handleReady,
          onFocus: this.handleFocus,
        }),
      };
    }
    return super.mutations(sectionName, section);
  }
}

export { TemplateEditor };
