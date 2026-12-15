import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  emitComponentEvent,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import Icons from "@dblimp/icomoon";

import Bs6SchemaComponent from "../containers/schema-base";
import { joinClasses, sectionKey } from "../containers/utils";
import "./style.scss";

export interface ActionComponentProps extends JsonRenderComponentProps {
  classButton?: boolean;
  close?: string | boolean;
  disabled?: boolean;
  form?: string;
  hash?: string;
  icon?: string | boolean;
  iconClasses?: string;
  iconProps?: Record<string, any>;
  id?: string | number;
  open?: string | boolean;
  search?: string;
  status?: string | boolean;
  statusClasses?: Record<string, string>;
  statusIcons?: Record<string, string>;
  navOptions?: Record<string, any>;
  to?: string | number;
  type?: string;
  value?: any;
  justifyContent?: "start" | "center" | "end";
  navigate?: (...args: any[]) => void;
}

export type ActionComponentState = JsonRenderComponentState;

/**
 * Bootstrap 6 schema-first action button.
 *
 * Bridges the legacy navigation/open/close behaviour onto the unified event
 * contract: the action emits `click.<name>` with the canonical envelope and
 * open/close targets receive `update.<target>` through `emitComponentEvent`.
 */
export default class ActionComponent extends Bs6SchemaComponent<
  ActionComponentProps,
  ActionComponentState
> {
  static override jsClass = "Action";

  static dependencies = { Icons };

  static styleContract = defineStyleContract({
    container: false,
    tokens: {
      "action-gap": "var(--spacer-2, 0.5rem)",
      "action-radius": "var(--btn-border-radius, 0.375rem)",
      "action-icon-size": "var(--btn-font-size, 1rem)",
    },
    slots: ["root", "icon", "label", "status"],
  });

  static events = {
    click: {
      description:
        "Emitted when the action is triggered. Open/close props emit update.<target> separately.",
      payload: {
        name: "string",
        id: "string | number",
        value: "any",
        open: "string | boolean",
        close: "string | boolean",
      },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      icon: {
        name: ["$props/name", "icon"],
        component: "Icons",
        icon: "$props/icon",
        classes: "action-icon",
        style: { width: "var(--dbl-action-icon-size, 1rem)" },
      },
      label: {
        name: ["$props/name", "label"],
        tag: "span",
        classes: "action-label",
      },
      status: {
        name: ["$props/name", "status"],
        component: "Icons",
        icon: "$state/status",
        classes: "action-status ms-2",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ActionComponentProps> = {
    ...JsonRenderComponent.defaultProps,
    type: "button",
    classButton: true,
    open: false,
    close: false,
    statusIcons: {
      success: "check",
      error: "x",
      warning: "exclamation",
      loading: "spinner",
    },
    statusClasses: {
      success: "text-bold text-success",
      error: "text-bold text-danger",
      warning: "text-bold text-warning",
      loading: "spinner",
    },
    iconClasses: "",
    iconProps: {},
    justifyContent: "center",
  };

  constructor(props: ActionComponentProps) {
    super(props);
    this.tag = "button";
    this.eventHandlers.onClick = this.handleClick;
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  protected handleClick = (e: React.MouseEvent): void => {
    e.stopPropagation();
    const {
      navigate,
      to,
      search,
      hash,
      navOptions = {},
      type,
      open,
      close,
      value,
      name,
      id,
    } = this.props;

    if (type === "link" && to !== undefined && typeof navigate === "function") {
      if (typeof to === "number") {
        navigate(to);
      } else {
        navigate(
          { pathname: to, search, hash },
          { ...navOptions, state: { name, id, value } }
        );
      }
    }

    if (typeof open === "string" && open) {
      emitComponentEvent("update", open, { open: true });
    }
    if (typeof close === "string" && close) {
      emitComponentEvent("update", close, { open: false });
    }

    this.emit("click", { name, id, value, open, close });
  };

  protected override get componentProps(): Record<string, any> {
    const { type: prevType, disabled, form, _props = {} } = this.props;
    const type = prevType === "link" ? "button" : prevType;
    return {
      type,
      disabled,
      ..._props,
      form: form ? `${form}-form` : undefined,
    };
  }

  override render() {
    const { classButton, justifyContent } = this.props;
    this.classes = joinClasses(
      "d-inline-flex align-items-center",
      `justify-content-${justifyContent ?? "center"}`,
      classButton ? "btn" : ""
    );
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const { icon, iconProps, iconClasses, children, status } = this.props;
    switch (key) {
      case "icon":
        return {
          ...(iconProps ?? {}),
          active: !!icon,
          icon: icon,
          classes: joinClasses(
            section?.classes,
            children ? "me-2" : "",
            iconClasses
          ),
        };
      case "label":
        return {
          active: !!children,
          content: children,
        };
      case "status":
        return {
          active: !!status,
          icon: this.props.statusIcons?.[status as string],
          classes: joinClasses(
            section?.classes,
            this.props.statusClasses?.[status as string],
            icon || children ? "ms-2" : ""
          ),
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
