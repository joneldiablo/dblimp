import React from "react";
import FloatingContainer from "@dblimp/floating";
import { Icons } from "@dblimp/icomoon";
import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  deepMerge,
  defineStyleContract,
  emitEvent,
  extractNodeString,
  splitAndFlat,
} from "@dblimp/core";

import {
  CollapseLike,
  bindCollapseLifecycle,
  disposeCollapse,
  ensureCollapse,
  getCollapseInstance,
  hideCollapse,
  showCollapse,
} from "./helpers/collapse-bridge";
import {
  MenuInput,
  hasMenuItems,
  normalizeMenuList,
} from "./helpers/menu-utils";
import { NavigationNavLink } from "./helpers/router-links";
import { styleFromContract } from "./helpers/style";
import schema from "./navigation-schema.json";
import "./style.scss";

export interface NavigationItem {
  active?: boolean;
  classes?: string | string[];
  content?: React.ReactNode | string | any[];
  disabled?: boolean;
  end?: boolean;
  floatingClasses?: string | string[];
  hasAnActive?: boolean;
  href?: string;
  icon?: false | string;
  iconProps?: Record<string, any>;
  itemClasses?: string | string[];
  itemProps?: Record<string, any>;
  label?: React.ReactNode;
  menu?: NavigationItem[] | Record<string, NavigationItem>;
  name: string;
  parent?: NavigationItem | string;
  path?: string;
  strict?: boolean;
  to?: string;
  open?: boolean;
  activeCaretClasses?: string | string[];
  caretClasses?: string | string[];
  iconClasses?: string | string[];
  title?: string | React.ReactNode;
}

export interface NavigationProps<TItem extends NavigationItem = NavigationItem>
  extends JsonRenderComponentProps {
  menu?: TItem[] | Record<string, TItem>;
  caretIcons?: [string, string];
  navLink?: boolean;
  activeClasses?: string;
  inactiveClasses?: string;
  pendingClasses?: string;
  transitioningClasses?: string;
  itemTag?: keyof React.JSX.IntrinsicElements;
  itemClasses?: string | string[];
  linkClasses?: string | string[];
  caretClasses?: string | string[];
  activeCaretClasses?: string | string[];
  floatingClasses?: string;
  iconClasses?: string;
  iconProps?: Record<string, any>;
  toggle?: string;
  open?: boolean;
  location?: { pathname: string };
  mutations?: (name: string, conf: any) => any;
}

export interface NavigationState extends JsonRenderComponentState {
  carets: Record<string, string>;
  open: boolean;
}

interface CollapseControl<TItem extends NavigationItem = NavigationItem> {
  ref: HTMLElement;
  item: TItem;
  submenuOpen: boolean;
  collapse?: CollapseLike | null;
  cleanup?: () => void;
}

/**
 * Schema-first hierarchical navigation.
 *
 * The menu tree is rendered as JSON sections through `JsonRender`; the
 * imperative bridge only manages active-route state and Bootstrap 6 Collapse
 * submenus/floating menus, emitting normalized events through `eventHandler`.
 */
export default class Navigation<
  TItem extends NavigationItem = NavigationItem,
  TProps extends NavigationProps<TItem> = NavigationProps<TItem>,
  TState extends NavigationState = NavigationState
> extends JsonRenderComponent<TProps, TState> {
  static override jsClass = "Navigation";
  static override template = schema as any;
  static dependencies = { Icons, NavigationNavLink, FloatingContainer };
  static slots: string[] = [];

  static events = {
    open: {
      description: "Navigation or one of its submenus/floating menus opened",
      payload: { open: "boolean", item: "string", pathname: "string" },
    },
    close: {
      description: "Navigation or one of its submenus closed",
      payload: { open: "boolean", item: "string", pathname: "string" },
    },
    select: {
      description: "A navigation item was selected",
      payload: { name: "string", path: "string", href: "string" },
    },
    change: {
      description: "Navigation open state or active route changed",
      payload: { open: "boolean", pathname: "string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "nav-gap": "0.25rem",
      "nav-link-padding-x": "0.75rem",
      "nav-link-padding-y": "0.375rem",
      "nav-caret-size": "1.8rem",
      "nav-z-index": 1050,
    },
    slots: [
      "root",
      "items",
      "item",
      "link",
      "icon",
      "label",
      "caret",
      "submenu",
      "floating",
    ],
  });

  static override defaultProps: Partial<NavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "navigation",
    menu: [],
    caretIcons: ["angle-up", "angle-down"],
    navLink: true,
    activeClasses: "active",
    inactiveClasses: "",
    pendingClasses: "pending",
    transitioningClasses: "transitioning",
    itemTag: "div",
    itemClasses: "",
    linkClasses: "",
    caretClasses: "",
    activeCaretClasses: "",
    floatingClasses: "",
    iconClasses: "mx-2",
    iconProps: {},
    toggle: undefined,
    open: true,
  };

  protected override tag: any = "nav";
  protected activeElements: Record<string, boolean> = {};
  protected flatItems: Record<string, TItem> = {};
  protected collapses: Record<string, CollapseControl<TItem>> = {};
  protected itemsRefs: { current: Record<string, any> } = { current: {} };
  protected itemRefCallbacks = new Map<string, (ref: any) => void>();
  protected collapseRefCallbacks = new Map<
    string,
    (ref: HTMLElement | null) => void
  >();
  protected activeItem?: TItem;
  protected pathname?: string;
  protected toggleChannel?: string;
  protected floatingTimers = new Set<NodeJS.Timeout>();

  constructor(props: TProps) {
    super(props);
    this.itemsRefs.current = {};
    this.collapses = {};
    const open = typeof props.open !== "boolean" || props.open;
    Object.assign(this.state, {
      carets: {},
      open,
      pathname: props.location?.pathname,
      localClasses: `nav ${open ? "label-show" : "label-collapsed"}`,
    });
    const contract =
      (this.constructor as typeof Navigation).styleContract ??
      Navigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "navigation"),
      ...this.style,
    };
    this.reindexMenu();
    this.hide = this.hide.bind(this);
    this.onToggleBtn = this.onToggleBtn.bind(this);
  }

  override componentDidMount(): void {
    super.componentDidMount();
    if (this.props.toggle) {
      this.toggleChannel = this.on(this.props.toggle, this.onToggleBtn);
    }
  }

  override componentDidUpdate(prevProps: TProps): void {
    if (prevProps.toggle !== this.props.toggle) {
      if (this.toggleChannel) {
        this.off(this.toggleChannel);
        this.toggleChannel = undefined;
      }
      if (this.props.toggle) {
        this.toggleChannel = this.on(this.props.toggle, this.onToggleBtn);
      }
    }

    if (
      typeof this.props.open === "boolean" &&
      prevProps.open !== this.props.open &&
      this.props.open !== this.state.open
    ) {
      const open = this.props.open;
      this.setState(
        {
          open,
          localClasses: open ? "nav label-show" : "nav label-collapsed",
        } as any,
        () => {
          const detail = {
            open,
            pathname: this.getPathname(),
            item: this.activeItem,
          };
          this.emit(open ? "open" : "close", detail);
          this.emit("change", detail);
        }
      );
    }

    const locationChanged =
      prevProps.location?.pathname !== this.props.location?.pathname;
    if (prevProps.menu !== this.props.menu || locationChanged) {
      this.reindexMenu();
      this.forceUpdate();
      if (locationChanged) this.onChangeRoute(this.props.location!);
    }
  }

  override componentWillUnmount(): void {
    this.floatingTimers.forEach((timer) => clearTimeout(timer));
    this.floatingTimers.clear();
    Object.values(this.collapses).forEach((control) => {
      control.cleanup?.();
      disposeCollapse(control.collapse);
    });
    this.collapses = {};
    super.componentWillUnmount();
  }

  get childrenIn(): string {
    return `${this.props.name}-children`;
  }

  protected override onEvent(e: Event): void {
    // Item/submenu clicks emit normalized `select`/`open`/`close` events.
    if (e.type === "click") return;
  }

  protected getPathname(): string | undefined {
    return this.props.location?.pathname ?? this.pathname;
  }

  protected sectionId(name: string): string {
    const prefix = `${this.props.name}-`;
    return name.startsWith(prefix) ? name.slice(prefix.length) : name;
  }

  protected reindexMenu(): void {
    this.flatItems = {};
    const visit = (menu: MenuInput<TItem>, parent?: TItem): void => {
      normalizeMenuList(menu).forEach((raw) => {
        const item = {
          ...raw,
          parent: parent ? parent.name : undefined,
          hasAnActive: false,
        } as TItem;
        this.flatItems[item.name] = item;
        if (hasMenuItems(item)) visit(item.menu as MenuInput<TItem>, item);
      });
    };
    visit(this.props.menu);

    const pathname = this.getPathname();
    let activeItem: TItem | undefined;
    Object.values(this.flatItems).forEach((item) => {
      const path = item.path || item.to;
      if (!path || !pathname) return;
      const exact = item.end || item.strict;
      const matches = exact
        ? pathname === path
        : pathname === path || pathname.startsWith(`${path}/`);
      if (matches) activeItem = item;
    });

    if (activeItem) {
      this.activeItem = activeItem;
      activeItem.hasAnActive = true;
      let nextName = activeItem.parent as string | undefined;
      const visited = new Set<string>([activeItem.name]);
      while (nextName && !visited.has(nextName)) {
        visited.add(nextName);
        const parent = this.flatItems[nextName];
        if (!parent) break;
        parent.hasAnActive = true;
        nextName = parent.parent as string | undefined;
      }
    } else {
      this.activeItem = undefined;
    }
  }

  /** Compatibility helper: finds/reindexes the first active menu item. */
  protected findFirstActive(
    _menu: MenuInput<TItem>,
    _parent?: TItem
  ): TItem | undefined {
    this.reindexMenu();
    return this.activeItem;
  }

  protected onChangeRoute(location: { pathname: string }): void {
    this.pathname = location.pathname;
    this.emit("change", {
      pathname: this.pathname,
      item: this.activeItem,
      open: this.state.open,
    });
  }

  protected onChangeLocation(location: { pathname: string }): void {
    this.pathname = location.pathname;
    this.reindexMenu();
  }

  protected onToggleBtn(): void {
    this.toggleText();
  }

  protected toggleText(open: boolean = !this.state.open): void {
    this.setState(
      {
        open,
        localClasses: open ? "nav label-show" : "nav label-collapsed",
      } as any,
      () => {
        const detail = {
          open,
          pathname: this.getPathname(),
          item: this.activeItem,
        };
        this.emit(open ? "open" : "close", detail);
        this.emit("change", detail);
      }
    );
  }

  protected getItemRef(item: TItem): (ref: any) => void {
    let callback = this.itemRefCallbacks.get(item.name);
    if (!callback) {
      callback = (ref: any) => {
        if (ref) this.itemsRefs.current![item.name] = ref;
      };
      this.itemRefCallbacks.set(item.name, callback);
    }
    return callback;
  }

  protected getCollapseRef(
    item: TItem
  ): (ref: HTMLElement | null) => void {
    let callback = this.collapseRefCallbacks.get(item.name);
    if (!callback) {
      callback = (ref: HTMLElement | null) => this.collapseRef(ref, item);
      this.collapseRefCallbacks.set(item.name, callback);
    }
    return callback;
  }

  protected collapseRef(ref: HTMLElement | null, item: TItem): void {
    if (!ref) {
      const existing = this.collapses[item.name];
      if (existing) {
        existing.cleanup?.();
        disposeCollapse(existing.collapse);
        delete this.collapses[item.name];
      }
      return;
    }
    const existing = this.collapses[item.name];
    if (existing?.ref === ref) {
      existing.item = item;
      return;
    }
    existing?.cleanup?.();
    disposeCollapse(existing?.collapse);
    const control: CollapseControl<TItem> = {
      ref,
      item,
      submenuOpen: existing?.submenuOpen ?? false,
    };
    control.cleanup = bindCollapseLifecycle(ref, {
      onShown: () => this.handleCollapseShown(item.name),
      onHidden: () => this.handleCollapseHidden(item.name),
    });
    this.collapses[item.name] = control;
  }

  protected setCaret(itemName: string, icon: string): void {
    const carets = { ...this.state.carets, [itemName]: icon };
    this.setState({ carets } as any);
  }

  protected handleCollapseShown(itemName: string): void {
    const control = this.collapses[itemName];
    const wasClosed = control ? !control.submenuOpen : false;
    if (control) control.submenuOpen = true;
    this.setCaret(itemName, this.props.caretIcons?.[0] ?? "angle-up");
    if (wasClosed) {
      this.emit("open", {
        open: true,
        item: itemName,
        pathname: this.getPathname(),
      });
    }
  }

  protected handleCollapseHidden(itemName: string): void {
    const control = this.collapses[itemName];
    const wasOpen = control?.submenuOpen ?? false;
    if (control) control.submenuOpen = false;
    this.setCaret(itemName, this.props.caretIcons?.[1] ?? "angle-down");
    if (wasOpen) {
      this.emit("close", {
        open: false,
        item: itemName,
        pathname: this.getPathname(),
      });
    }
  }

  protected onToggleSubmenu(e: React.MouseEvent, item: TItem): void {
    if (!hasMenuItems(item) || !this.state.open) return;
    e.stopPropagation();
    e.preventDefault();

    const control = this.collapses[item.name];
    if (!control) return;
    if (!control.collapse) control.collapse = ensureCollapse(control.ref);

    if (!control.submenuOpen) {
      control.submenuOpen = true;
      this.setCaret(item.name, this.props.caretIcons?.[0] ?? "angle-up");
      showCollapse(control.collapse);
      this.emit("open", {
        open: true,
        item: item.name,
        pathname: this.getPathname(),
      });
    } else {
      Array.from(control.ref.querySelectorAll(".collapse"))
        .reverse()
        .forEach((collapseEl) => {
          if (collapseEl === control.ref) return;
          hideCollapse(getCollapseInstance(collapseEl));
        });
      control.submenuOpen = false;
      this.setCaret(item.name, this.props.caretIcons?.[1] ?? "angle-down");
      hideCollapse(control.collapse);
      this.emit("close", {
        open: false,
        item: item.name,
        pathname: this.getPathname(),
      });
    }
  }

  protected onToggleFloating(e: React.MouseEvent | undefined, item: TItem): void {
    e?.stopPropagation?.();
    e?.preventDefault?.();
    emitEvent(`update.${item.name}Floating`, { open: true });
    const timer = setTimeout(() => {
      this.floatingTimers.delete(timer);
      this.forceUpdate();
    }, 350);
    this.floatingTimers.add(timer);
    this.emit("open", {
      open: true,
      item: item.name,
      pathname: this.getPathname(),
      floating: true,
    });
  }

  protected hide(e: Event): void {
    const target = e.target as HTMLElement | null;
    const id = target?.id ?? "";
    const itemName = id.endsWith("-collapse")
      ? id.slice(0, -"-collapse".length)
      : id;
    if (itemName) this.handleCollapseHidden(itemName);
  }

  protected setActive(name: string, isActive: boolean): false {
    this.activeElements[name] = isActive;
    return false;
  }

  protected hasAnActive(menuItem: TItem): string {
    const parentName = menuItem.parent;
    if (!parentName) return menuItem.name;
    const parent =
      typeof parentName === "string" ? this.flatItems[parentName] : parentName;
    if (parent) {
      parent.hasAnActive = true;
      return this.hasAnActive(parent as TItem);
    }
    return menuItem.name;
  }

  protected isItemActive(item: TItem): boolean {
    if (this.activeElements[item.name] !== undefined) {
      return this.activeElements[item.name];
    }
    const path = item.path || item.to;
    const pathname = this.getPathname();
    if (!path || !pathname) return false;
    const exact = item.end || item.strict;
    return exact
      ? pathname === path
      : pathname === path || pathname.startsWith(`${path}/`);
  }

  protected onCaretClick(e: React.MouseEvent, item: TItem): void {
    e.stopPropagation();
    e.preventDefault();
    if (item.disabled || this.props.disabled) return;
    if (this.state.open) this.onToggleSubmenu(e, item);
    else this.onToggleFloating(e, item);
  }

  protected handleItemClick(e: React.MouseEvent, item: TItem): void {
    e.stopPropagation();
    const disabled = item.disabled || this.props.disabled;
    if (disabled) {
      e.preventDefault();
      return;
    }
    const hasChildren = hasMenuItems(item);
    if (hasChildren && this.state.open) {
      e.preventDefault();
      this.onToggleSubmenu(e, item);
      return;
    }
    if (hasChildren && !this.state.open && !(item.path || item.to)) {
      e.preventDefault();
      this.onToggleFloating(e, item);
      return;
    }
    this.setActive(item.name, true);
    this.emit("select", {
      name: item.name,
      item,
      path: item.path || item.to,
      href: item.href,
    });
  }

  protected resolveItem(itemRaw: TItem, parent?: TItem): TItem {
    const modifiedItem = this.props.mutations
      ? this.props.mutations(`${this.props.name}.${itemRaw.name}`, itemRaw) || {}
      : {};
    const indexed = this.flatItems[itemRaw.name];
    return {
      ...(indexed || {}),
      ...itemRaw,
      ...modifiedItem,
      parent: (parent?.name ?? itemRaw.parent ?? indexed?.parent) as any,
    } as TItem;
  }

  protected buildInnerSchema(item: TItem, open: boolean, parent?: TItem): any {
    const innerChildren: any[] = [];
    if (item.content !== undefined) {
      const contentCfg = item.content as any;
      const node = Array.isArray(contentCfg)
        ? contentCfg[open ? 0 : 1]
        : contentCfg;
      if (node !== undefined) {
        const parsed = this.jsonRender.buildContent(node);
        if (parsed !== false && parsed !== null && parsed !== undefined) {
          innerChildren.push(parsed);
        }
      }
    } else {
      if (item.icon !== false && item.icon !== undefined && item.icon !== null) {
        const iconProps = deepMerge(
          {},
          this.props.iconProps || {},
          item.iconProps || {}
        );
        innerChildren.push({
          name: `${item.name}-icon`,
          component: "Icons",
          icon: item.icon,
          classes: splitAndFlat(
            [item.iconClasses || this.props.iconClasses],
            " "
          ).join(" "),
          title: item.title || extractNodeString(item.label),
          inline: true,
          ...iconProps,
          style: { fill: "currentColor", ...(iconProps.style || {}) },
        });
      }
      if (open || !!parent) {
        innerChildren.push({
          name: `${item.name}-label`,
          tag: "span",
          classes: "label",
          content: item.label,
        });
      }
    }
    return {
      name: `${item.name}-inner`,
      tag: "span",
      content: innerChildren,
    };
  }

  protected buildItemSchema(
    itemRaw: TItem,
    index: number,
    parent?: TItem
  ): any {
    if (!itemRaw) return null;
    const item = this.resolveItem(itemRaw, parent);
    if (item.active === false) return null;

    const {
      caretIcons = ["angle-up", "angle-down"],
      navLink = true,
      itemTag = "div",
      activeClasses = "active",
      activeCaretClasses,
      caretClasses,
    } = this.props;
    const open = typeof item.open === "boolean" ? item.open : this.state.open;
    const hasChildren = hasMenuItems(item);
    const path = item.path || item.to;
    const href = item.href;
    const disabled = item.disabled || this.props.disabled;
    const hasActive = this.isItemActive(item) || !!item.hasAnActive;

    const className = splitAndFlat(
      [
        item.classes || this.props.linkClasses,
        !path && !href && "cursor-pointer",
        hasActive && [activeClasses, "has-an-active"],
        navLink && "nav-link",
        hasChildren && "has-submenu",
        disabled && "disabled",
      ],
      " "
    ).join(" ");
    const linkStyle: React.CSSProperties = {};
    if (hasChildren && open) linkStyle.paddingRight = "2.3rem";

    const inner = this.buildInnerSchema(item, open, parent);
    const linkName = `${this.props.name}-${item.name}-link`;
    let linkSection: any;
    if (path) {
      linkSection = {
        name: linkName,
        component: "NavigationNavLink",
        to: path,
        end: item.end,
        strict: item.strict,
        classes: className,
        style: linkStyle,
        content: [inner],
      };
    } else if (href) {
      linkSection = {
        name: linkName,
        tag: "a",
        classes: className,
        style: linkStyle,
        _props: {
          id: `${item.name}-link`,
          href,
          target: "_blank",
        },
        content: [inner],
      };
    } else {
      linkSection = {
        name: linkName,
        tag: "span",
        classes: className,
        style: linkStyle,
        _props: { id: `${item.name}-link` },
        content: [inner],
      };
    }

    const caretBase =
      "position-absolute top-50 end-0 translate-middle-y caret-icon p-1 cursor-pointer";
    const caretClass = hasActive
      ? item.activeCaretClasses || activeCaretClasses
      : item.caretClasses || caretClasses;
    const caretClassesStr = splitAndFlat([caretBase, caretClass], " ").join(
      " "
    );
    const caretIconName = this.state.carets[item.name] || caretIcons[1];
    const caretSection = hasChildren
      ? open
        ? {
            name: `${this.props.name}-${item.name}-caret`,
            tag: "span",
            classes: caretClassesStr,
            _props: { onClick: (e: React.MouseEvent) => this.onCaretClick(e, item) },
            content: [
              {
                name: `${this.props.name}-${item.name}-caret-icon`,
                component: "Icons",
                icon: caretIconName,
                inline: false,
                classes: "rounded-circle",
                style: { fill: "currentColor" },
              },
            ],
          }
        : {
            name: `${this.props.name}-${item.name}-caret`,
            tag: "span",
            classes: caretClassesStr,
            _props: { onClick: (e: React.MouseEvent) => this.onCaretClick(e, item) },
            content: [
              {
                name: `${this.props.name}-${item.name}-caret-icon`,
                component: "Icons",
                icon: "angle-right",
                inline: false,
                classes: "rounded-circle",
                style: {
                  fill: "currentColor",
                  width: "1.8rem",
                  padding: ".5rem",
                  transform: "scale(.8)",
                },
              },
            ],
          }
      : null;

    const linkWrap = {
      name: `${this.props.name}-${item.name}-link-wrap`,
      tag: "div",
      style: { position: "relative" },
      content: caretSection ? [linkSection, caretSection] : [linkSection],
    };

    let submenuContent: any = null;
    if (hasChildren && open) {
      const childItems = normalizeMenuList(item.menu)
        .map((child, childIndex) =>
          this.buildItemSchema(child as TItem, childIndex, item)
        )
        .filter(Boolean);
      submenuContent = {
        name: `${this.props.name}-${item.name}-collapse`,
        tag: "div",
        classes: "collapse",
        _props: {
          id: `${item.name}-collapse`,
          ref: this.getCollapseRef(item),
        },
        content: childItems,
      };
    } else if (hasChildren && !open) {
      const anchor = this.itemsRefs.current?.[item.name];
      if (anchor) {
        const childItems = normalizeMenuList(item.menu)
          .map((child, childIndex) =>
            this.buildItemSchema(child as TItem, childIndex, item)
          )
          .filter(Boolean);
        const renderedChildren = this.jsonRender.buildContent(childItems);
        submenuContent = React.createElement(
          FloatingContainer,
          {
            key: `${item.name}-floating`,
            name: `${item.name}Floating`,
            floatAround: anchor,
            placement: "right",
            card: false,
            allowedPlacements: ["right", "bottom", "top"],
            classes: splitAndFlat(
              [item.floatingClasses || this.props.floatingClasses],
              " "
            ).join(" "),
          } as any,
          renderedChildren
        );
      }
    }

    const rawItemProps = (item.itemProps || {}) as Record<string, any>;
    const { className: itemClassName, style: itemStyle, ...restItemProps } =
      rawItemProps;
    const wrapperClasses = splitAndFlat(
      [
        item.itemClasses || this.props.itemClasses,
        itemClassName,
        this.activeElements[item.name] || item.hasAnActive ? "active" : "",
      ],
      " "
    ).join(" ");
    const wrapperContent: any[] = [linkWrap];
    if (submenuContent) wrapperContent.push(submenuContent);

    return {
      name: `${this.props.name}-${item.name}`,
      tag: itemTag,
      classes: wrapperClasses,
      style: itemStyle,
      _props: {
        ...restItemProps,
        ref: this.getItemRef(item),
        onClick: (e: React.MouseEvent) => this.handleItemClick(e, item),
      },
      content: wrapperContent,
    };
  }

  protected renderMenuNodes(): any[] {
    return normalizeMenuList(this.props.menu)
      .map((item, index) => this.buildItemSchema(item as TItem, index))
      .filter(Boolean);
  }

  /** Compatibility hook: renders a single menu item through the JSON schema. */
  protected link(itemRaw: TItem, i: number, parent?: TItem): React.ReactNode {
    const section = this.buildItemSchema(itemRaw, i, parent);
    if (!section) return null;
    return this.jsonRender.buildContent(section);
  }

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    if (id === "items") {
      return { content: this.renderMenuNodes() };
    }
    return super.mutations(name, conf);
  }
}
