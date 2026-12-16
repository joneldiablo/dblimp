import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";
import NavLink from "@dblimp/core/navigation/react-router-navlink";

import Bs6SchemaComponent from "../schema-base";
import { joinClasses, sectionKey } from "../utils";

export interface PanelMenuItemProps extends JsonRenderComponentProps {
  label?: React.ReactNode;
  icon?: string | Record<string, any>;
  to?: string;
  href?: string;
  badge?: React.ReactNode;
  exact?: boolean;
  activeLabel?: boolean;
  iconSize?: number | string;
  linkClasses?: string;
  badgeClasses?: string;
  classes?: any;
  liClasses?: string;
}

export type PanelMenuItemState = JsonRenderComponentState;

/**
 * Internal schema-first sidebar menu item for PanelContainer. Renders an icon,
 * label, badge and optional nested submenu, using NavLink when `to` is set.
 */
export default class PanelMenuItem extends Bs6SchemaComponent<
  PanelMenuItemProps,
  PanelMenuItemState
> {
  static override jsClass = "PanelMenuItem";

  static dependencies = { Icons, NavLink };

  static styleContract = defineStyleContract({
    container: false,
    tokens: {
      "panel-menu-item-pad": "var(--spacer-2, 0.5rem)",
      "panel-menu-icon-size": "var(--spacer-5, 1.5rem)",
    },
    slots: ["root", "icon", "label", "badge", "submenu"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      item: {
        name: ["$props/name", "item"],
        component: "NavLink",
        to: "$props/to",
        end: "$props/exact",
        classes: "d-block p-2 panel-menu-item",
        content: {
          icon: {
            name: ["$props/name", "icon"],
            component: "Icons",
            icon: "$props/icon",
            classes: "panel-menu-icon align-middle",
          },
          label: {
            name: ["$props/name", "label"],
            tag: "span",
            classes: "panel-menu-label",
            content: "$props/label",
          },
          badge: {
            name: ["$props/name", "badge"],
            tag: "span",
            classes: "badge panel-menu-badge",
            content: "$props/badge",
          },
          submenu: {
            name: ["$props/name", "submenu"],
            tag: "div",
            classes: "panel-submenu",
          },
        },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<PanelMenuItemProps> = {
    ...JsonRenderComponent.defaultProps,
    label: "",
    icon: "",
    badge: null,
    exact: false,
    activeLabel: true,
    iconSize: 30,
    linkClasses: "d-block p-2 panel-menu-item",
    badgeClasses: "bg-danger border-light",
  };

  constructor(props: PanelMenuItemProps) {
    super(props);
    this.classes = "position-relative panel-menu-item-root";
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { icon, label, badge, to, activeLabel, linkClasses, badgeClasses } =
      this.props;
    switch (key) {
      case "item": {
        if (to) {
          return {
            ...super.mutations(sectionName, section),
            classes: joinClasses(linkClasses, "panel-menu-link"),
          };
        }
        return {
          ...super.mutations(sectionName, section),
          component: undefined,
          tag: "span",
          classes: joinClasses(linkClasses, "panel-menu-link"),
        };
      }
      case "icon":
        if (typeof icon === "string") {
          return {
            active: !!icon,
            icon,
            style: {
              width: this.props.iconSize,
              height: this.props.iconSize,
              pointerEvents: "none",
            },
          };
        }
        if (icon && typeof icon === "object") {
          return { active: true, ...(icon as Record<string, any>) };
        }
        return { active: false };
      case "label":
        return {
          active: activeLabel !== false,
          content: label,
        };
      case "badge":
        return {
          active: badge !== undefined && badge !== null && badge !== "",
          content: badge,
          classes: joinClasses(section?.classes, badgeClasses),
        };
      case "submenu":
        return {
          active: !!this.props.children,
          content: this.props.children,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
