import React from "react";
import { Icons } from "@dblimp/icomoon";
import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  defineStyleContract,
  extractNodeString,
  randomS4,
  resolveRefs,
  splitAndFlat,
} from "@dblimp/core";

import {
  CollapseLike,
  bindCollapseLifecycle,
  disposeCollapse,
  ensureCollapse,
  hideCollapse,
  showCollapse,
} from "./helpers/collapse-bridge";
import { normalizeMenuList } from "./helpers/menu-utils";
import { NavigationNavLink } from "./helpers/router-links";
import { styleFromContract } from "./helpers/style";
import schema from "./navbar-schema.json";
import "./style.scss";

export interface NavbarMenuItem {
  path: string;
  icon?: string;
  label?: React.ReactNode;
  exact?: boolean;
}

export interface NavbarProps extends JsonRenderComponentProps {
  activeClassName?: string;
  background?: string | false;
  centeredLogo?: boolean;
  className?: string | string[];
  expand?: string;
  logo?: string | null;
  logoHeight?: number | string;
  menu?: Record<string, NavbarMenuItem> | NavbarMenuItem[];
  menuLeft?: Record<string, NavbarMenuItem> | NavbarMenuItem[];
  menuPosition?: "right" | "left";
  menuRight?: Record<string, NavbarMenuItem> | NavbarMenuItem[];
  shadow?: boolean | string;
  site?: React.ReactNode;
  textOverColor?: string;
}

export interface NavbarState extends JsonRenderComponentState {
  expanded: boolean;
}

/**
 * Schema-first Bootstrap 6 navbar. Responsive expansion relies on Bootstrap 6
 * container-query utilities (`md:navbar-expand`), while Collapse is bridged to
 * the normalized event contract.
 */
export default class Navbar extends JsonRenderComponent<
  NavbarProps,
  NavbarState
> {
  static override jsClass = "Navbar";
  static override template = schema as any;
  static dependencies = { NavigationNavLink, Icons };
  static slots: string[] = [];

  static events = {
    open: {
      description: "Mobile navbar collapse opened",
      payload: { open: "boolean", id: "string" },
    },
    close: {
      description: "Mobile navbar collapse closed",
      payload: { open: "boolean", id: "string" },
    },
    select: {
      description: "A navbar menu link was clicked",
      payload: { href: "string", label: "string" },
    },
    change: {
      description: "Navbar collapse state changed",
      payload: { open: "boolean", id: "string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "navbar-pad-x": "0",
      "navbar-pad-y": "0.5rem",
      "navbar-min-height": "3.5rem",
      "navbar-brand-gap": "0.5rem",
    },
    slots: ["root", "brand", "toggler", "collapse", "menu", "item"],
  });

  static override defaultProps: Partial<NavbarProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "navbar",
    activeClassName: "active",
    logo: null,
    background: false,
    textOverColor: "light",
    logoHeight: 30,
    expand: "md",
    menuPosition: "right",
    shadow: false,
    centeredLogo: false,
  };

  id = `${Navbar.jsClass}-${randomS4()}`;

  protected collapseElement?: HTMLElement | null;
  protected collapseInstance?: CollapseLike | null;
  protected collapseCleanup?: () => void;
  protected pendingExpanded?: boolean;

  constructor(props: NavbarProps) {
    super(props);
    Object.assign(this.state, { expanded: false });
    const contract =
      (this.constructor as typeof Navbar).styleContract ?? Navbar.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "navbar"),
      ...this.style,
    };
    this.onTogglerClick = this.onTogglerClick.bind(this);
    this.handleRootClick = this.handleRootClick.bind(this);
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.bindCollapse();
  }

  override componentWillUnmount(): void {
    this.collapseCleanup?.();
    this.collapseCleanup = undefined;
    disposeCollapse(this.collapseInstance);
    this.collapseInstance = null;
    super.componentWillUnmount();
  }

  protected override onEvent(e: Event): void {
    // Clicks are handled by the schema root handler to emit normalized select.
    if (e.type === "click") return;
  }

  protected getCollapseElement(): HTMLElement | null {
    const fromRef = this.ref.current?.querySelector?.(
      ".navbar-collapse"
    ) as HTMLElement | null;
    if (fromRef) return fromRef;
    if (typeof document !== "undefined") {
      return document.getElementById(this.id) as HTMLElement | null;
    }
    return null;
  }

  protected bindCollapse(): void {
    const element = this.getCollapseElement();
    if (!element) return;
    this.collapseElement = element;
    this.collapseInstance = ensureCollapse(element);
    this.collapseCleanup = bindCollapseLifecycle(element, {
      onShown: () => this.syncExpanded(true),
      onHidden: () => this.syncExpanded(false),
    });
  }

  protected syncExpanded(expanded: boolean): void {
    if (this.pendingExpanded === expanded) return;
    if (this.state.expanded === expanded) return;
    this.setExpanded(expanded);
  }

  protected setExpanded(expanded: boolean): void {
    this.setState({ expanded }, () => {
      this.pendingExpanded = undefined;
      const detail = { open: expanded, id: this.id };
      this.emit(expanded ? "open" : "close", detail);
      this.emit("change", detail);
    });
  }

  protected onTogglerClick(e: React.MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
    const expanded = !this.state.expanded;
    if (!this.collapseElement) this.bindCollapse();
    if (!this.collapseInstance && this.collapseElement) {
      this.collapseInstance = ensureCollapse(this.collapseElement);
    }
    this.pendingExpanded = expanded;
    if (expanded) showCollapse(this.collapseInstance);
    else hideCollapse(this.collapseInstance);
    this.setExpanded(expanded);
  }

  protected handleRootClick(e: React.MouseEvent): void {
    const target = e.target as HTMLElement | null;
    const link = target?.closest?.(
      "a.nav-link, a.navbar-brand"
    ) as HTMLElement | null;
    if (!link) return;
    const href = link.getAttribute("href") ?? undefined;
    this.emit("select", {
      href,
      to: href,
      label: link.textContent?.trim() ?? "",
    });
  }

  protected rootClasses(): string {
    const {
      textOverColor,
      background,
      expand,
      shadow,
      classes,
      className,
    } = this.props;
    const cn: Array<string | string[] | false | undefined> = [
      "Navbar",
      "navbar",
    ];
    if (textOverColor) cn.push(`navbar-${textOverColor}`);
    if (background) cn.push(`bg-${background}`);
    if (expand) {
      cn.push(
        expand === "always" || (expand as unknown) === true
          ? "navbar-expand"
          : `${expand}:navbar-expand`
      );
    }
    if (shadow) {
      cn.push(typeof shadow === "string" ? `shadow-${shadow}` : "shadow");
    }
    cn.push(classes as any, className);
    return splitAndFlat(cn, " ").join(" ");
  }

  protected logoClasses(centered: boolean): string[] {
    const { centeredLogo, expand } = this.props;
    const classes = ["navbar-brand"];
    if (!centered) {
      if (centeredLogo && expand) {
        classes.push(
          expand === "always" || (expand as unknown) === true
            ? "d-none"
            : `${expand}:d-none`
        );
      }
      return classes;
    }
    classes.push("m-0");
    if (expand === "always" || (expand as unknown) === true) {
      classes.push("d-block");
    } else if (expand) {
      classes.push("d-none", `${expand}:d-block`);
    }
    return classes;
  }

  protected logoState(centered: boolean): any {
    const { logo, site, centeredLogo } = this.props;
    const hasBrand = !!(logo || site);
    if (!hasBrand) return { active: false };
    if (centered && !centeredLogo) return { active: false };
    return {
      active: true,
      classes: splitAndFlat(this.logoClasses(centered), " ").join(" "),
    };
  }

  protected logoImageState(): any {
    const { logo, logoHeight, site } = this.props;
    return {
      active: !!logo,
      _props: {
        src: logo ?? undefined,
        alt: extractNodeString(site) ?? "",
        height: logoHeight,
      },
    };
  }

  protected buildMenuSections(menu: unknown): any[] {
    const constructor = this.constructor as typeof Navbar;
    const definition = constructor.template?.definitions?.navItem;
    if (!definition) return [];
    return normalizeMenuList(menu as any).map((item) => {
      const section: any = resolveRefs(definition, {
        props: this.props,
        state: this.state,
        data: item,
      });
      section.to = item.path;
      section.end = item.exact;
      section.classes = "nav-link";
      if (Array.isArray(section.content)) {
        const iconSection = section.content.find(
          (child: any) =>
            child && typeof child === "object" && child.component === "Icons"
        );
        if (iconSection) {
          iconSection.icon = item.icon;
          iconSection.active = !!item.icon;
        }
        if (section.content.length > 1) section.content[1] = item.label;
      }
      return section;
    });
  }

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    switch (id) {
      case "root":
        return {
          classes: this.rootClasses(),
          _props: { onClick: this.handleRootClick },
        };
      case "logoHidden":
        return this.logoState(false);
      case "logoCentered":
        return this.logoState(true);
      case "logoHiddenImg":
      case "logoCenteredImg":
        return this.logoImageState();
      case "logoHiddenSite":
      case "logoCenteredSite":
        return { active: !!this.props.site, content: this.props.site };
      case "toggler":
        return {
          _props: {
            type: "button",
            "aria-label": "Toggle navigation",
            "aria-controls": this.id,
            "aria-expanded": this.state.expanded ? "true" : "false",
            onClick: this.onTogglerClick,
          },
        };
      case "collapse":
        return { _props: { id: this.id } };
      case "menu":
        return {
          active: !this.props.centeredLogo,
          classes: splitAndFlat(
            ["navbar-nav", this.props.menuPosition === "right" ? "ms-auto" : ""],
            " "
          ).join(" "),
          content: this.buildMenuSections(this.props.menu),
        };
      case "menuLeft":
        return {
          active: !!this.props.centeredLogo,
          content: this.buildMenuSections(this.props.menuLeft),
        };
      case "menuRight":
        return {
          active: !!this.props.centeredLogo,
          content: this.buildMenuSections(this.props.menuRight),
        };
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
