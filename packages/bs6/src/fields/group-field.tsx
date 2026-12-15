import React from "react";
import { defineStyleContract } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

const groupTemplate: ComponentTemplateSchema = {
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
          classes: "input-group",
          content: {
            start: {
              name: ["$props/name", "start"],
              tag: false,
              wrapper: false,
            },
            input: {
              name: ["$props/name", "input"],
              tag: false,
              wrapper: false,
            },
            end: {
              name: ["$props/name", "end"],
              tag: false,
              wrapper: false,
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

export interface GroupFieldProps extends FieldProps {
  groupClasses?: string;
}
export interface GroupFieldState extends FieldState {}

export default class GroupField<
  TProps extends GroupFieldProps = GroupFieldProps,
  TState extends GroupFieldState = GroupFieldState
> extends Field<TProps, TState> {
  static jsClass = "GroupField";
  static template = groupTemplate;
  static defaultProps: Partial<GroupFieldProps> = {
    ...Field.defaultProps,
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-gap": "0.375rem" },
    slots: ["root", "label", "control", "start", "end", "error", "message"],
  });

  protected splitChildren(): { start: React.ReactNode[]; end: React.ReactNode[] } {
    const start: React.ReactNode[] = [];
    const end: React.ReactNode[] = [];
    const children = this.props.children;
    if (!children) return { start, end };
    const list = React.Children.toArray(children) as any[];
    list.forEach((ch: any) => {
      if (!React.isValidElement(ch)) return;
      const inner =
        (ch.type as any) === "section" ? (ch.props as any).children : ch;
      const items = Array.isArray(inner) ? inner : [inner];
      items.forEach((item: any) => {
        if (!React.isValidElement(item)) return;
        const position = (item.props as any)?.position;
        if (position === "start") start.push(item);
        else if (position === "end") end.push(item);
      });
    });
    return { start, end };
  }

  protected mutateSection(id: string, section: any): any {
    switch (id) {
      case "control":
        return {
          classes: joinClasses(
            "input-group",
            section?.classes,
            this.props.groupClasses
          ),
        };
      case "start":
        return { content: this.splitChildren().start };
      case "input":
        return { content: this.inputNode };
      case "end":
        return { content: this.splitChildren().end };
      case "extra":
        // Addons are already rendered inside the input-group.
        return { active: false };
      default:
        return {};
    }
  }
}
