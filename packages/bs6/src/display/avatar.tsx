import React from "react";

import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "../containers/schema-base";
import { joinClasses, sectionKey } from "../containers/utils";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "offline" | "busy" | "away";

export interface AvatarProps extends JsonRenderComponentProps {
  /** Image URL rendered inside `.avatar-img`. */
  src?: string;
  /** Alternative text for the image. */
  alt?: string;
  /** Text content (usually initials) when there is no image. */
  label?: React.ReactNode;
  size?: AvatarSize;
  status?: AvatarStatus;
  statusLabel?: string;
  subtle?: boolean;
  /** Bootstrap theme modifier (`primary`, `success`, `danger`, ...). */
  color?: string;
  href?: string;
  target?: string;
  rel?: string;
}

export interface AvatarState extends JsonRenderComponentState {}

const themeClass = (color?: string): string => {
  if (!color) return "";
  return color.startsWith("theme-") ? color : `theme-${color}`;
};

/**
 * Bootstrap 6 avatar (`Avatar` HTML/CSS component) with optional image,
 * initials, status indicator, theme color, subtle style and sizes.
 */
export default class Avatar extends Bs6SchemaComponent<AvatarProps, AvatarState> {
  static override jsClass = "Avatar";

  static override template: ComponentTemplateSchema = {
    view: {
      image: {
        name: ["$props/name", "image"],
        tag: "img",
        classes: "avatar-img",
      },
      label: {
        name: ["$props/name", "label"],
        tag: "span",
        classes: "avatar-label",
      },
      status: {
        name: ["$props/name", "status"],
        tag: "span",
        classes: "avatar-status",
      },
    },
    definitions: {},
  };

  static override defaultProps: Partial<AvatarProps> = {
    ...JsonRenderComponent.defaultProps,
    alt: "",
    size: "md",
    subtle: false,
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "avatar-size": "var(--avatar-size, 2.5rem)",
      "avatar-gap": "0.25rem",
    },
    slots: ["root", "image", "label", "status"],
  });

  static override events = {
    click: {
      description: "Avatar clicked.",
      payload: { name: "string", href: "string" },
    },
  };

  constructor(props: AvatarProps) {
    super(props);
    this.tag = "span";
  }

  protected get displayLabel(): React.ReactNode {
    return this.props.label !== undefined && this.props.label !== null
      ? this.props.label
      : this.props.children;
  }

  protected buildClasses(): string {
    const { size, subtle, color, href, disabled } = this.props as AvatarProps & {
      disabled?: boolean;
    };
    return joinClasses(
      "avatar",
      size && size !== "md" ? `avatar-${size}` : "",
      subtle ? "avatar-subtle" : "",
      themeClass(color),
      href ? "avatar-link" : "",
      disabled ? "disabled" : ""
    );
  }

  protected handleClick = (event: React.MouseEvent): void => {
    const { disabled, href } = this.props as AvatarProps & { disabled?: boolean };
    if (disabled) {
      event.preventDefault();
      return;
    }
    this.emit("click", { name: this.props.name, href: href ?? "" });
  };

  protected override get componentProps(): Record<string, any> {
    const { href, target, rel, disabled, _props = {} } = this.props as AvatarProps & {
      disabled?: boolean;
    };
    return {
      ..._props,
      ...(href ? { href, target, rel } : {}),
      ...(href && disabled ? { "aria-disabled": "true", tabIndex: -1 } : {}),
      onClick: this.handleClick,
    };
  }

  override render() {
    const { href, disabled } = this.props as AvatarProps & {
      disabled?: boolean;
    };
    this.tag = href && !disabled ? "a" : "span";
    this.classes = this.buildClasses();
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { src, alt, status, statusLabel } = this.props;
    const label = this.displayLabel;
    switch (key) {
      case "image":
        return {
          active: !!src,
          _props: { src: src ?? "", alt: alt ?? "", draggable: false },
          classes: joinClasses(section?.classes),
        };
      case "label":
        return {
          active: !src && label !== undefined && label !== null && label !== "",
          content: label,
          classes: joinClasses(section?.classes),
        };
      case "status":
        return {
          active: !!status,
          classes: joinClasses(
            section?.classes,
            status ? `status-${status}` : ""
          ),
          _props: {
            role: "img",
            "aria-label": statusLabel ?? status ?? "",
          },
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}

export interface AvatarGroupProps extends JsonRenderComponentProps {
  size?: AvatarSize;
  label?: string;
}

/**
 * Avatar stack wrapper (`.avatar-stack`). Accepts Avatar children or schema
 * children and optionally applies one shared size class.
 */
export class AvatarGroup extends JsonRenderComponent<AvatarGroupProps, JsonRenderComponentState> {
  static override jsClass = "AvatarGroup";

  static override template: ComponentTemplateSchema = {
    view: {},
    definitions: {},
  };

  static override defaultProps: Partial<AvatarGroupProps> = {
    ...JsonRenderComponent.defaultProps,
    size: "md",
  };

  static override styleContract = defineStyleContract({
    container: false,
    tokens: { "avatar-stack-spacing": "-0.3" },
    slots: ["root"],
  });

  constructor(props: AvatarGroupProps) {
    super(props);
    this.tag = "div";
  }

  override render() {
    const { size } = this.props;
    this.classes = joinClasses(
      "avatar-stack",
      size && size !== "md" ? `avatar-stack-${size}` : ""
    );
    return super.render();
  }
}
