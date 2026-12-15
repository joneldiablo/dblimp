import React from "react";
import { defineStyleContract } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import DropFileField, {
  DropFileFieldProps,
  DropFileFieldState,
} from "./drop-file-field";
import { joinClasses } from "./field-base";

const fileButtonTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      wrapper: false,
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
          wrapper: false,
          classes: "dbl-field-filebutton-control",
          content: {
            dropButton: {
              name: ["$props/name", "dropButton"],
              tag: "span",
              wrapper: false,
              classes: "btn position-relative dbl-field-filebutton",
              content: {
                dropContent: {
                  name: ["$props/name", "dropContent"],
                  tag: "span",
                  classes: "dbl-field-filebutton-content",
                },
                fileInput: {
                  name: ["$props/name", "fileInput"],
                  tag: false,
                  wrapper: false,
                },
              },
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

  /** Button styling props belong to the inner button, not `.dbl-field`. */
  protected override get rootClassesProp(): undefined {
    return undefined;
  }

  get labelVisible(): boolean {
    return !!this.props.label;
  }

  protected mutateSection(id: string, section: any): any {
    switch (id) {
      case "dropButton": {
        return {
          classes: joinClasses(
            "btn position-relative dbl-field-filebutton",
            this.props.classes,
            this.props.disabled ? "disabled" : ""
          ),
          _props: {
            "aria-disabled": this.props.disabled ? "true" : undefined,
          },
        };
      }
      case "fileInput":
        return { content: this.inputNode };
      case "dropContent": {
        const children = this.props.children as any;
        const value = this.state.value;
        let content: any = null;
        if (children) {
          if (!value) content = Array.isArray(children) ? children[0] : children;
          else content = Array.isArray(children) ? children[1] : children;
        }
        return { active: !!content, content };
      }
      default:
        return super.mutateSection(id, section);
    }
  }
}
