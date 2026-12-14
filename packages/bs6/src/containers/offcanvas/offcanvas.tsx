import React from "react";
import Drawer from "bootstrap/js/dist/drawer.js";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "../schema-base";
import { splitChildren } from "../slot-utils";
import { joinClasses, sectionKey, swallowAsync } from "../utils";

export interface OffcanvasContainerProps extends JsonRenderComponentProps {
  bodyClasses?: string | string[] | Record<string, any>;
  closeClasses?: string | string[] | Record<string, any>;
  footerClasses?: string | string[] | Record<string, any>;
  headerClasses?: string | string[] | Record<string, any>;
  labelClasses?: string | string[] | Record<string, any>;
  label?: React.ReactNode;
  labelTag?: string;
  offcanvas?: Record<string, any>;
  position?: "start" | "end" | "top" | "bottom";
  showClose?: boolean;
  open?: boolean;
}

export type OffcanvasContainerState = JsonRenderComponentState;

/**
 * Bootstrap 6 offcanvas container implemented as a native `<dialog>` drawer
 * using the BS6 `Drawer` ESM plugin. Plugin lifecycle events are bridged to
 * the eventHandler bus (`open`, `close`, `cancel`) and external updates flow
 * through `update.<name>`.
 */
export default class OffcanvasContainer extends Bs6SchemaComponent<
  OffcanvasContainerProps,
  OffcanvasContainerState
> {
  static override jsClass = "OffcanvasContainer";

  static dependencies = {};

  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "drawer-width": "var(--drawer-width, 400px)",
      "drawer-pad-x": "var(--drawer-padding-x, 1rem)",
      "drawer-pad-y": "var(--drawer-padding-y, 1rem)",
      "drawer-bg": "var(--drawer-bg, var(--bg-body))",
      "drawer-radius": "var(--drawer-border-radius, 0.75rem)",
    },
    slots: ["root", "header", "title", "body", "footer"],
  });

  static events = {
    open: {
      description: "Emitted when the drawer starts/opens (show/shown).",
      payload: { open: "boolean", phase: "string" },
    },
    close: {
      description: "Emitted when the drawer starts/hides (hide/hidden).",
      payload: { open: "boolean", phase: "string" },
    },
    cancel: {
      description: "Emitted when the drawer dismissal is prevented or cancelled.",
      payload: { open: "boolean", reason: "string" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      header: {
        name: ["$props/name", "header"],
        tag: "header",
        classes: "drawer-header",
        content: {
          title: {
            name: ["$props/name", "title"],
            tag: "h5",
            classes: "drawer-title",
          },
          headerContent: {
            name: ["$props/name", "headerContent"],
            tag: "div",
            classes: "drawer-header-content",
          },
          close: {
            name: ["$props/name", "close"],
            tag: "button",
            classes: "btn-close",
            _props: {
              type: "button",
              "data-bs-dismiss": "drawer",
              "aria-label": "Close",
            },
          },
        },
      },
      body: {
        name: ["$props/name", "body"],
        tag: "div",
        classes: "drawer-body",
        _props: { "data-dbl-slot": "body" },
      },
      footer: {
        name: ["$props/name", "footer"],
        tag: "footer",
        classes: "drawer-footer",
      },
      content: {
        name: ["$props/name", "content"],
        tag: "div",
        classes: "drawer-content",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<OffcanvasContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    bodyClasses: "",
    closeClasses: "",
    footerClasses: "",
    headerClasses: "",
    labelClasses: "",
    labelTag: "h5",
    offcanvas: {},
    position: "start",
    showClose: true,
    open: false,
  };

  protected drawer: Drawer | null = null;
  protected listenerCleanup: Array<() => void> = [];

  constructor(props: OffcanvasContainerProps) {
    super(props);
    this.tag = "dialog";
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  protected override get componentProps(): Record<string, any> {
    return {
      id: this.props.name,
      tabIndex: -1,
      "aria-labelledby": `${this.props.name}-title`,
      "data-dbl-dialog": "drawer",
      ...this.props._props,
    };
  }

  protected get positionClasses(): string {
    const position = this.props.position ?? "start";
    return `drawer-${position}`;
  }

  protected bindPluginEvents(el: Element): void {
    const bindings: Array<[string, (event: Event) => void]> = [
      [
        "show.bs.drawer",
        () => this.emit("open", { open: true, phase: "show" }),
      ],
      [
        "shown.bs.drawer",
        () => this.emit("open", { open: true, phase: "shown" }),
      ],
      [
        "hide.bs.drawer",
        () => this.emit("close", { open: false, phase: "hide" }),
      ],
      [
        "hidden.bs.drawer",
        () => this.emit("close", { open: false, phase: "hidden" }),
      ],
      [
        "hidePrevented.bs.drawer",
        () => this.emit("cancel", { open: true, reason: "hidePrevented" }),
      ],
      [
        "cancel.bs.drawer",
        () => this.emit("cancel", { open: true, reason: "cancel" }),
      ],
    ];
    bindings.forEach(([eventName, handler]) => {
      el.addEventListener(eventName, handler);
      this.listenerCleanup.push(() =>
        el.removeEventListener(eventName, handler)
      );
    });
  }

  protected initDrawer(): void {
    if (this.drawer) return;
    const el = this.ref.current as HTMLDialogElement | null;
    if (!el) return;
    this.drawer = new Drawer(el, { ...(this.props.offcanvas ?? {}) });
    this.bindPluginEvents(el);
  }

  protected showDrawer(): void {
    this.initDrawer();
    swallowAsync(this.drawer?.show());
  }

  protected hideDrawer(): void {
    swallowAsync(this.drawer?.hide());
  }

  protected handleUpdateEvent = (payload: any): void => {
    const detail = this.detail<{ open?: boolean }>(payload);
    if (!detail || typeof detail !== "object") return;
    if (detail.open) this.showDrawer();
    else this.hideDrawer();
  };

  protected handleCloseClick = (e?: React.MouseEvent): void => {
    e?.stopPropagation();
    this.hideDrawer();
  };

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("update", this.handleUpdateEvent);
    this.initDrawer();
    if (this.props.open) this.showDrawer();
  }

  override componentDidUpdate(prevProps: OffcanvasContainerProps): void {
    if (prevProps.open !== this.props.open) {
      if (this.props.open) this.showDrawer();
      else this.hideDrawer();
    }
  }

  override componentWillUnmount(): void {
    this.listenerCleanup.forEach((cleanup) => cleanup());
    this.listenerCleanup = [];
    try {
      this.drawer?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.drawer = null;
    super.componentWillUnmount();
  }

  override render() {
    this.classes = joinClasses("drawer", this.positionClasses);
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const slots = splitChildren(this.props.children, "content");
    const hasHeader =
      !!this.props.label ||
      !!this.props.showClose ||
      slots.header.length > 0;
    switch (key) {
      case "header":
        return {
          ...super.mutations(sectionName, section),
          active: hasHeader,
          classes: joinClasses(section?.classes, this.props.headerClasses),
        };
      case "title":
        return {
          active: !!this.props.label,
          tag: this.props.labelTag || "h5",
          classes: joinClasses(section?.classes, this.props.labelClasses),
          content: this.props.label,
          _props: { id: `${this.props.name}-title` },
        };
      case "headerContent":
        return {
          active: slots.header.length > 0,
          content: slots.header,
        };
      case "close":
        return {
          active: !!this.props.showClose,
          classes: joinClasses(section?.classes, this.props.closeClasses),
          _props: { onClick: this.handleCloseClick },
        };
      case "body":
        return {
          active: slots.body.length > 0,
          classes: joinClasses(section?.classes, this.props.bodyClasses),
          content: slots.body,
        };
      case "footer":
        return {
          active: slots.footer.length > 0,
          classes: joinClasses(section?.classes, this.props.footerClasses),
          content: slots.footer,
        };
      case "content":
        return {
          active: slots.content.length > 0,
          content: slots.content,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
