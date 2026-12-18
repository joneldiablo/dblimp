import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  getScrollController,
  subscribeScrollControllers,
} from "./scroll-controller";

export type ScrollBarOrientation = "horizontal" | "vertical";

export type ScrollBarTarget =
  | string
  | string[]
  | HTMLElement
  | (() => HTMLElement | null);

export interface ScrollBarProps {
  /** Optional schema/component name (supplied by JsonRender). */
  name?: string;
  /**
   * Native scrollable target: element, element id, CSS selector or resolver.
   * When provided the scrollbar mirrors the target's native scroll position.
   */
  target?: ScrollBarTarget;
  /** Scroll axis. Defaults to horizontal. */
  orientation?: ScrollBarOrientation;
  /**
   * Controlled mode current offset in px (0..contentSize - viewportSize).
   * Ignored when `target` is set.
   */
  value?: number;
  /** Controlled mode viewport size in px. Ignored when `target` is set. */
  viewportSize?: number;
  /** Controlled mode content size in px. Ignored when `target` is set. */
  contentSize?: number;
  /** Controlled mode change callback receiving the new offset in px. */
  onChange?: (value: number) => void;
  /** Accessible label for the scrollbar track. */
  ariaLabel?: string;
  /** Optional id of the controlled scroll viewport. */
  ariaControls?: string;
  /** Hide the bar when there is no overflow. Defaults to true. */
  hideWhenNoOverflow?: boolean;
  /** Classes applied to the track element. */
  classes?: string;
  /** Alias for classes. */
  className?: string;
  /** Styles applied to the track element. */
  style?: React.CSSProperties;
  /** Classes applied to the spacer element that sizes the native thumb. */
  trackClasses?: string;
  /** Styles applied to the track element (compatibility alias). */
  trackStyle?: React.CSSProperties;
  /** Classes applied to the spacer element. */
  spacerClasses?: string;
  /** Styles applied to the spacer element. */
  spacerStyle?: React.CSSProperties;
  /** Test id applied to the track element. */
  testId?: string;
  _props?: Record<string, any>;
  [key: string]: any;
}

/**
 * Sets a scroll offset bypassing CSS `scroll-behavior: smooth` so the native
 * scrollbar bridge (drag/keyboard/wheel forwarding) stays in exact sync with
 * its target even when the target opts into smooth programmatic scrolling.
 */
function setTargetScroll(
  el: HTMLElement,
  horizontal: boolean,
  value: number
): void {
  if (typeof el.scrollTo === "function") {
    try {
      const options = {
        behavior: "instant" as ScrollBehavior,
        ...(horizontal ? { left: value } : { top: value }),
      };
      el.scrollTo(options);
      return;
    } catch {
      // Older engines without `behavior: "instant"` fall back below.
    }
  }
  if (horizontal) el.scrollLeft = value;
  else el.scrollTop = value;
}

/** Resolves a ScrollBarTarget into an element when possible. */
export function resolveScrollBarTarget(
  target?: ScrollBarTarget | null
): HTMLElement | null {
  if (!target) return null;
  try {
    if (typeof target === "function") return target();
    if (typeof HTMLElement !== "undefined" && target instanceof HTMLElement) {
      return target;
    }
    if (typeof document === "undefined") return null;
    const selector = Array.isArray(target)
      ? target.filter(Boolean).join("-")
      : String(target);
    if (!selector) return null;
    const byId = document.getElementById(selector);
    if (byId) return byId;
    return document.querySelector<HTMLElement>(selector);
  } catch {
    return null;
  }
}

/**
 * Native scrollbar bridge.
 *
 * Renders a real `overflow: auto` track with a spacer sized to the content, so
 * the browser owns thumb dragging, momentum and accessibility. It can work:
 *
 * - **Standalone** with any native scrollable element (`target` string,
 *   element or resolver). It mirrors `target.scrollLeft/Top` in both
 *   directions and observes size/content changes.
 * - **Controlled** with a virtual scroll consumer (`contentSize`,
 *   `viewportSize`, `value`, `onChange`) such as transform-based scroll
 *   containers. The spacer size preserves the real viewport/content ratio even
 *   when the track lives in another layout position (e.g. a sticky footer).
 *
 * The track can be rendered anywhere, independently from the content it
 * controls.
 */
const ScrollBar: React.FC<ScrollBarProps> = ({
  target,
  orientation = "horizontal",
  value,
  viewportSize,
  contentSize,
  onChange,
  ariaLabel,
  ariaControls,
  hideWhenNoOverflow = true,
  classes,
  className,
  style,
  trackClasses,
  trackStyle,
  spacerClasses,
  spacerStyle,
  testId,
  _props,
}) => {
  const horizontal = orientation === "horizontal";
  const targetMode = target !== undefined && target !== null;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const expectedTrackScroll = useRef<number | null>(null);

  const [targetEl, setTargetEl] = useState<HTMLElement | null>(() =>
    targetMode ? resolveScrollBarTarget(target) : null
  );
  const [targetMetrics, setTargetMetrics] = useState({
    viewportSize: 0,
    contentSize: 0,
    value: 0,
  });
  const [, setControllerVersion] = useState(0);
  const [controllerMetrics, setControllerMetrics] = useState({
    viewportSize: 0,
    contentSize: 0,
    value: 0,
  });
  const [trackSize, setTrackSize] = useState(0);

  // Re-render when a transform-based container registers/unregisters its
  // controller on the target element (effect order independent).
  useEffect(() => {
    if (!targetMode) return;
    return subscribeScrollControllers(() =>
      setControllerVersion((version) => version + 1)
    );
  }, [targetMode]);

  const resolvedController =
    targetMode && targetEl ? getScrollController(targetEl) : null;
  const controller =
    resolvedController && resolvedController.orientation === orientation
      ? resolvedController
      : null;

  // Resolve the target (observing DOM until it appears when using a selector).
  useEffect(() => {
    if (!targetMode) {
      setTargetEl(null);
      return;
    }
    let cancelled = false;
    let observer: MutationObserver | undefined;
    const resolve = () => {
      const el = resolveScrollBarTarget(target);
      if (!cancelled) setTargetEl((prev) => (prev === el ? prev : el));
      return el;
    };
    const found = resolve();
    if (
      !found &&
      typeof MutationObserver !== "undefined" &&
      typeof document !== "undefined" &&
      document.body
    ) {
      observer = new MutationObserver(() => {
        if (resolve()) observer?.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [target, targetMode]);

  // Mirror a transform-based container's controller instead of scrollLeft.
  useEffect(() => {
    if (!controller) {
      setControllerMetrics((prev) =>
        prev.viewportSize === 0 && prev.contentSize === 0 && prev.value === 0
          ? prev
          : { viewportSize: 0, contentSize: 0, value: 0 }
      );
      return;
    }
    const read = () => {
      const snapshot = controller.getSnapshot();
      setControllerMetrics((prev) =>
        prev.viewportSize === snapshot.viewportSize &&
        prev.contentSize === snapshot.contentSize &&
        prev.value === snapshot.value
          ? prev
          : snapshot
      );
    };
    read();
    return controller.subscribe(read);
  }, [controller]);

  // Measure and mirror a native target element.
  useEffect(() => {
    if (!targetMode || !targetEl || controller) return;
    const read = () => {
      const nextViewport = horizontal
        ? targetEl.clientWidth
        : targetEl.clientHeight;
      const nextContent = horizontal
        ? targetEl.scrollWidth
        : targetEl.scrollHeight;
      const nextValue = horizontal
        ? targetEl.scrollLeft
        : targetEl.scrollTop;
      setTargetMetrics((prev) =>
        prev.viewportSize === nextViewport &&
        prev.contentSize === nextContent &&
        prev.value === nextValue
          ? prev
          : {
              viewportSize: nextViewport,
              contentSize: nextContent,
              value: nextValue,
            }
      );
    };
    const onTargetScroll = () => read();
    read();

    targetEl.addEventListener("scroll", onTargetScroll, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => read());
      resizeObserver.observe(targetEl);
      Array.from(targetEl.children).forEach((child) => {
        resizeObserver?.observe(child);
      });
    }
    let mutationObserver: MutationObserver | undefined;
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => read());
      mutationObserver.observe(targetEl, { childList: true, subtree: true });
    }
    window.addEventListener("resize", read);

    // Allow trackpad/shift-wheel over the content even when its native
    // horizontal scrollbar is hidden by the external mode.
    const onWheel = (event: WheelEvent) => {
      if (!horizontal) return;
      const delta =
        event.deltaX !== 0 ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta) return;
      event.preventDefault();
      const max = Math.max(
        targetEl.scrollWidth - targetEl.clientWidth,
        0
      );
      const next = Math.min(
        Math.max(targetEl.scrollLeft + delta, 0),
        max
      );
      setTargetScroll(targetEl, true, next);
    };
    if (horizontal) {
      targetEl.addEventListener("wheel", onWheel, { passive: false });
    }

    return () => {
      targetEl.removeEventListener("scroll", onTargetScroll);
      targetEl.removeEventListener("wheel", onWheel);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("resize", read);
    };
  }, [targetEl, targetMode, horizontal, controller]);

  const effectiveViewport = controller
    ? controllerMetrics.viewportSize
    : targetMode
      ? targetMetrics.viewportSize
      : viewportSize ?? 0;
  const effectiveContent = controller
    ? controllerMetrics.contentSize
    : targetMode
      ? targetMetrics.contentSize
      : contentSize ?? effectiveViewport;
  const maxValue = Math.max(effectiveContent - effectiveViewport, 0);
  const rawValue = controller
    ? controllerMetrics.value
    : targetMode
      ? targetMetrics.value
      : value ?? 0;
  const currentValue = Math.min(Math.max(rawValue, 0), maxValue);
  const hasOverflow = maxValue > 0.5;
  const visible = hasOverflow || hideWhenNoOverflow === false;

  // Measure the track itself (it may live in any layout container).
  useLayoutEffect(() => {
    if (!visible) {
      setTrackSize(0);
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const read = () => {
      const size = horizontal ? track.clientWidth : track.clientHeight;
      setTrackSize((prev) => (prev === size ? prev : size));
    };
    read();
    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(read);
      resizeObserver.observe(track);
    }
    window.addEventListener("resize", read);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", read);
    };
  }, [visible, horizontal]);

  const spacerSize =
    visible && trackSize > 0 && effectiveViewport > 0 && maxValue > 0
      ? Math.max(trackSize, (trackSize * effectiveContent) / effectiveViewport)
      : trackSize;
  const maxTrackScroll = Math.max(spacerSize - trackSize, 0);

  // Keep the native track thumb aligned with the current scroll/value.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !visible || maxTrackScroll <= 0 || maxValue <= 0) return;
    const desired = (currentValue / maxValue) * maxTrackScroll;
    const currentTrackScroll = horizontal
      ? track.scrollLeft
      : track.scrollTop;
    expectedTrackScroll.current = desired;
    if (Math.abs(currentTrackScroll - desired) < 0.5) return;
    if (horizontal) track.scrollLeft = desired;
    else track.scrollTop = desired;
  }, [currentValue, maxValue, maxTrackScroll, horizontal, visible]);

  const applyValue = useCallback(
    (nextValue: number) => {
      const clamped = Math.min(Math.max(nextValue, 0), maxValue);
      if (controller) {
        controller.scrollTo(clamped, { smooth: false });
        setControllerMetrics((prev) =>
          prev.value === clamped ? prev : { ...prev, value: clamped }
        );
        return;
      }
      if (targetMode) {
        const el = targetEl;
        if (!el) return;
        setTargetScroll(el, horizontal, clamped);
        setTargetMetrics((prev) =>
          prev.value === clamped ? prev : { ...prev, value: clamped }
        );
        return;
      }
      onChange?.(clamped);
    },
    [controller, targetMode, targetEl, horizontal, maxValue, onChange]
  );

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || maxTrackScroll <= 0 || maxValue <= 0) return;
    const position = horizontal ? track.scrollLeft : track.scrollTop;
    if (
      expectedTrackScroll.current !== null &&
      Math.abs(position - expectedTrackScroll.current) < 0.5
    ) {
      return;
    }
    expectedTrackScroll.current = position;
    const fraction = Math.min(
      Math.max(position / maxTrackScroll, 0),
      1
    );
    applyValue(fraction * maxValue);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (maxValue <= 0) return;
    const step = Math.max(maxValue * 0.1, 16);
    const page = Math.max(maxValue * 0.9, step);
    let next: number | null = null;
    if (horizontal) {
      if (event.key === "ArrowLeft") next = currentValue - step;
      else if (event.key === "ArrowRight") next = currentValue + step;
      else if (event.key === "PageUp") next = currentValue - page;
      else if (event.key === "PageDown") next = currentValue + page;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = maxValue;
    } else {
      if (event.key === "ArrowUp") next = currentValue - step;
      else if (event.key === "ArrowDown") next = currentValue + step;
      else if (event.key === "PageUp") next = currentValue - page;
      else if (event.key === "PageDown") next = currentValue + page;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = maxValue;
    }
    if (next === null) return;
    event.preventDefault();
    applyValue(next);
  };

  if (!visible) return null;

  const mergedClasses = [
    "dbl-scrollbar",
    `dbl-scrollbar--${orientation}`,
    classes,
    className,
    trackClasses,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-orientation={orientation}
      aria-valuemin={0}
      aria-valuemax={Math.round(maxValue)}
      aria-valuenow={Math.round(currentValue)}
      aria-controls={ariaControls}
      aria-label={
        ariaLabel ??
        (horizontal ? "Horizontal scrollbar" : "Vertical scrollbar")
      }
      tabIndex={0}
      data-testid={testId}
      data-dbl-scrollbar={orientation}
      {..._props}
      className={mergedClasses}
      style={{
        ...(horizontal
          ? {
              width: "100%",
              minWidth: 0,
              height: "var(--dbl-scrollbar-size, 1rem)",
              overflowX: "auto",
              overflowY: "hidden",
            }
          : {
              height: "100%",
              minHeight: 0,
              width: "var(--dbl-scrollbar-size, 1rem)",
              overflowY: "auto",
              overflowX: "hidden",
            }),
        ...trackStyle,
        ...style,
      }}
      onScroll={handleTrackScroll}
      onKeyDown={handleKeyDown}
    >
      <div
        data-dbl-scrollbar-spacer
        className={
          ["dbl-scrollbar-spacer", spacerClasses].filter(Boolean).join(" ") ||
          undefined
        }
        style={{
          ...(horizontal
            ? { width: `${spacerSize}px`, height: "1px", minWidth: "100%" }
            : { height: `${spacerSize}px`, width: "1px", minHeight: "100%" }),
          ...spacerStyle,
        }}
      />
    </div>
  );
};

ScrollBar.displayName = "ScrollBar";

export default ScrollBar;
