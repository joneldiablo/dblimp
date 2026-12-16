import React from "react";

import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "../containers/schema-base";
import { joinClasses } from "../containers/utils";

export interface StepperItem {
  label?: React.ReactNode;
  active?: boolean;
  color?: string;
  disabled?: boolean;
}

export interface StepperProps extends JsonRenderComponentProps {
  items?: Array<string | StepperItem>;
  horizontal?: boolean;
}

const themeClass = (color?: string): string => {
  if (!color) return "";
  return color.startsWith("theme-") ? color : `theme-${color}`;
};

/**
 * Bootstrap 6 stepper (`ol.stepper`). Accepts string items or objects with
 * `label`, `active`, `color` and `disabled`; `horizontal` adds
 * `.stepper-horizontal` (responsive with BS6 container breakpoints).
 */
export default class Stepper extends Bs6SchemaComponent<
  StepperProps,
  JsonRenderComponentState
> {
  static override jsClass = "Stepper";

  static override template: ComponentTemplateSchema = {
    view: {
      steps: {
        name: ["$props/name", "steps"],
        tag: "li",
        wrapper: false,
      },
    },
    definitions: {},
  };

  static override defaultProps: Partial<StepperProps> = {
    ...JsonRenderComponent.defaultProps,
    items: [],
    horizontal: false,
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "stepper-gap": "var(--stepper-gap, 1rem)",
      "stepper-size": "var(--stepper-size, 2rem)",
    },
    slots: ["root"],
  });

  static override events = {
    select: {
      description: "Stepper item clicked.",
      payload: { index: "number", item: "object" },
    },
  };

  constructor(props: StepperProps) {
    super(props);
    this.tag = "ol";
  }

  protected normalizeItems(): StepperItem[] {
    return (this.props.items ?? []).map((item) =>
      typeof item === "string"
        ? { label: item }
        : { ...item, label: item.label ?? "" }
    );
  }

  protected handleSelect = (index: number, item: StepperItem): void => {
    if (item.disabled) return;
    this.emit("select", { index, item });
  };

  override content(children: React.ReactNode = this.props.children): React.ReactNode {
    const items = this.normalizeItems();
    if (items.length) {
      return items.map((item, index) => (
        <li
          key={`${index}-${typeof item.label === "string" ? item.label : "step"}`}
          className={joinClasses(
            "stepper-item",
            item.active ? "active" : "",
            themeClass(item.color),
            item.disabled ? "disabled" : ""
          )}
          aria-current={item.active ? "step" : undefined}
          onClick={() => this.handleSelect(index, item)}
        >
          {item.label}
        </li>
      ));
    }
    if (children !== undefined && children !== null) return children;
    return [];
  }

  override render() {
    const { horizontal } = this.props;
    this.classes = joinClasses(
      "stepper",
      horizontal ? "stepper-horizontal" : ""
    );
    return super.render();
  }
}
