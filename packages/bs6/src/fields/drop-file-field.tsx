import React from "react";
import { defineStyleContract } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

const dropFileTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      classes: "dbl-field-root dbl-field-dropfile card",
      content: {
        body: {
          name: ["$props/name", "body"],
          tag: "div",
          classes: "card-body dbl-drop-file-body position-relative",
          content: {
            label: {
              name: ["$props/name", "label"],
              tag: "label",
              classes: "form-label dbl-field-label",
            },
            dropContent: {
              name: ["$props/name", "dropContent"],
              tag: "div",
              classes: "dbl-field-drop-content",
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
            value: {
              name: ["$props/name", "value"],
              tag: "p",
              classes: "dbl-field-drop-value",
            },
          },
        },
      },
    },
  },
  definitions: {},
};

export interface DropFileFieldProps extends FieldProps {
  onDragOver?: (e: React.DragEvent<HTMLInputElement>) => void;
  onDragLeave?: (e: React.DragEvent<HTMLInputElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLInputElement>) => void;
}

export interface DropFileFieldState extends FieldState {
  valueInput?: string;
  files?: File[];
  localClasses: string;
  localStyles: React.CSSProperties;
}

export default class DropFileField<
  TProps extends DropFileFieldProps = DropFileFieldProps,
  TState extends DropFileFieldState = DropFileFieldState
> extends Field<TProps, TState> {
  static jsClass = "DropFileField";
  static template = dropFileTemplate;
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.375rem",
      "field-drop-min-height": "6rem",
      "field-drop-padding": "0.75rem",
    },
    slots: ["root", "body", "label", "control", "error", "message"],
  });

  constructor(props: TProps) {
    super(props);
    Object.assign(this.state, {
      localClasses: "",
      localStyles: {},
      files: [],
      valueInput: "",
    });
  }

  get type(): string {
    return "file";
  }

  get labelVisible(): boolean {
    return !!(this.props.label && !this.state.value);
  }

  onChange(e: any): void {
    const target = e.target as HTMLInputElement;
    const files = target.files ? Array.from(target.files) : [];
    const value = target.value || "";
    const error = this.isInvalid(value);
    const localClasses = joinClasses(
      "dbl-field-dropfile-state",
      files.length ? "filled" : "",
      error ? "border-danger" : ""
    );
    this.setState(
      {
        value: files.map((f) => f.name).join(", "),
        valueInput: value,
        files,
        error,
        pristine: false,
        dirty: true,
        localClasses,
      } as any,
      () => this.returnData(files)
    );
  }

  onInvalid(): void {
    const { localClasses } = this.state as DropFileFieldState;
    const lc = new Set(joinClasses(localClasses).split(/\s+/).filter(Boolean));
    lc.delete("active");
    lc.delete("filled");
    lc.add("border-danger");
    this.setState(
      {
        error: true,
        localClasses: Array.from(lc).join(" "),
      } as any,
      () => this.emit("invalid", this.state.value)
    );
  }

  onDragover = (e?: React.DragEvent<HTMLInputElement>): void => {
    e?.preventDefault?.();
    const lc = new Set(
      joinClasses(this.state.localClasses).split(/\s+/).filter(Boolean)
    );
    lc.add("active");
    lc.delete("filled");
    lc.delete("border-danger");
    this.setState({ localClasses: Array.from(lc).join(" ") } as any);
    this.props.onDragOver?.(e as React.DragEvent<HTMLInputElement>);
  };

  onDragleave = (e?: React.DragEvent<HTMLInputElement>): void => {
    e?.preventDefault?.();
    const lc = new Set(
      joinClasses(this.state.localClasses).split(/\s+/).filter(Boolean)
    );
    lc.delete("active");
    this.setState({ localClasses: Array.from(lc).join(" ") } as any);
    this.props.onDragLeave?.(e as React.DragEvent<HTMLInputElement>);
  };

  onDrop = (e: React.DragEvent<HTMLInputElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    this.onDragleave(e);
    this.props.onDrop?.(e);
    const files = e.dataTransfer?.files;
    if (files && files.length && this.input.current) {
      try {
        (this.input.current as HTMLInputElement).files = files;
      } catch (_error) {
        // FileList is read-only in some environments; still process the drop.
      }
      this.onChange({
        target: Object.assign(this.input.current, {
          files,
          value: Array.from(files)
            .map((file) => file.name)
            .join(", "),
        }),
      });
    }
  };

  onUpdate(update: any): void {
    const updates =
      update && typeof update === "object" ? update : { value: update };
    const lc = new Set(
      joinClasses(this.state.localClasses).split(/\s+/).filter(Boolean)
    );
    lc.delete("active");
    const newState: Record<string, any> = {};
    if (typeof updates.value !== "undefined" && updates.value !== null) {
      const list = Array.isArray(updates.value)
        ? updates.value
        : updates.value
          ? [updates.value]
          : [];
      if (!list.length) lc.delete("filled");
      else lc.add("filled");
      newState.files = list;
    }
    if (updates.reset) {
      const next: any[] = Array.isArray(this.props.default)
        ? this.props.default
        : [];
      if (!next.length) lc.delete("filled");
      else lc.add("filled");
      newState.files = next;
    }
    newState.localClasses = Array.from(lc).join(" ");
    this.setState(newState as any);
    super.onUpdate(updates);
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps as Record<string, any>;
    const { accept, multiple } = this.props;
    const { valueInput, value } = this.state as DropFileFieldState;
    props.value = value && (value as any).length ? valueInput : value;
    props.accept = accept;
    props.multiple = multiple;
    props.onDragOver = this.onDragover;
    props.onDragLeave = this.onDragleave;
    props.onDrop = this.onDrop;
    props.className = joinClasses("dbl-drop-file-input", props.className);
    props.style = {
      opacity: 0,
      position: "absolute",
      width: "100%",
      height: "100%",
      inset: 0,
      cursor: "pointer",
    };
    return props;
  }

  protected mutateSection(id: string, _section: any): any {
    const { value } = this.state;
    switch (id) {
      case "dropContent": {
        const children = this.props.children as any;
        let content: any = null;
        if (children) {
          if (!value) {
            content = Array.isArray(children) ? children[0] : children;
          } else {
            content = Array.isArray(children)
              ? children[1] || value
              : children;
          }
        }
        return {
          active: !!content,
          content,
        };
      }
      case "value":
        return {
          active: !this.props.children && !!value,
          content: value || "",
        };
      default:
        return {};
    }
  }
}
