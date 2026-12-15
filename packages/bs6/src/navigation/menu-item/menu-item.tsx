import React from "react";
import { Icons } from "@dblimp/icomoon";
import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  defineStyleContract,
  splitAndFlat,
} from "@dblimp/core";

import { NavigationNavLink } from "../helpers/router-links";
import { styleFromContract } from "../helpers/style";
import schema from "./menu-item-schema.json";
import "./style.scss";

export interface MenuItemProps extends JsonRenderComponentProps {
  exact?: boolean;
  activeClassName?: string;
  icon?: string | Record<string, any>;
  iconSize?: number;
  activeLabel?: boolean;
  iconInline?: boolean;
  to?: string;
  href?: string;
  badge?: React.ReactNode;
}

export interface MenuItemState extends JsonRenderComponentState {}

/**
 * Schema-driven navigation item with icon, label and badge.
 */
export default class MenuItem extends JsonRenderComponent<
  MenuItemProps,
  MenuItemState
> {
  static override jsClass = "MenuItem";
  static override template = schema as any;
  static dependencies = { Icons, NavigationNavLink };
  static slots: string[] = [];

  static events = {
    select: {
      description: "Menu item clicked",
      payload: { name: "string", to: "string", href: "string" },
    },
    change: {
      description: "Menu item active state changed",
      payload: { active: "boolean" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "menu-item-pad": "0.5rem",
      "menu-item-icon": "1.75rem",
      "menu-item-badge": "1.25rem",
    },
    slots: ["root", "link", "icon", "label", "badge"],
  });

  static override defaultProps: Partial<MenuItemProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "menu-item",
    exact: false,
    activeClassName: "active",
    icon: "circle",
    iconSize: 28,
    activeLabel: true,
    iconInline: true,
    classes: {
      ".": "",
      link: "",
      badge: "",
      icon: "align-middle",
      label: "",
    },
  };

  protected override classes: string | string[] = "position-relative";

  constructor(props: MenuItemProps) {
    super(props);
    const contractStyle = styleFromContract(
      (this.constructor as typeof MenuItem).styleContract!,
      props.name || "menu-item"
    );
    // Inline-size containment on an inline menu item zeros its intrinsic
    // width in shrink-to-fit parents; keep tokens but not the container.
    delete (contractStyle as Record<string, any>).container;
    delete (contractStyle as Record<string, any>).containerType;
    delete (contractStyle as Record<string, any>).containerName;
    this.style = {
      ...contractStyle,
      ...this.style,
    };
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") {
      this.emit("select", {
        name: this.props.name,
        to: this.props.to,
        href: this.props.href,
      });
      return;
    }
    // Keep other DOM events internal; public events flow through eventHandler.
  }

  override mutations(sn: string, _s?: any): any {
    const { name } = this.props;
    const classBag = (this.props.classes || {}) as Record<string, any>;
    const linkClasses = classBag.link ?? "";
    const iconClasses = classBag.icon ?? "";
    const labelClasses = classBag.label ?? "";
    const badgeClasses = classBag.badge ?? "";
    const iconSize = this.props.iconSize ?? 40;

    switch (sn) {
      case `${name}-badge`:
      case "badge": {
        const badgeSize = !this.props.activeLabel
          ? Math.max(12, Math.round(iconSize * 0.6))
          : 20;
        const classes = splitAndFlat(
          [
            "position-absolute rounded-pill badge border d-flex justify-content-center align-items-center",
            badgeClasses,
          ],
          " "
        ).join(" ");
        return {
          active: !!this.props.badge,
          content: this.props.badge,
          classes,
          style: {
            pointerEvents: "none",
            zIndex: 1,
            minHeight: badgeSize,
            minWidth: badgeSize,
            height: badgeSize,
            padding: "0 0.3rem",
            fontSize: "0.68rem",
            ...(this.props.activeLabel
              ? { top: 0, right: 0, transform: "translate(35%, -35%)" }
              : { top: 0, left: 0, transform: "translate(-30%, -30%)" }),
          },
        };
      }
      case `${name}-icon`:
      case "icon":
        return typeof this.props.icon === "string"
          ? {
              icon: this.props.icon,
              inline: this.props.iconInline,
              classes: splitAndFlat([iconClasses], " ").join(" "),
              style: {
                pointerEvents: "none",
                width: iconSize,
                height: iconSize,
              },
            }
          : typeof this.props.icon === "object"
            ? this.props.icon
            : { active: false };
      case `${name}-label`:
      case "label":
        return {
          active: this.props.activeLabel,
          content: this.props.label,
          classes: splitAndFlat(["im-label", labelClasses], " ").join(" "),
        };
      case `${name}-link`:
      case "link": {
        const hasTo = !!this.props.to;
        const hasHref = !!this.props.href;
        return {
          component: hasTo ? "NavigationNavLink" : "Component",
          tag: !hasTo ? (hasHref ? "a" : "span") : undefined,
          classes: splitAndFlat(["im-link", linkClasses], " ").join(" "),
          _props: hasHref && !hasTo
            ? { target: "_blank", href: this.props.href }
            : undefined,
        };
      }
      default:
        break;
    }
    return super.mutations(sn, _s);
  }
}
