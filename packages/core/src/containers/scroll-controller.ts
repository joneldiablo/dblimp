/**
 * Bridge between a transform-based scroll container (one that moves its
 * content with `transform: translate` and therefore never creates a native
 * scroll container) and detached scrollbars such as `ScrollBar`.
 *
 * Native scroll targets expose their position through `scrollLeft`/`scrollTop`.
 * Transform targets cannot: their scroll offset lives in React state. A
 * container registers a controller on its DOM elements (root, clipping wrapper
 * and moving element) and `ScrollBar` resolves it from its `target`, then reads
 * metrics/position and drives movement through the controller instead of
 * writing `scrollLeft`.
 */
export type ScrollControllerOrientation = "horizontal" | "vertical";

export interface ScrollControllerSnapshot {
  viewportSize: number;
  contentSize: number;
  value: number;
}

export interface ScrollController {
  orientation: ScrollControllerOrientation;
  getSnapshot(): ScrollControllerSnapshot;
  scrollTo(value: number, options?: { smooth?: boolean }): void;
  subscribe(listener: () => void): () => void;
}

const controllers = new WeakMap<HTMLElement, ScrollController>();
const registryListeners = new Set<() => void>();

function notifyRegistryChange(): void {
  Array.from(registryListeners).forEach((listener) => {
    try {
      listener();
    } catch {
      // A broken subscriber must never break registration/unregistration.
    }
  });
}

/** Registers a controller on an element. Returns an idempotent cleanup. */
export function registerScrollController(
  element: HTMLElement | null | undefined,
  controller: ScrollController
): () => void {
  if (!element) return () => undefined;
  controllers.set(element, controller);
  notifyRegistryChange();
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    if (controllers.get(element) === controller) {
      controllers.delete(element);
      notifyRegistryChange();
    }
  };
}

/** Resolves the controller registered on an element, if any. */
export function getScrollController(
  element: HTMLElement | null | undefined
): ScrollController | null {
  if (!element) return null;
  return controllers.get(element) ?? null;
}

/** Subscribes to controller registrations/unregistrations. */
export function subscribeScrollControllers(listener: () => void): () => void {
  registryListeners.add(listener);
  return () => {
    registryListeners.delete(listener);
  };
}
