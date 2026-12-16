import React from "react";

import { defineStyleContract, type JsonRenderComponentState } from "@dblimp/core";

import Container, { type ContainerProps } from "./container";

export interface FooterContainerProps extends ContainerProps {
  classes?: any;
}

export interface FooterContainerState extends JsonRenderComponentState {}

/** Semantic footer container using CSS tokens for the BS6 footer surface. */
export default class FooterContainer extends Container<
  FooterContainerProps,
  FooterContainerState
> {
  static override jsClass = "FooterContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "footer-bg": "var(--bg-1)",
      "footer-color": "var(--fg-body)",
      "footer-pad-y": "var(--spacer-3, 1rem)",
      "footer-pad-x": "var(--spacer-3, 1rem)",
    },
    slots: ["root"],
  });

  static defaultProps: Partial<FooterContainerProps> = {
    ...Container.defaultProps,
    classes: "footer bg-light py-3",
  };

  protected override tag: any = "footer";
}
