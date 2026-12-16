import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  sanitizeContainerName,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";
import Link from "@dblimp/core/navigation/react-router-link";
import ListContainer from "@dblimp/core/containers/list-container";

import Bs6ContainerBase, { type Bs6ContainerProps } from "../container-base";
import { contractStyle, joinClasses, sectionKey } from "../utils";
import PanelMenuItem from "./panel-menu-item";
import "./style.scss";

export interface PanelMenuEntry {
  name?: string;
  label?: string;
  icon?: string;
  to?: string;
  badge?: React.ReactNode;
  exact?: boolean;
  classes?: string | Record<string, any>;
  menu?: PanelMenuEntry[];
}

export interface PanelContainerProps extends Bs6ContainerProps {
  breakpoint?: number;
  contentTop?: Record<string, any>;
  icon?: string;
  iconSize?: string | number;
  link?: string;
  logo?: string;
  type?: "push" | "reveal";
  width?: string | number;
  menu?: PanelMenuEntry[];
  classes?: any;
}

export interface PanelContainerState extends JsonRenderComponentState {
  expanded: boolean;
  fixed: boolean;
  open: boolean;
}

/**
 * Schema-first sidebar panel.
 *
 * Removed the bs5 window resize listener / JS breakpoint measurement: layout
 * responsiveness is CSS-first via tokens and a viewport media query for the
 * page-level overlay (`breakpoint` prop), while the ResizeObserver adapter in
 * Bs6ContainerBase is notification-only. State updates are dispatched through
 * `update.<name>` on the eventHandler bus.
 */
export default class PanelContainer extends Bs6ContainerBase<
  PanelContainerProps,
  PanelContainerState
> {
  static override jsClass = "PanelContainer";

  static dependencies = { Icons, Link, ListContainer, PanelMenuItem };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "panel-width": "200px",
      "panel-bg": "var(--primary-bg, #0d6efd)",
      "panel-color": "var(--primary-contrast, #fff)",
      "panel-pad": "var(--spacer-2, 0.5rem)",
      "panel-radius": "var(--radius-5, 0.375rem)",
    },
    slots: ["root", "logo", "contentTop", "menu", "toggle"],
  });

  static override events = {
    ...Bs6ContainerBase.events,
    update: {
      description:
        "Emitted when panel interaction state changes (open/fixed/expanded).",
      payload: { open: "boolean", fixed: "boolean", expanded: "boolean" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      logoLink: {
        name: ["$props/name", "logoLink"],
        component: "Link",
        to: "$props/link",
        classes: "panel-logo-link",
        content: {
          logoImg: {
            name: ["$props/name", "logoImg"],
            tag: "img",
            classes: "logo",
          },
        },
      },
      contentTop: {
        name: ["$props/name", "contentTop"],
        tag: "div",
        classes: "panel-content-top",
      },
      panelMenu: {
        name: ["$props/name", "panelMenu"],
        component: "ListContainer",
        classes: "py-2 list-unstyled panel-menu",
      },
      toggleFixed: {
        name: ["$props/name", "toggleFixed"],
        tag: "button",
        classes:
          "pin-fixed p-0 shadow-none border-top pt-2 rounded-0 im-toggle-fixed d-flex align-items-center gap-2",
        style: { position: "sticky", bottom: 0 },
        _props: { type: "button" },
        content: {
          toggleIcon: {
            name: ["$props/name", "toggleIcon"],
            component: "Icons",
            icon: "lock",
          },
          toggleLabel: {
            name: ["$props/name", "toggleLabel"],
            tag: "span",
            classes: "panel-toggle-label",
            content: "Mantener abierto",
          },
        },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<PanelContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    breakpoint: 540,
    iconSize: 30,
    type: "push",
    width: 200,
    menu: [],
    classes: {
      ".": "",
      items: "",
    },
  };

  protected touchstartX = 0;
  protected touchendX = 0;
  protected emittingUpdate = false;
  protected collapseTimer?: ReturnType<typeof setTimeout>;
  protected pointerInside = false;

  constructor(props: PanelContainerProps) {
    super(props);
    Object.assign(this.state, {
      expanded: false,
      fixed: false,
      open: true,
    });
    this.eventHandlers.onMouseEnter = this.onMouseEnter;
    this.eventHandlers.onMouseLeave = this.onMouseLeave;
    this.eventHandlers.onTouchStart = this.onTouchStart;
    this.eventHandlers.onTouchEnd = this.onTouchEnd;
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  protected override get componentProps(): Record<string, any> {
    return {
      ...super.componentProps,
      onMouseEnter: this.onMouseEnter,
      onMouseLeave: this.onMouseLeave,
      onTouchStart: this.onTouchStart,
      onTouchEnd: this.onTouchEnd,
    };
  }

  protected override responsiveStyleSheet(): string {
    const responsive = super.responsiveStyleSheet();
    const breakpoint = this.props.breakpoint ?? 540;
    const selector = `[data-dbl-instance="${sanitizeContainerName(this.name)}"]`;
    const panelCss =
      `@media (width < ${breakpoint}px){${selector}{position:fixed;inset-block:0;inset-inline-start:0;z-index:1024;max-width:240px;}}` +
      `@container (width < ${breakpoint}px){${selector} .panel-menu-label{display:none;}}`;
    return [responsive, panelCss].filter(Boolean).join("\n");
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("update", this.handleUpdateEvent);
  }

  override componentWillUnmount(): void {
    clearTimeout(this.collapseTimer);
    this.collapseTimer = undefined;
    super.componentWillUnmount();
  }

  protected handleUpdateEvent = (payload: any): void => {
    if (this.emittingUpdate) return;
    const detail = this.detail<Record<string, any>>(payload);
    if (!detail || typeof detail !== "object") return;
    this.onUpdate(detail, false);
  };

  protected onUpdate = (update: Record<string, any>, dispatch?: boolean): void => {
    const newState: Partial<PanelContainerState> = {};
    if (typeof update.mobile !== "undefined") {
      // Legacy bs5 field, layout is CSS-first now.
    }
    if (typeof update.open !== "undefined") {
      newState.open = !!update.open;
    }
    if (typeof update.expanded !== "undefined") {
      newState.expanded = !!update.expanded;
    }
    if (typeof update.fixed !== "undefined") {
      newState.fixed = !!update.fixed;
      if (update.fixed) {
        newState.expanded = true;
      } else {
        newState.expanded = false;
      }
    }
    if (!Object.keys(newState).length) return;
    this.setState(newState as PanelContainerState);
    if (dispatch) {
      this.emittingUpdate = true;
      try {
        this.emit("update", update);
      } finally {
        this.emittingUpdate = false;
      }
    }
  };

  protected onToggleFixed = (e?: React.MouseEvent): void => {
    e?.stopPropagation();
    clearTimeout(this.collapseTimer);
    this.collapseTimer = undefined;
    this.onUpdate({ fixed: !this.state.fixed }, true);
  };

  protected onMouseEnter = (): void => {
    clearTimeout(this.collapseTimer);
    this.collapseTimer = undefined;
    this.pointerInside = true;
    if (this.state.fixed || this.state.expanded) return;
    this.onUpdate({ expanded: true }, false);
  };

  protected onMouseLeave = (e?: React.MouseEvent): void => {
    const related = (e?.relatedTarget as Node | null) ?? null;
    const root = this.ref.current as HTMLElement | null;
    if (
      related &&
      typeof Node !== "undefined" &&
      related instanceof Node &&
      root &&
      root.contains(related)
    ) {
      return;
    }
    this.pointerInside = false;
    clearTimeout(this.collapseTimer);
    this.collapseTimer = setTimeout(() => {
      this.collapseTimer = undefined;
      if (this.pointerInside) return;
      const currentRoot = this.ref.current as HTMLElement | null;
      if (currentRoot && currentRoot.matches?.(":hover")) return;
      if (this.state.fixed || !this.state.expanded) return;
      this.onUpdate({ expanded: false }, false);
    }, 120);
  };

  protected onTouchStart = (e: React.TouchEvent): void => {
    this.touchstartX = e.changedTouches?.[0]?.screenX ?? 0;
  };

  protected onTouchEnd = (e: React.TouchEvent): void => {
    this.touchendX = e.changedTouches?.[0]?.screenX ?? 0;
    const diff = Math.abs(this.touchendX - this.touchstartX);
    if (diff < 18) return;
    if (this.touchendX < this.touchstartX) {
      this.onUpdate({ open: false, fixed: false }, true);
    } else if (this.touchendX > this.touchstartX) {
      this.onUpdate({ open: true }, true);
    }
  };

  protected renderMenu(
    items: PanelMenuEntry[] = [],
    prefix = "menu"
  ): React.ReactNode {
    const { name, iconSize, classes } = this.props;
    const activeLabel = this.state.expanded || this.state.fixed;
    return items.map((item, index) => {
      const itemName = `${name}-${prefix}-${index}`;
      const itemLinkClasses =
        typeof item.classes === "string"
          ? joinClasses("d-block p-2 panel-menu-item", item.classes)
          : joinClasses(
              "d-block p-2 panel-menu-item",
              classes?.items ?? ""
            );
      return (
        <PanelMenuItem
          key={item.name || itemName}
          name={itemName}
          label={item.label}
          icon={item.icon}
          to={item.to}
          badge={item.badge}
          exact={item.exact}
          iconSize={iconSize}
          activeLabel={activeLabel}
          linkClasses={itemLinkClasses}
        >
          {item.menu && item.menu.length > 0 ? (
            <ListContainer
              name={`${itemName}-submenu`}
              classes="list-unstyled panel-menu panel-submenu"
            >
              {this.renderMenu(item.menu, `${prefix}-${index}`)}
            </ListContainer>
          ) : null}
        </PanelMenuItem>
      );
    });
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { expanded, fixed } = this.state;
    switch (key) {
      case "logoLink":
        return {
          ...super.mutations(sectionName, section),
          to: this.props.link || "/",
          classes: joinClasses(
            "panel-logo-link",
            expanded ? "expanded" : "collapsed"
          ),
        };
      case "logoImg":
        return expanded
          ? {
              classes: "logo expanded",
              _props: {
                src: this.props.logo || this.props.icon,
                width: this.props.width,
                alt: "",
              },
            }
          : {
              classes: "logo",
              _props: {
                src: this.props.icon,
                width: this.props.iconSize,
                alt: "",
              },
            };
      case "contentTop":
        return {
          active: !!this.props.contentTop,
          content: this.props.contentTop
            ? this.jsonRender.buildContent(this.props.contentTop)
            : null,
        };
      case "panelMenu":
        return {
          ...super.mutations(sectionName, section),
          content: this.renderMenu(this.props.menu ?? []),
        };
      case "toggleFixed":
        return {
          active: true,
          classes: section?.classes,
          _props: { onClick: this.onToggleFixed },
        };
      case "toggleIcon":
        return {
          icon: fixed ? "unlocked" : "lock",
          width: this.props.iconSize,
          height: this.props.iconSize,
          classes: "align-middle",
          style: {
            width: this.props.iconSize,
            height: this.props.iconSize,
          },
        };
      case "toggleLabel":
        return {
          content: fixed ? "Permitir cerrar" : "Mantener abierto",
        };
      default:
        return super.mutations(sectionName, section);
    }
  }

  override render() {
    const { expanded, fixed, open } = this.state;
    if (!open) {
      return (
        <div
          className={joinClasses("panel-slide2open", this.props.name)}
          ref={this.ref as React.RefObject<HTMLDivElement>}
          onTouchStart={this.onTouchStart}
          onTouchEnd={this.onTouchEnd}
          onClick={() => this.onUpdate({ open: true }, true)}
        />
      );
    }
    const { width = 200, type, breakpoint = 540 } = this.props;
    const widthValue =
      typeof width === "number" ? `${width}px` : String(width);
    this.classes = joinClasses(
      expanded ? "expanded" : "close",
      fixed ? "fixed" : "",
      type === "reveal" ? "inset" : ""
    );
    this.style = contractStyle(
      PanelContainer.styleContract,
      this.props.name,
      {
        "--dbl-panel-width": widthValue,
        "--dbl-panel-breakpoint": `${breakpoint}px`,
      } as React.CSSProperties
    );
    return super.render();
  }
}
