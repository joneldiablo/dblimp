import React from "react";

import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  type StyleContract,
} from "@dblimp/core";

import { contractStyle, extractEventDetail } from "./utils";

/**
 * Shared base for @dblimp/bs6 schema-first containers.
 *
 * Applies the component `styleContract` (query container + `--dbl-*` tokens)
 * and re-evaluates the JSON template on each render so prop/state changes are
 * reflected without imperative template bookkeeping.
 */
export default class Bs6SchemaComponent<
  TProps extends JsonRenderComponentProps = JsonRenderComponentProps,
  TState extends JsonRenderComponentState = JsonRenderComponentState
> extends JsonRenderComponent<TProps, TState> {
  static jsClass = "Bs6SchemaComponent";

  constructor(props: TProps) {
    super(props);
    const contract = (this.constructor as typeof Bs6SchemaComponent)
      .styleContract;
    if (contract) {
      this.style = {
        ...this.style,
        ...contractStyle(contract, this.props.name),
      };
    }
  }

  protected get styleContract(): StyleContract | undefined {
    return (this.constructor as typeof Bs6SchemaComponent).styleContract;
  }

  /** Unwraps event payloads addressed to this component. */
  protected detail<T = any>(payload: any): T {
    return extractEventDetail<T>(payload, this.props.name);
  }

  override render() {
    this.evalTemplate();
    return super.render();
  }
}
