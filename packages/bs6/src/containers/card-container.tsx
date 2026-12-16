import React from "react";

import { defineStyleContract, type ComponentTemplateSchema, type JsonRenderComponentState } from "@dblimp/core";

import Container, { type ContainerProps } from "./container";
import { splitChildren } from "./slot-utils";
import { joinClasses, sectionKey } from "./utils";

export interface CardContainerProps extends ContainerProps {
  headerClasses?: string;
  bodyClasses?: string;
  footerClasses?: string;
}

export interface CardContainerState extends JsonRenderComponentState {}

/**
 * Card container. Children are distributed into header/body/footer slots from
 * the `container` prop on each child (bs5 compatible) while the visual shell is
 * declared as a JSON template and responsive tokens/container queries.
 */
export default class CardContainer extends Container<
  CardContainerProps,
  CardContainerState
> {
  static override jsClass = "CardContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "card-pad": "var(--card-padding-x, 1rem)",
      "card-radius": "var(--radius-7, 0.75rem)",
      "card-bg": "var(--bg-body)",
      "card-border": "var(--border-color-translucent)",
    },
    slots: ["root", "header", "body", "footer"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      header: {
        name: ["$props/name", "header"],
        tag: "div",
        classes: "card-header",
      },
      body: {
        name: ["$props/name", "body"],
        tag: "div",
        classes: "card-body",
      },
      footer: {
        name: ["$props/name", "footer"],
        tag: "div",
        classes: "card-footer",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<CardContainerProps> = {
    ...Container.defaultProps,
    fullWidth: true,
    headerClasses: "",
    bodyClasses: "",
    footerClasses: "",
  };

  protected override buildLocalClasses(): string {
    const xs = this.props.xsClasses;
    return joinClasses("dbl-container", "card", xs);
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const slots = splitChildren(this.props.children, "body");
    switch (key) {
      case "header":
        return {
          ...super.mutations(sectionName, section),
          active: slots.header.length > 0,
          classes: joinClasses(section?.classes, this.props.headerClasses),
          content: slots.header,
        };
      case "body":
        return {
          ...super.mutations(sectionName, section),
          active: true,
          classes: joinClasses(section?.classes, this.props.bodyClasses),
          content: slots.body,
        };
      case "footer":
        return {
          ...super.mutations(sectionName, section),
          active: slots.footer.length > 0,
          classes: joinClasses(section?.classes, this.props.footerClasses),
          content: slots.footer,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
