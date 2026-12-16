import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentState,
} from "@dblimp/core";

import DropdownBase, { type DropdownBaseProps } from "./dropdown/dropdown-base";
import { joinClasses, sectionKey } from "./utils";

export interface DropdownButtonContainerProps extends DropdownBaseProps {
  buttonClasses?: string;
}

export interface DropdownButtonContainerState extends JsonRenderComponentState {}

/**
 * Button-triggered menu container. Uses the BS6 `Menu` plugin (`.menu` /
 * `.menu-item` / `data-bs-toggle="menu"`) with the bs5 public props preserved.
 */
export default class DropdownButtonContainer extends DropdownBase<
  DropdownButtonContainerProps,
  DropdownButtonContainerState
> {
  static override jsClass = "DropdownButtonContainer";

  static dependencies = {};

  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "menu-min-width": "var(--menu-min-width, 10rem)",
      "menu-bg": "var(--menu-bg, var(--bg-body))",
      "menu-radius": "var(--menu-border-radius, 0.5rem)",
      "menu-gap": "var(--menu-gap, 0.125rem)",
    },
    slots: ["root", "trigger", "menu"],
  });

  static events = {
    open: {
      description: "Emitted when the menu opens (show/shown).",
      payload: { open: "boolean", phase: "string" },
    },
    close: {
      description: "Emitted when the menu closes (hide/hidden).",
      payload: { open: "boolean", phase: "string" },
    },
    select: {
      description: "Emitted when a menu item is selected.",
      payload: {
        index: "number",
        value: "any",
        label: "ReactNode",
        item: "DropdownItem",
      },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      trigger: {
        name: ["$props/name", "trigger"],
        tag: "button",
        classes: "btn btn-solid theme-secondary",
        _props: {
          type: "button",
          "data-bs-toggle": "menu",
          "aria-expanded": "false",
        },
      },
      menu: {
        name: ["$props/name", "menu"],
        tag: "div",
        classes: "menu",
        _props: { role: "menu" },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<DropdownButtonContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    buttonClasses: "btn btn-solid theme-secondary",
    menu: [],
    dropdownOptions: {},
    disabled: false,
  };

  constructor(props: DropdownButtonContainerProps) {
    super(props);
    this.classes = "dbl-dropdown";
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const menu = this.props.menu ?? [];
    switch (key) {
      case "trigger":
        return {
          ...super.mutations(sectionName, section),
          classes: joinClasses(
            "btn btn-solid theme-secondary",
            this.props.buttonClasses,
            this.props.disabled ? "disabled" : ""
          ),
          content: this.props.children,
          _props: {
            ref: this.setTriggerRef,
            "aria-disabled": this.props.disabled ? "true" : undefined,
          },
        };
      case "menu":
        return {
          ...super.mutations(sectionName, section),
          active: menu.length > 0,
          content: this.renderMenuItems(menu),
        };
      default:
        return super.mutations(sectionName, section);
    }
  }

  override render() {
    this.classes = "dbl-dropdown";
    return super.render();
  }
}
