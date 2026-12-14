import React, { ReactNode } from "react";

import {
  DEFAULT_BREAKPOINTS,
  containerStyle,
  responsiveCss,
  sanitizeContainerName,
  type ComponentEventsContract,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
  type ResponsiveStyleMap,
  type StyleContract,
} from "@dblimp/core";

import Bs6SchemaComponent from "./schema-base";
import { joinClasses, resolveBreakpoint } from "./utils";

export interface Bs6ResizeResponse {
  width: number;
  height: number;
  breakpoint: string | undefined;
  orientation: "landscape" | "portrait";
}

export interface Bs6ContainerProps extends JsonRenderComponentProps {
  /** Adds `container-fluid` instead of `container` when not `fullWidth`. */
  fluid?: boolean;
  /** Omits Bootstrap container sizing classes. */
  fullWidth?: boolean;
  /** Optional breakpoint map used only for notification metadata. */
  breakpoints?: Record<string, number>;
  xsClasses?: string | string[];
  smClasses?: string | string[];
  mdClasses?: string | string[];
  lgClasses?: string | string[];
  xlClasses?: string | string[];
  "2xlClasses"?: string | string[];
  /** Legacy bs5 alias for `2xlClasses`. */
  xxlClasses?: string | string[];
  /**
   * CSS-first responsive styles compiled to `@container` rules scoped to the
   * container query context (root) and applied to the inner slot.
   */
  responsive?: ResponsiveStyleMap;
  /** Optional explicit query container name. */
  containerName?: string;
  /** Optional resize notification adapter; never drives layout. */
  onResize?: (resp: Bs6ResizeResponse) => void;
}

export default class Bs6ContainerBase<
  TProps extends Bs6ContainerProps = Bs6ContainerProps,
  TState extends JsonRenderComponentState = JsonRenderComponentState
> extends Bs6SchemaComponent<TProps, TState> {
  static jsClass = "Bs6ContainerBase";

  static events: ComponentEventsContract = {
    ready: {
      description: "Emitted when the container is ready.",
      payload: { component: "string" },
    },
    resize: {
      description:
        "Emitted by the optional ResizeObserver notification adapter. Never drives layout.",
      payload: {
        width: "number",
        height: "number",
        breakpoint: "string",
        orientation: "string",
      },
    },
  };

  protected resizeObserver?: ResizeObserver;
  protected resizeResponse?: Bs6ResizeResponse;

  constructor(props: TProps) {
    super(props);
    const contract = this.styleContract;
    if (contract && this.props.containerName) {
      this.style = {
        ...this.style,
        ...containerStyle(
          { ...contract, containerName: this.props.containerName },
          this.props.name
        ),
      };
    }
  }

  protected override get componentProps(): Record<string, any> {
    return {
      id: this.props.name,
      "data-dbl-instance": sanitizeContainerName(this.name),
      ...this.props._props,
    };
  }

  override get childrenIn(): string | boolean {
    if (this.props.childrenIn !== undefined) return this.props.childrenIn;
    return `${this.props.name}-slot`;
  }

  /** Selector used for container-query generated rules inside the root. */
  protected get slotSelector(): string {
    return `[data-dbl-instance="${sanitizeContainerName(this.name)}"] [data-dbl-slot]`;
  }

  protected responsiveStyleSheet(): string {
    const { responsive } = this.props;
    if (!responsive) return "";
    const contract: Partial<StyleContract> = this.styleContract ?? {};
    return responsiveCss(this.slotSelector, responsive, contract);
  }

  override content(
    children: ReactNode = this.props.children
  ): ReactNode {
    const builded = super.content(children);
    const css = this.responsiveStyleSheet();
    if (!css) return builded;
    return (
      <>
        <style data-dbl-responsive={this.props.name}>{css}</style>
        {builded}
      </>
    );
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.startResizeAdapter();
  }

  override componentWillUnmount(): void {
    this.stopResizeAdapter();
    super.componentWillUnmount();
  }

  /**
   * Isolated ResizeObserver adapter for notifications and bs5 `onResize`
   * compatibility. It never toggles classes or layout; all layout responsiveness
   * comes from CSS container queries.
   */
  protected startResizeAdapter(): void {
    if (typeof ResizeObserver === "undefined") return;
    const element = this.ref.current as HTMLElement | null;
    if (!element) return;
    this.resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const rect = entry.contentRect;
      const width = rect?.width ?? element.offsetWidth ?? 0;
      const height = rect?.height ?? element.offsetHeight ?? 0;
      const resp: Bs6ResizeResponse = {
        width,
        height,
        breakpoint: resolveBreakpoint(
          width,
          this.props.breakpoints ?? DEFAULT_BREAKPOINTS
        ),
        orientation: width >= height ? "landscape" : "portrait",
      };
      this.resizeResponse = resp;
      if (typeof this.props.onResize === "function") {
        this.props.onResize(resp);
      }
      this.emit("resize", resp);
    });
    this.resizeObserver.observe(element);
  }

  protected stopResizeAdapter(): void {
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
  }

  protected containerTypeClasses(): string {
    const { fullWidth, fluid } = this.props;
    if (fullWidth) return "";
    return fluid ? "container-fluid" : "container";
  }

  protected buildLocalClasses(): string {
    const xs = this.props.xsClasses;
    return joinClasses(
      "dbl-container",
      this.containerTypeClasses(),
      xs
    );
  }
}
