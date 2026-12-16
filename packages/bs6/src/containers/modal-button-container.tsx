import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
  emitComponentEvent,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

import Bs6SchemaComponent from "./schema-base";
import { sectionKey } from "./utils";

export interface ModalButtonContainerProps extends JsonRenderComponentProps {
  target: string;
  buttonClasses?: string;
}

export type ModalButtonContainerState = JsonRenderComponentState;

/**
 * Button that opens a target dialog/drawer by emitting `update.<target>`
 * with `{ open: true }` through the unified event contract.
 */
export default class ModalButtonContainer extends Bs6SchemaComponent<
  ModalButtonContainerProps,
  ModalButtonContainerState
> {
  static override jsClass = "ModalButtonContainer";

  static dependencies = {};

  static styleContract = defineStyleContract({
    container: false,
    tokens: {
      "button-radius": "var(--radius-5, 0.375rem)",
    },
    slots: ["root", "label"],
  });

  static events = {
    click: {
      description:
        "Emitted when the trigger button is clicked; also emits update.<target> when target is set.",
      payload: { target: "string" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      label: {
        name: ["$props/name", "label"],
        tag: "span",
        classes: "modal-button-label",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ModalButtonContainerProps> = {
    ...JsonRenderComponent.defaultProps,
    buttonClasses: "btn btn-solid theme-primary",
    target: "",
  };

  constructor(props: ModalButtonContainerProps) {
    super(props);
    this.tag = "button";
    this.eventHandlers.onClick = this.handleClick;
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  protected override get componentProps(): Record<string, any> {
    return {
      type: "button",
      ...this.props._props,
    };
  }

  protected handleClick = (e: React.MouseEvent): void => {
    e?.stopPropagation?.();
    const { target } = this.props;
    if (target) {
      emitComponentEvent("update", target, { open: true });
    }
    this.emit("click", { target });
  };

  override render() {
    this.classes = this.props.buttonClasses || "btn btn-solid theme-primary";
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    if (sectionKey(sectionName, this.props.name) === "label") {
      return {
        ...super.mutations(sectionName, section),
        content: this.props.children,
      };
    }
    return super.mutations(sectionName, section);
  }
}
