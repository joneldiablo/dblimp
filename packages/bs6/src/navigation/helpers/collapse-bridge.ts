import Collapse from "bootstrap/js/dist/collapse.js";

export interface CollapseLike {
  show?: () => unknown;
  hide?: () => unknown;
  toggle?: () => unknown;
  dispose?: () => void;
}

/**
 * Single adapter around Bootstrap 6 ESM Collapse. Bootstrap 6 only supports
 * the `parent` option; legacy Bootstrap 5 `toggle` / `autoClose` options are
 * normalized away here.
 */
export const ensureCollapse = (
  element: Element,
  existing?: CollapseLike | null
): CollapseLike | null => {
  if (existing) return existing;
  try {
    const config = { parent: null };
    const instance = Collapse.getOrCreateInstance(
      element,
      config as any
    ) as unknown as CollapseLike;
    return instance ?? null;
  } catch {
    return null;
  }
};

const swallowResult = (result: unknown): void => {
  if (result && typeof (result as Promise<unknown>).then === "function") {
    (result as Promise<unknown>).then(
      () => undefined,
      () => undefined
    );
  }
};

export const getCollapseInstance = (
  element: Element
): CollapseLike | null => {
  try {
    return (Collapse.getInstance(element) as unknown as CollapseLike) ?? null;
  } catch {
    return null;
  }
};

export const showCollapse = (instance?: CollapseLike | null): void => {
  try {
    swallowResult(instance?.show?.());
  } catch {
    // Bootstrap plugin failures must not break React rendering.
  }
};

export const hideCollapse = (instance?: CollapseLike | null): void => {
  try {
    swallowResult(instance?.hide?.());
  } catch {
    // Ignore plugin errors.
  }
};

export const toggleCollapse = (instance?: CollapseLike | null): void => {
  try {
    if (typeof instance?.toggle === "function") {
      swallowResult(instance.toggle());
    } else if (instance?.show && instance?.hide) {
      const isShown = false;
      if (isShown) hideCollapse(instance);
      else showCollapse(instance);
    }
  } catch {
    // Ignore plugin errors.
  }
};

export const disposeCollapse = (instance?: CollapseLike | null): void => {
  try {
    instance?.dispose?.();
  } catch {
    // Ignore plugin errors.
  }
};

export interface CollapseLifecycleHandlers {
  onShown?: () => void;
  onHidden?: () => void;
}

/** Binds Bootstrap 6 collapse lifecycle DOM events and returns a cleanup. */
export const bindCollapseLifecycle = (
  element: Element,
  handlers: CollapseLifecycleHandlers
): (() => void) => {
  const shown = (): void => handlers.onShown?.();
  const hidden = (): void => handlers.onHidden?.();
  element.addEventListener("shown.bs.collapse", shown);
  element.addEventListener("hidden.bs.collapse", hidden);
  return () => {
    element.removeEventListener("shown.bs.collapse", shown);
    element.removeEventListener("hidden.bs.collapse", hidden);
  };
};
