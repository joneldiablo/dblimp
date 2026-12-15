import React from "react";
import { createPortal } from "react-dom";

import {
  ScrollBar,
  defineStyleContract,
  resolveScrollBarTarget,
  type ComponentTemplateSchema,
  type JsonRenderComponentState,
  type ScrollBarOrientation,
  type ScrollBarTarget,
} from "@dblimp/core";

import Container, { type ContainerProps } from "./container";
import { joinClasses } from "./utils";
import "./scroll-container.css";

export interface ScrollContainerProps extends ContainerProps {
  classes?: any;
  style?: React.CSSProperties;
  /**
   * `"native"` (default) keeps the browser scrollbar on the root viewport.
   * `"external"` hides the root scrollbar on `scrollBarOrientation` and renders
   * a linked native `ScrollBar` into `scrollBarTarget`, so the bar can live in
   * any other layout location (e.g. a sticky footer) while the content remains
   * arbitrary.
   */
  scrollBarMode?: "native" | "external";
  /** Target element/selector/resolver for the external scrollbar. */
  scrollBarTarget?: ScrollBarTarget;
  /** Axis controlled by the external scrollbar. Defaults to horizontal. */
  scrollBarOrientation?: ScrollBarOrientation;
  scrollBarClasses?: string;
  scrollBarStyle?: React.CSSProperties;
  scrollBarAriaLabel?: string;
  /**
   * CSS `scroll-behavior` for programmatic scrolling (jump buttons / scrollTo).
   * Defaults to `"smooth"`. User wheel/touch/drag and ScrollBar bridge sync are
   * unaffected; `"auto"` disables the animation.
   */
  scrollBehavior?: "auto" | "smooth";
}

export interface ScrollContainerState extends JsonRenderComponentState {
  scrollBarTargetEl?: HTMLElement | null;
}

/**
 * Scrollable container. Layout and scrolling are CSS-first using tokens and
 * the root query container; the optional ResizeObserver only emits
 * notification events.
 *
 * The root element is the single scroll viewport (it receives `classes` and
 * `style` through the shared Component render contract). The template slot is
 * a plain wrapper so overflow and max-height are never duplicated, which
 * would otherwise render nested scrollbars.
 *
 * With `scrollBarMode="external"` the root stays programmatically scrollable
 * but its native scrollbar on the chosen axis is hidden; a real `ScrollBar`
 * (native track + spacer) is portaled into `scrollBarTarget` and kept in sync
 * with the root scroll position. This works with any children/content, not
 * only tables.
 */
export default class ScrollContainer extends Container<
  ScrollContainerProps,
  ScrollContainerState
> {
  static override jsClass = "ScrollContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "scroll-max-height": "100%",
      "scroll-overflow": "auto",
      "scroll-overscroll-behavior": "contain",
    },
    slots: ["root", "slot"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      slot: {
        name: ["$props/name", "slot"],
        tag: "div",
        classes: "dbl-scroll-slot",
        _props: { "data-dbl-slot": "root" },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<ScrollContainerProps> = {
    ...Container.defaultProps,
    classes: "overflow-auto",
    style: { maxHeight: "100%" },
    scrollBarMode: "native",
    scrollBarOrientation: "horizontal",
    scrollBehavior: "smooth",
  };

  protected scrollBarObserver?: MutationObserver;

  constructor(props: ScrollContainerProps) {
    super(props);
    this.state = { ...this.state, scrollBarTargetEl: null };
  }

  protected isExternalScrollBar(): boolean {
    const target = this.props.scrollBarTarget;
    return (
      this.props.scrollBarMode === "external" &&
      target !== undefined &&
      target !== null &&
      target !== ""
    );
  }

  protected getScrollViewport = (): HTMLElement | null =>
    (this.ref.current as HTMLElement | null) ?? null;

  protected syncScrollBarTarget(): void {
    if (!this.isExternalScrollBar()) {
      this.scrollBarObserver?.disconnect();
      this.scrollBarObserver = undefined;
      if (this.state.scrollBarTargetEl) {
        this.setState({ scrollBarTargetEl: null });
      }
      return;
    }

    const el = resolveScrollBarTarget(this.props.scrollBarTarget);
    if (el) {
      this.scrollBarObserver?.disconnect();
      this.scrollBarObserver = undefined;
      if (this.state.scrollBarTargetEl !== el) {
        this.setState({ scrollBarTargetEl: el });
      }
      return;
    }

    if (
      !this.scrollBarObserver &&
      typeof MutationObserver !== "undefined" &&
      typeof document !== "undefined" &&
      document.body
    ) {
      this.scrollBarObserver = new MutationObserver(() => {
        const found = resolveScrollBarTarget(this.props.scrollBarTarget);
        if (!found) return;
        this.scrollBarObserver?.disconnect();
        this.scrollBarObserver = undefined;
        this.setState({ scrollBarTargetEl: found });
      });
      this.scrollBarObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.syncScrollBarTarget();
  }

  override componentDidUpdate(prevProps: ScrollContainerProps): void {
    super.componentDidUpdate(prevProps);
    if (
      prevProps.scrollBarMode !== this.props.scrollBarMode ||
      prevProps.scrollBarTarget !== this.props.scrollBarTarget
    ) {
      this.syncScrollBarTarget();
    }
  }

  override componentWillUnmount(): void {
    this.scrollBarObserver?.disconnect();
    this.scrollBarObserver = undefined;
    super.componentWillUnmount();
  }

  override render() {
    const external = this.isExternalScrollBar();
    const orientation = this.props.scrollBarOrientation ?? "horizontal";
    this.classes = joinClasses(
      external ? "dbl-scrollbar-external" : "",
      external
        ? orientation === "vertical"
          ? "dbl-scrollbar-external-y"
          : "dbl-scrollbar-external-x"
        : "",
      (this.props.scrollBehavior ?? "smooth") === "smooth"
        ? "dbl-scroll-smooth"
        : ""
    );
    return super.render();
  }

  override content(children: React.ReactNode = this.props.children) {
    const builded = super.content(children);
    if (!this.isExternalScrollBar()) return builded;
    const targetEl = this.state.scrollBarTargetEl;
    if (!targetEl) return builded;
    const orientation = this.props.scrollBarOrientation ?? "horizontal";
    const bar = (
      <ScrollBar
        key={`${this.props.name}-external-scrollbar`}
        target={this.getScrollViewport}
        orientation={orientation}
        ariaLabel={this.props.scrollBarAriaLabel ?? `Scroll ${this.props.name}`}
        ariaControls={this.props.name}
        classes={this.props.scrollBarClasses}
        style={this.props.scrollBarStyle}
      />
    );
    return (
      <>
        {builded}
        {createPortal(bar, targetEl)}
      </>
    );
  }
}
