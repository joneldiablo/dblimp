import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { createPortal } from "react-dom";

import { eventHandler, splitAndFlat } from "dbl-utils";

import useEventHandler from "../hooks/use-event-handler";
import Container, { ContainerProps, ContainerState } from "./container";
import ScrollBar, {
  resolveScrollBarTarget,
  type ScrollBarTarget,
} from "./scroll-bar";
import {
  registerScrollController,
  type ScrollController,
} from "./scroll-controller";

export interface ScrollContainerProps extends ContainerProps {
  scrollTrackClasses?: string[];
  scrollBarClasses?: string[];
  scrollTrackStyle?: React.CSSProperties;
  scrollBarStyle?: React.CSSProperties;
  /**
   * `"custom"` (default) renders the legacy DIV-based scrollbar.
   * `"native"` renders the shared native `ScrollBar` bridge (real browser
   * scrollbar track, keyboard support, same translate/event model).
   * `"none"` renders no built-in bar; use it when a detached `ScrollBar`
   * targets this container (root id or `${name}-container`) via its
   * transform controller.
   */
  scrollBarMode?: "custom" | "native" | "none";
  /** Optional element/selector/resolver where the scrollbar is portaled. */
  scrollBarTarget?: ScrollBarTarget;
  scrollBarAriaLabel?: string;
  /**
   * Animates programmatic jumps (`update.<name>` events) with a CSS transform
   * transition. Wheel, drag and touch interactions remain immediate.
   */
  scrollBehavior?: "auto" | "smooth";
}

export interface ScrollContainerState extends ContainerState {}

export interface ScrollXNodeProps extends ScrollContainerProps {
  breakpoint?: string;
  orientation?: string;
  width?: number;
  height?: number;
  /** Root component element; used to expose the transform scroll controller. */
  rootRef?: React.RefObject<any>;
}

const getClientX = (event: MouseEvent | TouchEvent): number => {
  if ("touches" in event && event.touches && event.touches.length > 0) {
    return event.touches[0].clientX;
  }
  return (event as MouseEvent).clientX ?? 0;
};

function ScrollXNode({
  name,
  scrollTrackClasses = [],
  scrollBarClasses = [],
  scrollTrackStyle = {},
  scrollBarStyle = {},
  scrollBarMode = "custom",
  scrollBarTarget,
  scrollBarAriaLabel,
  scrollBehavior = "smooth",
  breakpoint,
  orientation,
  width,
  height,
  rootRef,
  children,
}: ScrollXNodeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const initialMouseX = useRef<number>(0);
  const initialTouchX = useRef<number>(0);
  const initialTranslate = useRef(0);
  const translateRef = useRef(0);
  const percentageRef = useRef(0);
  const diffContentWidthRef = useRef(0);
  const viewportSizeRef = useRef(0);
  const contentSizeRef = useRef(0);
  const controllerListenersRef = useRef<Set<() => void>>(new Set());
  const controllerRef = useRef<ScrollController | null>(null);
  const scrollToOffsetRef = useRef<(offset: number, smooth?: boolean) => void>(
    () => undefined
  );
  const timeoutDispatchPosition = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const animationTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [scrollBarLeft, setScrollBarLeft] = useState(0);
  const [wScrollBar, setWScrollBar] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const [translate, setTranslate] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [metrics, setMetrics] = useState({
    contentSize: 0,
    viewportSize: 0,
  });
  const [barTargetEl, setBarTargetEl] = useState<HTMLElement | null>(null);

  const scrollBarPosition = useCallback((percentagePosition: number) => {
    const track = scrollTrackRef.current;
    const bar = scrollBarRef.current;
    if (!track || !bar) return;
    const trackWidth = track.clientWidth;
    if (trackWidth <= 0) return;
    const maxLeft = Math.max(trackWidth - bar.clientWidth, 0);
    const left = (percentagePosition * maxLeft) / trackWidth;
    setScrollBarLeft(left);
  }, []);

  const startAnimation = useCallback(() => {
    if (scrollBehavior !== "smooth") {
      setAnimating(false);
      return;
    }
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setAnimating(false);
      return;
    }
    setAnimating(true);
    clearTimeout(animationTimeout.current);
    animationTimeout.current = setTimeout(() => setAnimating(false), 320);
  }, [scrollBehavior]);

  const stopAnimation = useCallback(() => {
    clearTimeout(animationTimeout.current);
    setAnimating(false);
  }, []);

  const containerPosition = useCallback(
    (step: number, smooth = false) => {
      if (smooth) startAnimation();
      else stopAnimation();
      const diff = diffContentWidthRef.current;
      const nextTranslate =
        diff > 0
          ? Math.min(Math.max(translateRef.current + step, -diff), 0)
          : 0;
      translateRef.current = nextTranslate;
      initialTranslate.current = nextTranslate;
      const newPercentage =
        diff > 0
          ? Math.min(Math.max(Math.abs(nextTranslate) / diff, 0), 1)
          : 0;
      percentageRef.current = newPercentage;
      setTranslate(nextTranslate);
      setPercentage(newPercentage);
      scrollBarPosition(newPercentage);
      clearTimeout(timeoutDispatchPosition.current);
      timeoutDispatchPosition.current = setTimeout(() => {
        eventHandler.dispatch(name, {
          [name]: {
            position: Math.abs(nextTranslate),
            percentage: newPercentage,
            size: diff,
          },
        });
      }, 660);
    },
    [name, scrollBarPosition, startAnimation, stopAnimation]
  );

  const scrollToOffset = useCallback(
    (offset: number, smooth = false) => {
      const diff = diffContentWidthRef.current;
      const clampedOffset = Math.min(Math.max(offset, 0), diff);
      translateRef.current = 0;
      containerPosition(-clampedOffset, smooth);
    },
    [containerPosition]
  );
  scrollToOffsetRef.current = scrollToOffset;

  if (!controllerRef.current) {
    controllerRef.current = {
      orientation: "horizontal",
      getSnapshot: () => ({
        viewportSize: viewportSizeRef.current,
        contentSize: contentSizeRef.current,
        value: Math.abs(translateRef.current),
      }),
      scrollTo: (value, options) =>
        scrollToOffsetRef.current(value, options?.smooth ?? false),
      subscribe: (listener) => {
        controllerListenersRef.current.add(listener);
        return () => {
          controllerListenersRef.current.delete(listener);
        };
      },
    };
  }

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const newContentWidth = container.scrollWidth;
    const containerWidth = container.clientWidth;
    const newDiffContentWidth = Math.max(
      newContentWidth - containerWidth,
      0
    );

    contentSizeRef.current = newContentWidth;
    viewportSizeRef.current = containerWidth;
    diffContentWidthRef.current = newDiffContentWidth;
    setMetrics((prev) =>
      prev.contentSize === newContentWidth &&
      prev.viewportSize === containerWidth
        ? prev
        : { contentSize: newContentWidth, viewportSize: containerWidth }
    );

    const wp =
      newContentWidth > 0 ? (containerWidth / newContentWidth) * 100 : 100;
    setWScrollBar(Math.max(Math.min(wp, 90), 20));
    setShowBar(
      newDiffContentWidth > 0 && (!isTouchDevice || isTouching)
    );

    const clamped =
      newDiffContentWidth > 0
        ? Math.min(
            Math.max(translateRef.current, -newDiffContentWidth),
            0
          )
        : 0;
    if (clamped !== translateRef.current) {
      translateRef.current = clamped;
      setTranslate(clamped);
    }

    const pct =
      newDiffContentWidth > 0
        ? Math.min(Math.max(Math.abs(clamped) / newDiffContentWidth, 0), 1)
        : 0;
    percentageRef.current = pct;
    setPercentage(pct);
    scrollBarPosition(pct);

    eventHandler.dispatch(name, {
      [name]: {
        position: Math.abs(clamped),
        percentage: pct,
        size: newDiffContentWidth,
      },
    });
  }, [name, scrollBarPosition, isTouchDevice, isTouching]);

  const updateScroll = useCallback(
    (update: { position?: number; percentage?: number; resize?: boolean }) => {
      if (update.position !== undefined) {
        scrollToOffset(update.position, true);
      }
      if (update.percentage !== undefined) {
        scrollToOffset(
          update.percentage * diffContentWidthRef.current,
          true
        );
      }
      if (update.resize) {
        measure();
      }
    },
    [scrollToOffset, measure]
  );

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    const track = scrollTrackRef.current;
    const bar = scrollBarRef.current;
    if (!container || !track || !bar) return;
    const diff = diffContentWidthRef.current;
    if (diff <= 0) return;
    const scrollLeft = container.scrollLeft;
    const frac =
      (scrollLeft / diff) * Math.max(track.clientWidth - bar.clientWidth, 0);
    setScrollBarLeft(track.clientWidth > 0 ? frac / track.clientWidth : 0);
  }, []);

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      const delta =
        event.deltaX !== 0
          ? event.deltaX
          : event.shiftKey
            ? event.deltaY
            : 0;
      if (delta === 0) return;
      const container = containerRef.current;
      if (!container) return;
      event.preventDefault();
      containerPosition(-delta);
    },
    [containerPosition]
  );

  const handleDrag = useCallback(
    (event: MouseEvent | TouchEvent) => {
      event.preventDefault();
      event.stopPropagation();
      const container = containerRef.current;
      const track = scrollTrackRef.current;
      const bar = scrollBarRef.current;
      if (!container || !track || !bar) return;
      const posValue = getClientX(event);
      const delta = posValue - initialMouseX.current;
      initialMouseX.current = posValue;
      const trackWidth = track.clientWidth;
      if (trackWidth <= 0) return;
      const barPercent = bar.clientWidth / trackWidth;
      containerPosition(-delta * barPercent);
    },
    [containerPosition]
  );

  const handleDragEnd = useCallback(
    (event: MouseEvent | TouchEvent) => {
      event.preventDefault();
      event.stopPropagation();
      document.removeEventListener("mousemove", handleDrag);
      document.removeEventListener("touchmove", handleDrag);
      document.removeEventListener("mouseup", handleDragEnd);
      document.removeEventListener("touchend", handleDragEnd);
      initialMouseX.current = 0;
    },
    [handleDrag]
  );

  const handleDragStart = useCallback(
    (event: MouseEvent | TouchEvent) => {
      event.preventDefault();
      event.stopPropagation();
      initialMouseX.current = getClientX(event);
      document.addEventListener("mousemove", handleDrag);
      document.addEventListener("touchmove", handleDrag);
      document.addEventListener("mouseup", handleDragEnd);
      document.addEventListener("touchend", handleDragEnd);
    },
    [handleDrag, handleDragEnd]
  );

  const handleTouchStart = useCallback((event: TouchEvent) => {
    if (!event.touches?.length) return;
    initialTouchX.current = event.touches[0].clientX;
    setIsTouching(true);
  }, []);

  const handleTouchMove = useCallback(
    (event: TouchEvent) => {
      if (!event.touches?.length) return;
      event.preventDefault();
      const vector = event.touches[0].clientX - initialTouchX.current;
      initialTouchX.current = event.touches[0].clientX;
      containerPosition(vector);
    },
    [containerPosition]
  );

  const handleTouchEnd = useCallback(() => {
    setIsTouching(false);
  }, []);

  useEventHandler(
    [[`update.${name}`, updateScroll]],
    [name, ScrollContainer.jsClass].join("-")
  );

  useEffect(() => {
    if (scrollBarTarget === undefined || scrollBarTarget === null) {
      setBarTargetEl(null);
      return;
    }
    let cancelled = false;
    let observer: MutationObserver | undefined;
    const resolve = () => {
      const el = resolveScrollBarTarget(scrollBarTarget);
      if (!cancelled) setBarTargetEl((prev) => (prev === el ? prev : el));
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
  }, [scrollBarTarget]);

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window);
    setScrollBarLeft(0);
    setTranslate(0);
    translateRef.current = 0;
  }, []);

  // Let detached ScrollBar instances target this transform container.
  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) return;
    const elements = [
      containerRef.current,
      wrapperRef.current,
      rootRef?.current as HTMLElement | null,
    ];
    const cleanups = elements
      .filter((el): el is HTMLElement => !!el)
      .map((el) => registerScrollController(el, controller));
    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [rootRef]);

  useEffect(() => {
    Array.from(controllerListenersRef.current).forEach((listener) => {
      try {
        listener();
      } catch {
        // Subscriber errors must not break scroll updates.
      }
    });
  }, [translate, metrics]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    measure();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : undefined;
    resizeObserver?.observe(container);
    if (container.firstElementChild) {
      resizeObserver?.observe(container.firstElementChild);
    }

    const mutationObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => measure())
        : undefined;
    mutationObserver?.observe(container, { childList: true, subtree: true });

    window.addEventListener("resize", measure);
    return () => {
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd);
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [handleWheel, handleTouchStart, handleTouchMove, handleTouchEnd]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutDispatchPosition.current);
      clearTimeout(animationTimeout.current);
    };
  }, [handleScroll]);

  const stc = [scrollTrackClasses];
  const sbc: string | string[] | string[][] | (string | string[])[] = [
    "cursor-pointer",
    scrollBarClasses,
  ];
  const fc = (input: string[] | string | string[][] | (string | string[])[]) =>
    splitAndFlat([input], " ").join(" ");

  const smoothTransition =
    "var(--dbl-scroll-transition-duration, 280ms) var(--dbl-scroll-transition-timing, cubic-bezier(0.22, 1, 0.36, 1))";
  const styleSbc = {
    height: "100%",
    backgroundColor: "#888",
    ...scrollBarStyle,
    width: `${wScrollBar}%`,
    marginLeft: `${scrollBarLeft * 100}%`,
    transition: animating ? `margin-left ${smoothTransition}` : undefined,
  };

  const customBar = scrollBarMode === "custom" && showBar ? (
    <div
      className={fc(stc)}
      ref={scrollTrackRef}
      style={{
        bottom: 0,
        left: 0,
        right: 0,
        height: "20px",
        backgroundColor: "#ccc",
        ...scrollTrackStyle,
        position: "sticky",
      }}
    >
      <div
        ref={scrollBarRef}
        className={fc(sbc)}
        style={styleSbc}
        onMouseDown={(event) => handleDragStart(event as any)}
        onTouchStart={(event) => handleDragStart(event as any)}
        role="scrollbar"
        aria-controls={`${name}-container`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage * 100}
        tabIndex={0}
      />
    </div>
  ) : null;

  const nativeBar =
    scrollBarMode === "native" ? (
      <ScrollBar
        contentSize={metrics.contentSize}
        viewportSize={metrics.viewportSize}
        value={Math.abs(translate)}
        orientation="horizontal"
        ariaLabel={scrollBarAriaLabel ?? `Scroll ${name}`}
        ariaControls={`${name}-container`}
        classes={splitAndFlat([scrollBarClasses], " ").join(" ")}
        style={scrollBarStyle}
        onChange={(nextValue) => scrollToOffset(nextValue)}
      />
    ) : null;

  const barNode =
    scrollBarMode === "native"
      ? nativeBar
      : scrollBarMode === "custom"
        ? customBar
        : null;
  const renderedBar = barNode
    ? barTargetEl
      ? createPortal(barNode, barTargetEl)
      : barNode
    : null;

  return (
    <>
      <div
        ref={wrapperRef}
        style={{
          overflowX: "clip",
        }}
      >
        <div
          ref={containerRef}
          id={`${name}-container`}
          style={
            {
              paddingBottom: "2rem",
              marginBottom: "-2rem",
              transform: `translate(${translate}px)`,
              "--dbl-scroll-x-position": `${Math.abs(translate)}px`,
              transition: animating
                ? `transform ${smoothTransition}`
                : undefined,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
      </div>
      {renderedBar}
    </>
  );
}

export default class ScrollContainer<
  TProps extends ScrollContainerProps = ScrollContainerProps,
  TState extends ScrollContainerState = ScrollContainerState
> extends Container<TProps, TState> {
  static jsClass = "ScrollContainer";

  content(children = this.props.children) {
    const {
      name,
      scrollTrackClasses,
      scrollBarClasses,
      scrollTrackStyle,
      scrollBarStyle,
      scrollBarMode,
      scrollBarTarget,
      scrollBarAriaLabel,
      scrollBehavior,
    } = this.props;
    return (
      <ScrollXNode
        {...{
          name,
          breakpoint: this.breakpoint,
          orientation: this.orientation,
          width: this.width,
          height: this.height,
          scrollTrackClasses,
          scrollBarClasses,
          scrollTrackStyle,
          scrollBarStyle,
          scrollBarMode,
          scrollBarTarget,
          scrollBarAriaLabel,
          scrollBehavior,
          rootRef: this.ref,
          children,
        }}
      />
    );
  }
}
