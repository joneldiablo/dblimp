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
      "menu-item-icon": "2.5rem",
      "menu-item-badge": "1.375rem",
    },
    slots: ["root", "link", "icon", "label", "badge"],
  });

  static override defaultProps: Partial<MenuItemProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "menu-item",
    exact: false,
    activeClassName: "active",
    icon: "circle",
    iconSize: 40,
    activeLabel: true,
    iconInline: true,
    classes: {
      ".": "",
      link: "d-block p-2",
      badge: "bg-danger border-light",
      icon: "align-middle",
      label: "",
    },
  };

  protected override classes: string | string[] = "position-relative";

  constructor(props: MenuItemProps) {
    super(props);
    this.style = {
      ...styleFromContract(
        (this.constructor as typeof MenuItem).styleContract!,
        props.name || "menu-item"
      ),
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
        const badgeSize = !this.props.activeLabel ? 0.6 * iconSize : 22;
        const classes = splitAndFlat(
          [
            "position-absolute translate-middle-y rounded-pill badge border d-flex justify-content-center align-items-center",
            badgeClasses,
            this.props.activeLabel ? "top-0 end-0" : "top-0 start-0",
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
            height: badgeSize,
            width: badgeSize,
            marginLeft: !this.props.activeLabel ? iconSize * 0.75 : 0,
            marginTop: !this.props.activeLabel
              ? iconSize
              : (iconSize + badgeSize) * 0.41,
          },
        };
      }
      case `${name}-icon`:
      case "icon":
        return typeof this.props.icon === "string"
          ? {
              icon: this.props.icon,
              inline: this.props.iconInline,
              classes: splitAndFlat(["me-2", iconClasses], " ").join(" "),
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
