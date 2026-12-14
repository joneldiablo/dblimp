import React from "react";
import { defineStyleContract } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import DropFileField, {
  DropFileFieldProps,
  DropFileFieldState,
} from "./drop-file-field";

const fileButtonTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      classes:
        "dbl-field-root dbl-field-filebutton btn position-relative",
      content: {
        label: {
          name: ["$props/name", "label"],
          tag: "label",
          classes: "form-label dbl-field-label",
        },
        dropContent: {
          name: ["$props/name", "dropContent"],
          tag: "span",
          classes: "dbl-field-filebutton-content",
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
  },
  definitions: {},
};

export interface FileButtonFieldProps extends DropFileFieldProps {}
export interface FileButtonFieldState extends DropFileFieldState {}

export default class FileButtonField<
  TProps extends FileButtonFieldProps = FileButtonFieldProps,
  TState extends FileButtonFieldState = FileButtonFieldState
> extends DropFileField<TProps, TState> {
  static jsClass = "FileButtonField";
  static template = fileButtonTemplate;
  static defaultProps: Partial<FileButtonFieldProps> = {
    ...DropFileField.defaultProps,
    labelClasses: "mb-0",
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-gap": "0.25rem",
      "field-filebutton-min-height": "2.25rem",
    },
    slots: ["root", "label", "control", "error", "message"],
  });

  get labelVisible(): boolean {
    return !!this.props.label;
  }

  protected mutateSection(id: string, section: any): any {
    if (id === "dropContent") {
      const children = this.props.children as any;
      const value = this.state.value;
      let content: any = null;
      if (children) {
        if (!value) content = Array.isArray(children) ? children[0] : children;
        else content = Array.isArray(children) ? children[1] : children;
      }
      return { active: !!content, content };
    }
    return super.mutateSection(id, section);
  }
}
