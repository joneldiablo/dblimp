import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";

import { defineStyleContract, type ComponentTemplateSchema } from "@dblimp/core";

import Container, { type ContainerProps, type ContainerState } from "./container";
import { sectionKey } from "./utils";

export interface SlideContainerProps extends ContainerProps {
  options?: Record<string, any>;
  slideClasses?: string;
}

export interface SlideContainerState extends ContainerState {}

/**
 * Slides container. The template renders the Splide component through the JSON
 * schema registry; slides are generated from children in a mutation.
 */
export default class SlideContainer extends Container<
  SlideContainerProps,
  SlideContainerState
> {
  static override jsClass = "SlideContainer";

  static dependencies = { Splide, SplideSlide };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "slide-gap": "var(--spacer-2, 0.5rem)",
      "slide-radius": "var(--radius-5, 0.375rem)",
    },
    slots: ["root", "track", "slide"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      splide: {
        name: ["$props/name", "splide"],
        component: "Splide",
        tag: "div",
        options: "$props/options",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<SlideContainerProps> = {
    ...Container.defaultProps,
    options: {},
    slideClasses: "",
  };

  override get childrenIn(): string | boolean {
    return true;
  }

  protected buildSlides(): React.ReactNode {
    const { children, slideClasses } = this.props;
    if (children === null || children === undefined) return null;
    return React.Children.map(children, (child, index) => {
      if (child === null || child === undefined || typeof child === "boolean") {
        return null;
      }
      return (
        <SplideSlide className={slideClasses} key={index}>
          {child}
        </SplideSlide>
      );
    });
  }

  override mutations(sectionName: string, section: any): any {
    if (sectionKey(sectionName, this.props.name) === "splide") {
      return {
        ...super.mutations(sectionName, section),
        options: this.props.options ?? {},
        content: this.buildSlides(),
      };
    }
    return super.mutations(sectionName, section);
  }
}
