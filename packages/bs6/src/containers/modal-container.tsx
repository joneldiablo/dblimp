import React from "react";
import Dialog from "bootstrap/js/dist/dialog.js";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "./schema-base";
import { splitChildren } from "./slot-utils";
import { joinClasses, sectionKey, swallowAsync } from "./utils";

export interface ModalContainerProps extends JsonRenderComponentProps {
  modal?: Record<string, any>;
  modalClasses?: string;
  headerClasses?: string;
  bodyClasses?: string;
  footerClasses?: string;
  closeModalClasses?: string;
  /** Accepted for bs5 compatibility; native <dialog> already renders in the top layer. */
  moveElement?: boolean;
  headerTheme?: string | null;
  showClose?: boolean;
  open?: boolean;
}

export type ModalContainerState = JsonRenderComponentState;

/**
 * Bootstrap 6 modal container built on the native `<dialog>` element and the
 * BS6 `Dialog` ESM plugin (the bs6 successor of bootstrap 5's modal plugin).
 *
 * Plugin lifecycle events are bridged onto the canonical eventHandler bus:
 * `show/shown` -> `open`, `hide/hidden` -> `close`, `cancel/hidePrevented` ->
 * `cancel`. External `update.<name>` events with `{ open }` drive show/hide.
 */
export default class ModalContainer extends Bs6SchemaComponent<
  ModalContainerProps,
  ModalContainerState
> {
  static override jsClass = "ModalContainer";

  static dependencies = {};

  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "modal-width": "var(--dialog-width, 500px)",
      "modal-pad": "var(--dialog-padding, 1rem)",
      "modal-radius": "var(--dialog-border-radius, 0.75rem)",
      "modal-bg": "var(--dialog-bg, var(--bg-body))",
    },
    slots: ["root", "header", "title", "body", "footer"],
  });

  static events = {
    open: {
      description: "Emitted when the dialog starts/opens (show/shown).",
      payload: { open: "boolean", phase: "string" },
    },
    close: {
      description: "Emitted when the dialog starts/hides (hide/hidden).",
      payload: { open: "boolean", phase: "string" },
    },
    cancel: {
      description: "Emitted when the dialog dismissal is prevented or cancelled.",
      payload: { open: "boolean", reason: "string" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      header: {
        name: ["$props/name", "header"],
        tag: "div",
        classes: "dialog-header",
        content: {
          headerContent: {
            name: ["$props/name", "headerContent"],
            tag: "div",
            classes: "dialog-header-content",
          },
          close: {
            name: ["$props/name", "close"],
            tag: "button",
            classes: "btn-close",
            _props: {
              type: "button",
              "data-bs-dismiss": "dialog",
              "aria-label": "Close",
            },
          },
        },
      },
      content: {
        name: ["$props/name", "content"],
        tag: "div",
        classes: "dialog-content",
      },
      body: {
        name: ["$props/name", "body"],
        tag: "div",
        classes: "dialog-body",
      },
      footer: {
        name: ["$props/name", "footer"],
        tag: "div",
        classes: "dialog-footer",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ModalContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    modal: {},
    modalClasses: "",
    headerClasses: "",
    bodyClasses: "",
    footerClasses: "",
    closeModalClasses: "",
    moveElement: false,
    headerTheme: null,
    showClose: false,
    open: false,
  };

  protected dialog: Dialog | null = null;
  protected listenerCleanup: Array<() => void> = [];

  constructor(props: ModalContainerProps) {
    super(props);
    this.tag = "dialog";
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  protected override get componentProps(): Record<string, any> {
    return {
      id: `${this.props.name}-modal`,
      tabIndex: -1,
      "data-dbl-dialog": "modal",
      ...this.props._props,
    };
  }

  protected bindPluginEvents(el: Element): void {
    const bindings: Array<[string, (event: Event) => void]> = [
      [
        "show.bs.dialog",
        () => this.emit("open", { open: true, phase: "show" }),
      ],
      [
        "shown.bs.dialog",
        () => this.emit("open", { open: true, phase: "shown" }),
      ],
      [
        "hide.bs.dialog",
        () => this.emit("close", { open: false, phase: "hide" }),
      ],
      [
        "hidden.bs.dialog",
        () => this.emit("close", { open: false, phase: "hidden" }),
      ],
      [
        "hidePrevented.bs.dialog",
        () =>
          this.emit("cancel", { open: true, reason: "hidePrevented" }),
      ],
      [
        "cancel.bs.dialog",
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

  protected initDialog(): void {
    if (this.dialog) return;
    const el = this.ref.current as HTMLDialogElement | null;
    if (!el) return;
    this.dialog = new Dialog(el, { ...(this.props.modal ?? {}) });
    this.bindPluginEvents(el);
  }

  protected showModal(): void {
    this.initDialog();
    swallowAsync(this.dialog?.show());
  }

  protected hideModal(): void {
    swallowAsync(this.dialog?.hide());
  }

  protected handleUpdateEvent = (payload: any): void => {
    const detail = this.detail<{ open?: boolean }>(payload);
    if (!detail || typeof detail !== "object") return;
    if (detail.open) this.showModal();
    else this.hideModal();
  };

  protected handleCloseClick = (e?: React.MouseEvent): void => {
    e?.stopPropagation();
    this.hideModal();
  };

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("update", this.handleUpdateEvent);
    this.initDialog();
    if (this.props.open) this.showModal();
  }

  override componentDidUpdate(prevProps: ModalContainerProps): void {
    if (prevProps.open !== this.props.open) {
      if (this.props.open) this.showModal();
      else this.hideModal();
    }
  }

  override componentWillUnmount(): void {
    this.listenerCleanup.forEach((cleanup) => cleanup());
    this.listenerCleanup = [];
    try {
      this.dialog?.dispose();
    } catch {
      /* ignore plugin dispose errors while unmounting */
    }
    this.dialog = null;
    super.componentWillUnmount();
  }

  override render() {
    this.classes = joinClasses("dialog", this.props.modalClasses);
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const slots = splitChildren(this.props.children, "content");
    switch (key) {
      case "header": {
        const active = !!this.props.showClose || slots.header.length > 0;
        return {
          ...super.mutations(sectionName, section),
          active,
          classes: joinClasses(section?.classes, this.props.headerClasses),
          _props: this.props.headerTheme
            ? { "data-bs-theme": this.props.headerTheme }
            : {},
        };
      }
      case "headerContent":
        return {
          active: slots.header.length > 0,
          content: slots.header,
        };
      case "close":
        return {
          active: !!this.props.showClose,
          classes: joinClasses(
            section?.classes,
            this.props.closeModalClasses
          ),
          _props: { onClick: this.handleCloseClick },
        };
      case "content":
        return {
          active: slots.content.length > 0,
          content: slots.content,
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
      default:
        return super.mutations(sectionName, section);
    }
  }
}
