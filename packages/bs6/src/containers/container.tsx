import React from "react";

import {
  DEFAULT_BREAKPOINTS,
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6ContainerBase, {
  type Bs6ContainerProps,
  type Bs6ResizeResponse,
} from "./container-base";
import { joinClasses } from "./utils";

export interface ContainerProps extends Bs6ContainerProps {}

export interface ContainerState extends JsonRenderComponentState {}

/**
 * CSS-first Bootstrap 6 container.
 *
 * The root is a CSS query container (`container-type: inline-size`) and no
 * longer measures the DOM with JS to toggle layout classes or gate children
 * behind a spinner. Legacy breakpoint props remain accepted for compatibility;
 * responsive styles should be authored through CSS container queries or the
 * structured `responsive` prop compiled with `responsiveCss`.
 */
export default class Container<
  TProps extends ContainerProps = ContainerProps,
  TState extends ContainerState = ContainerState
> extends Bs6ContainerBase<TProps, TState> {
  static override jsClass = "Container";

  static dependencies = {};

  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "container-gutter-x": "var(--gutter-x, 1.5rem)",
      "container-max-width": "100%",
    },
    slots: ["root", "slot"],
  });

  static events = {
    ...Bs6ContainerBase.events,
  };

  static override template: ComponentTemplateSchema = {
    view: {
      slot: {
        name: ["$props/name", "slot"],
        tag: "div",
        classes: "dbl-container-slot",
        _props: { "data-dbl-slot": "root" },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    fluid: false,
    fullWidth: false,
    breakpoints: { ...DEFAULT_BREAKPOINTS },
    xsClasses: "",
    smClasses: "",
    mdClasses: "",
    lgClasses: "",
    xlClasses: "",
    "2xlClasses": "",
    xxlClasses: "",
  };

  constructor(props: TProps) {
    super(props);
    Object.assign(this.state, { localClasses: this.buildLocalClasses() });
  }

  protected override buildLocalClasses(): string {
    const base = super.buildLocalClasses();
    return joinClasses(base);
  }

  override componentDidUpdate(prevProps: TProps): void {
    if (
      prevProps.fluid !== this.props.fluid ||
      prevProps.fullWidth !== this.props.fullWidth ||
      prevProps.xsClasses !== this.props.xsClasses
    ) {
      const localClasses = this.buildLocalClasses();
      if (localClasses !== this.state.localClasses) {
        this.setState({ localClasses });
      }
    }
  }
}

export type { Bs6ResizeResponse };
