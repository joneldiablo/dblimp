import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentState,
} from "@dblimp/core";

import DropdownBase, { type DropdownBaseProps } from "./dropdown/dropdown-base";
import { joinClasses, sectionKey } from "./utils";

export interface DropdownContainerProps extends DropdownBaseProps {
  label?: React.ReactNode;
  value?: React.ReactNode;
  btnClasses?: string;
  dropdownClass?: boolean;
  disabled?: boolean;
}

export interface DropdownContainerState extends JsonRenderComponentState {}

/**
 * Inline-trigger menu container (bs5 `DropdownContainer` equivalent). Uses a
 * `<span>` trigger wired to the BS6 `Menu` plugin and preserves `label`,
 * `value`, `btnClasses`, `dropdownClass`, `disabled` and `menu` props.
 */
export default class DropdownContainer extends DropdownBase<
  DropdownContainerProps,
  DropdownContainerState
> {
  static override jsClass = "DropdownContainer";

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
        tag: "span",
        classes: "dropdown-toggle",
        _props: {
          role: "button",
          tabIndex: 0,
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
      fallback: {
        name: ["$props/name", "fallback"],
        tag: "div",
        classes: "dropdown-children",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<DropdownContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    btnClasses: "",
    dropdownClass: true,
    menu: [],
    dropdownOptions: {},
    disabled: false,
  };

  constructor(props: DropdownContainerProps) {
    super(props);
    this.classes = "dbl-dropdown d-inline-block";
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const menu = this.props.menu ?? [];
    const hasTrigger =
      this.props.label !== undefined && this.props.label !== null
        ? true
        : this.props.value !== undefined && this.props.value !== null;
    switch (key) {
      case "trigger":
        return {
          ...super.mutations(sectionName, section),
          active: hasTrigger,
          classes: joinClasses(
            this.props.dropdownClass !== false ? "dropdown-toggle" : "",
            this.props.btnClasses,
            this.props.disabled ? "disabled" : ""
          ),
          style: {
            cursor: this.props.disabled ? "not-allowed" : "pointer",
          },
          content: this.props.label ?? this.props.value,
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
      case "fallback":
        return {
          ...super.mutations(sectionName, section),
          active: menu.length === 0 && !!this.props.children,
          content: this.props.children,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }

  override render() {
    this.classes = "dbl-dropdown d-inline-block";
    return super.render();
  }
}
