import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import Bs6ContainerBase, { type Bs6ContainerProps } from "../container-base";
import { joinClasses, sectionKey } from "../utils";

export interface AlertContainerProps extends Bs6ContainerProps {
  classes?: any;
  color?: string;
  icon?: string;
  iconSize?: string | number;
  label?: React.ReactNode;
  content?: any;
  showClose?: boolean;
}

export interface AlertContainerState extends JsonRenderComponentState {
  closed: boolean;
}

/**
 * Bootstrap 6 alert container. Uses `.theme-*` tokens (plus the legacy
 * `alert-*` class for bs5 compatibility) and exposes a normalized `close`
 * event on the eventHandler bus.
 */
export default class AlertContainer extends Bs6ContainerBase<
  AlertContainerProps,
  AlertContainerState
> {
  static override jsClass = "AlertContainer";

  static dependencies = { Icons };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "alert-pad-y": "var(--alert-padding-y, 1rem)",
      "alert-pad-x": "var(--alert-padding-x, 1rem)",
      "alert-gap": "var(--alert-gap, 1rem)",
      "alert-radius": "var(--alert-border-radius, 0.75rem)",
    },
    slots: ["root", "label", "description", "close"],
  });

  static override events = {
    ...Bs6ContainerBase.events,
    close: {
      description: "Emitted when the alert is dismissed.",
      payload: { name: "string", color: "string" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      label: {
        name: ["$props/name", "label"],
        tag: "h6",
        classes: "alert-heading d-flex align-items-center",
        content: {
          labelIcon: {
            name: ["$props/name", "labelIcon"],
            component: "Icons",
            icon: "$props/icon",
            classes: "alert-icon align-text-middle",
          },
          labelText: {
            name: ["$props/name", "labelText"],
            tag: "span",
            classes: "alert-label",
          },
        },
      },
      description: {
        name: ["$props/name", "description"],
        tag: "div",
        classes: "alert-description",
      },
      close: {
        name: ["$props/name", "close"],
        tag: "button",
        classes: "btn-close ms-auto",
        _props: {
          type: "button",
          "data-bs-dismiss": "alert",
          "aria-label": "Close",
        },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<AlertContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    iconSize: 20,
    color: "primary",
    showClose: true,
    definitions: {},
    classes: {
      ".": "",
      label: "mb-0",
      icon: "",
      description: "",
      close: "",
    },
  };

  constructor(props: AlertContainerProps) {
    super(props);
    Object.assign(this.state, {
      closed: false,
      localClasses: this.buildAlertClasses(),
    });
  }

  protected buildAlertClasses(): string {
    const { color = "primary", showClose } = this.props;
    const colorName = String(color || "primary");
    return joinClasses(
      "alert fade show shadow-sm",
      `theme-${colorName}`,
      `alert-${colorName}`,
      showClose ? "alert-dismissible" : ""
    );
  }

  override componentDidUpdate(prevProps: AlertContainerProps): void {
    if (
      prevProps.color !== this.props.color ||
      prevProps.showClose !== this.props.showClose
    ) {
      this.setState({ localClasses: this.buildAlertClasses() });
    }
  }

  protected handleClose = (e?: React.MouseEvent): void => {
    e?.stopPropagation();
    if (this.state.closed) return;
    this.setState({ closed: true });
    this.emit("close", {
      name: this.props.name,
      color: this.props.color,
    });
  };

  override render() {
    if (this.state.closed) return <React.Fragment />;
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const customClasses: any = this.props.classes || {};
    switch (key) {
      case "label":
        return {
          active: this.props.label !== undefined && this.props.label !== null,
          classes: joinClasses(section?.classes, customClasses.label),
        };
      case "labelIcon":
        return {
          active: !!this.props.icon,
          icon: this.props.icon,
          width: this.props.iconSize,
          height: this.props.iconSize,
          classes: joinClasses(section?.classes, customClasses.icon),
        };
      case "labelText":
        return {
          content: this.props.label,
        };
      case "description":
        return {
          active: this.props.content !== undefined && this.props.content !== null,
          classes: joinClasses(
            section?.classes,
            customClasses.description,
            this.props.icon ? "ps-4" : ""
          ),
          content: this.props.content,
        };
      case "close":
        return {
          active: !!this.props.showClose,
          classes: joinClasses(section?.classes, customClasses.close),
          _props: { onClick: this.handleClose },
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
