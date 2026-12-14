import React from "react";

import {
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "../schema-base";
import { createMenuBridge, type MenuBridge, type MenuPhase } from "./dropdown-bridge";
import { extractEventDetail } from "../utils";

export interface DropdownItem {
  label: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  value?: any;
}

export interface DropdownBaseProps extends JsonRenderComponentProps {
  menu?: DropdownItem[];
  dropdownOptions?: Record<string, any>;
  disabled?: boolean;
}

/**
 * Shared base for bs6 dropdown containers. Mounts the Bootstrap 6 `Menu`
 * plugin against the template trigger element and bridges plugin events into
 * `open`/`close`/`select` events on the shared eventHandler bus.
 */
export default abstract class DropdownBase<
  TProps extends DropdownBaseProps = DropdownBaseProps,
  TState extends JsonRenderComponentState = JsonRenderComponentState
> extends Bs6SchemaComponent<TProps, TState> {
  protected triggerEl: HTMLElement | null = null;
  protected bridge: MenuBridge | null = null;

  protected setTriggerRef = (element: HTMLElement | null): void => {
    if (this.triggerEl === element) return;
    this.bridge?.dispose();
    this.bridge = null;
    this.triggerEl = element;
    if (element) {
      this.bridge = createMenuBridge(
        element,
        { ...(this.props.dropdownOptions ?? {}) },
        this.handleMenuPhase
      );
    }
  };

  protected handleMenuPhase = (phase: MenuPhase, _event: Event): void => {
    if (phase === "show" || phase === "shown") {
      this.emit("open", { open: true, phase });
    } else {
      this.emit("close", { open: false, phase });
    }
  };

  protected handleUpdateEvent = (payload: any): void => {
    const detail = extractEventDetail<{ open?: boolean }>(
      payload,
      this.props.name
    );
    if (!detail || typeof detail !== "object") return;
    if (detail.open) this.bridge?.show();
    else this.bridge?.hide();
  };

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("update", this.handleUpdateEvent);
  }

  override componentWillUnmount(): void {
    this.bridge?.dispose();
    this.bridge = null;
    this.triggerEl = null;
    super.componentWillUnmount();
  }

  protected selectItem = (item: DropdownItem, index: number): void => {
    if (item.disabled) return;
    this.emit("select", {
      index,
      value: item.value,
      label: item.label,
      item,
    });
    if (typeof item.onClick === "function") item.onClick();
  };

  protected renderMenuItems(menu: DropdownItem[] = []): React.ReactNode[] {
    return menu.map((item, index) => (
      <button
        type="button"
        role="menuitem"
        key={index}
        className="menu-item"
        disabled={!!item.disabled}
        onClick={() => this.selectItem(item, index)}
      >
        {item.label}
      </button>
    ));
  }

}
