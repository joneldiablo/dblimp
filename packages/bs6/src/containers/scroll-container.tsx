import React from "react";

import { defineStyleContract, type ComponentTemplateSchema, type JsonRenderComponentState } from "@dblimp/core";

import Container, { type ContainerProps } from "./container";
import { joinClasses, sectionKey } from "./utils";

export interface ScrollContainerProps extends ContainerProps {
  classes?: any;
  style?: React.CSSProperties;
}

export interface ScrollContainerState extends JsonRenderComponentState {}

/**
 * Scrollable container. Layout and scrolling are CSS-first using tokens and
 * the root query container; the optional ResizeObserver only emits
 * notification events.
 */
export default class ScrollContainer extends Container<
  ScrollContainerProps,
  ScrollContainerState
> {
  static override jsClass = "ScrollContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "scroll-max-height": "100%",
      "scroll-overflow": "auto",
      "scroll-overscroll-behavior": "contain",
    },
    slots: ["root", "slot"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      slot: {
        name: ["$props/name", "slot"],
        tag: "div",
        classes: "overflow-auto",
        style: { maxHeight: "100%" },
        _props: { "data-dbl-slot": "root" },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ScrollContainerProps> = {
    ...Container.defaultProps,
    classes: "overflow-auto",
    style: { maxHeight: "100%" },
  };

  override mutations(sectionName: string, section: any): any {
    if (sectionKey(sectionName, this.props.name) === "slot") {
      return {
        ...super.mutations(sectionName, section),
        classes: joinClasses(section?.classes, this.props.classes),
        style: this.props.style,
      };
    }
    return super.mutations(sectionName, section);
  }
}
