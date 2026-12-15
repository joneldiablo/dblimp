import React from "react";

import { defineStyleContract, type ComponentTemplateSchema, type JsonRenderComponentState } from "@dblimp/core";

import Container, { type ContainerProps } from "./container";

export interface ScrollContainerProps extends ContainerProps {
  classes?: any;
  style?: React.CSSProperties;
}

export interface ScrollContainerState extends JsonRenderComponentState {}

/**
 * Scrollable container. Layout and scrolling are CSS-first using tokens and
 * the root query container; the optional ResizeObserver only emits
 * notification events.
 *
 * The root element is the single scroll viewport (it receives `classes` and
 * `style` through the shared Component render contract). The template slot is
 * a plain wrapper so overflow and max-height are never duplicated, which
 * would otherwise render nested scrollbars.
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
        classes: "dbl-scroll-slot",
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
}
