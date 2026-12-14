import React from "react";
import { Icons } from "@dblimp/icomoon";
import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  defineStyleContract,
} from "@dblimp/core";

import { menuEntries } from "./helpers/menu-utils";
import { NavigationNavLink } from "./helpers/router-links";
import { styleFromContract } from "./helpers/style";
import schema from "./side-navigation-schema.json";
import "./style.scss";

export interface SideNavigationItem {
  name?: string;
  path: string;
  icon?: string;
  label: React.ReactNode;
  exact?: boolean;
}

export interface SideNavigationProps
  extends JsonRenderComponentProps {
  className?: string;
  iconSize?: number;
  menu?: SideNavigationItem[] | Record<string, SideNavigationItem>;
  style?: React.CSSProperties;
}

export interface SideNavigationState extends JsonRenderComponentState {
  stick: boolean;
  icon: string;
}

/**
 * Schema-first collapsible side navigation with container-query label
 * collapse and normalized `change` / `select` events.
 */
export default class SideNavigation extends JsonRenderComponent<
  SideNavigationProps,
  SideNavigationState
> {
  static override jsClass = "SideNavigation";
  static override template = schema as any;
  static dependencies = { Icons, NavigationNavLink };
  static slots: string[] = [];

  static events = {
    change: {
      description: "Side navigation stick/collapsed mode changed",
      payload: { stick: "boolean", icon: "string" },
    },
    select: {
      description: "A side navigation item was selected",
      payload: { path: "string", label: "any", icon: "string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "side-nav-width": "16rem",
      "side-nav-collapsed": "4rem",
      "side-nav-pad-x": "0.75rem",
      "side-nav-pad-y": "0.5rem",
    },
    slots: ["root", "toggle", "item", "link", "icon", "label"],
  });

  static override defaultProps: Partial<SideNavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "side-navigation",
    className: "",
    style: {},
    menu: [],
    iconSize: 40,
  };

  protected override classes: string | string[] = "";

  constructor(props: SideNavigationProps) {
    super(props);
    Object.assign(this.state, {
      stick: false,
      icon: "chevron-right",
    });
    if (props.className) this.classes = props.className;
    const contract =
      (this.constructor as typeof SideNavigation).styleContract ??
      SideNavigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "side-navigation"),
      ...this.style,
    };
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") return;
  }

  stick = (): void => {
    const stick = !this.state.stick;
    const icon = stick ? "thumb-tack" : "chevron-right";
    this.setState(
      { stick, icon, localClasses: stick ? "stick" : "" } as any,
      () => {
        try {
          const isJsdom =
            typeof navigator !== "undefined" &&
            /jsdom/i.test(navigator.userAgent ?? "");
          if (
            !isJsdom &&
            typeof window !== "undefined" &&
            typeof window.focus === "function"
          ) {
            window.focus();
          }
        } catch {
          // ignore focus failures in restricted contexts.
        }
        this.emit("change", { stick, icon });
      }
    );
  };

  protected buildItems(): any[] {
    const iconSize = this.props.iconSize ?? 40;
    return menuEntries(this.props.menu || [])
      .map(([key, item], index) => {
        const name = `${this.props.name}-item-${key}-${index}`;
        return {
          name,
          tag: "li",
          classes: "nav-item",
          _props: {
            onClick: () =>
              this.emit("select", {
                path: item.path,
                label: item.label,
                icon: item.icon,
                exact: item.exact,
              }),
          },
          content: {
            link: {
              name: `${name}-link`,
              component: "NavigationNavLink",
              to: item.path,
              end: item.exact,
              classes: "nav-link",
              content: [
                {
                  name: `${name}-icon`,
                  component: "Icons",
                  icon: item.icon,
                  inline: false,
                  width: iconSize,
                  height: iconSize,
                  active: !!item.icon,
                },
                {
                  name: `${name}-label`,
                  tag: "span",
                  classes: "text-collapse",
                  content: item.label,
                },
              ],
            },
          },
        };
      })
      .filter(Boolean);
  }

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    switch (id) {
      case "toggleWrap": {
        const size = this.props.iconSize ?? 40;
        return { style: { width: size, height: size } };
      }
      case "toggle":
        return { _props: { onClick: this.stick } };
      case "toggleIcon":
        return { icon: this.state.icon };
      case "items":
        return { content: this.buildItems() };
      default:
        break;
    }
    return super.mutations(name, conf);
  }

  protected sectionId(name: string): string {
    const prefix = `${this.props.name}-`;
    return name.startsWith(prefix) ? name.slice(prefix.length) : name;
  }
}
