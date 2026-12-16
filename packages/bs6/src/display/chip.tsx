import React from "react";

import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import Bs6SchemaComponent from "../containers/schema-base";
import { joinClasses, sectionKey } from "../containers/utils";

export interface ChipProps extends JsonRenderComponentProps {
  /** Text/content of the chip. */
  label?: React.ReactNode;
  /** Icomoon icon name displayed in `.chip-icon`. */
  icon?: string;
  /** Optional image URL displayed in `.chip-img`. */
  image?: string;
  alt?: string;
  /** Bootstrap theme modifier (`primary`, `success`, `danger`, ...). */
  color?: string;
  /** Selected/active state. */
  selected?: boolean;
  /** Show the dismiss button. */
  dismissible?: boolean;
  dismissLabel?: string;
  onDismiss?: () => void;
  /** Render as a link when set. */
  href?: string;
  target?: string;
  rel?: string;
  /** Render as an action `<button>` when true (unless `href` is set). */
  action?: boolean;
  disabled?: boolean;
  value?: any;
}

export interface ChipState extends JsonRenderComponentState {
  dismissed?: boolean;
}

const themeClass = (color?: string): string => {
  if (!color) return "";
  return color.startsWith("theme-") ? color : `theme-${color}`;
};

/**
 * Bootstrap 6 chip: static badge-like element or action/link chip with icon,
 * image, theme color, selected/active state and optional dismiss button.
 *
 * Dismissing emits `dismiss.<name>` with `{ name, label, value }` and removes
 * the chip from the DOM unless `onDismiss` is handled by the consumer.
 */
export default class Chip extends Bs6SchemaComponent<ChipProps, ChipState> {
  static override jsClass = "Chip";

  static dependencies = { Icons };

  static override template: ComponentTemplateSchema = {
    view: {
      icon: {
        name: ["$props/name", "icon"],
        component: "Icons",
        icon: "$props/icon",
        classes: "chip-icon",
      },
      image: {
        name: ["$props/name", "image"],
        tag: "img",
        classes: "chip-img",
      },
      label: {
        name: ["$props/name", "label"],
        tag: "span",
        classes: "chip-label",
      },
      dismiss: {
        name: ["$props/name", "dismiss"],
        tag: "button",
        classes: "chip-dismiss",
        content: {
          dismissIcon: {
            name: ["$props/name", "dismissIcon"],
            component: "Icons",
            icon: "x",
          },
        },
      },
    },
    definitions: {},
  };

  static override defaultProps: Partial<ChipProps> = {
    ...JsonRenderComponent.defaultProps,
    dismissible: false,
    dismissLabel: "Remove",
    selected: false,
    action: false,
    disabled: false,
  };

  static override styleContract = defineStyleContract({
    container: false,
    tokens: {
      "chip-gap": "var(--chip-gap, 0.3125rem)",
      "chip-height": "var(--chip-height, 1.75rem)",
    },
    slots: ["root", "icon", "image", "label", "dismiss"],
  });

  static override events = {
    click: {
      description: "Chip action/link clicked (disabled clicks are ignored).",
      payload: { name: "string", label: "any", value: "any" },
    },
    dismiss: {
      description: "Dismissible chip removed.",
      payload: { name: "string", label: "any", value: "any" },
    },
  };

  constructor(props: ChipProps) {
    super(props);
    this.tag = "span";
    Object.assign(this.state, { dismissed: false });
    this.eventHandlers.onClick = this.handleClick;
  }

  protected get displayLabel(): React.ReactNode {
    return this.props.label !== undefined && this.props.label !== null
      ? this.props.label
      : this.props.children;
  }

  protected handleClick = (event: React.MouseEvent): void => {
    const { disabled, href } = this.props;
    if (disabled) {
      event.preventDefault();
      return;
    }
    this.emit("click", {
      name: this.props.name,
      label: this.displayLabel,
      value: this.props.value,
      href,
    });
  };

  protected handleDismiss = (event: React.MouseEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    if (this.props.disabled || this.state.dismissed) return;
    this.setState({ dismissed: true }, () => {
      this.emit("dismiss", {
        name: this.props.name,
        label: this.displayLabel,
        value: this.props.value,
      });
      this.props.onDismiss?.();
    });
  };

  protected override get componentProps(): Record<string, any> {
    const {
      href,
      target,
      rel,
      action,
      disabled,
      type = "button",
      _props = {},
    } = this.props;
    return {
      ..._props,
      ...(href
        ? { href, target, rel, "aria-disabled": disabled ? "true" : undefined }
        : {}),
      ...(action && !href
        ? { type, disabled: !!disabled }
        : {}),
      onClick: this.handleClick,
    };
  }

  override render() {
    if (this.state.dismissed) return <React.Fragment />;
    const { href, action, disabled, color, selected } = this.props;
    this.tag = href ? "a" : action ? "button" : "span";
    this.classes = joinClasses(
      "chip",
      themeClass(color),
      selected ? "active" : "",
      disabled ? "disabled" : ""
    );
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { icon, image, alt, dismissible, dismissLabel, label, children } =
      this.props;
    const content = label ?? children;
    switch (key) {
      case "icon":
        return {
          active: !!icon,
          icon,
          classes: joinClasses(section?.classes),
        };
      case "image":
        return {
          active: !!image,
          _props: { src: image ?? "", alt: alt ?? "" },
          classes: joinClasses(section?.classes),
        };
      case "label":
        return {
          active: content !== undefined && content !== null && content !== "",
          content,
          classes: joinClasses(section?.classes),
        };
      case "dismiss":
        return {
          active: !!dismissible,
          _props: {
            type: "button",
            "aria-label": dismissLabel ?? "Remove",
            onClick: this.handleDismiss,
          },
          classes: joinClasses(section?.classes),
        };
      case "dismissIcon":
        return { active: true, icon: "x" };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
