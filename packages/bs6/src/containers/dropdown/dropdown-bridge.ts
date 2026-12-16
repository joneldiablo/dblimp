import Menu from "bootstrap/js/dist/menu.js";

export type MenuPhase = "show" | "shown" | "hide" | "hidden";

export interface MenuBridge {
  show(): void;
  hide(): void;
  dispose(): void;
}

const MENU_PHASES: MenuPhase[] = ["show", "shown", "hide", "hidden"];

/**
 * Bridges the Bootstrap 6 `Menu` ESM plugin (bs6 successor of bs5 dropdown)
 * to the DBLimp event contract. Returns a disposable handle and forwards raw
 * plugin lifecycle phases to the caller.
 */
export const createMenuBridge = (
  trigger: Element | null,
  options: Record<string, any>,
  onPhase: (phase: MenuPhase, event: Event) => void
): MenuBridge => {
  if (!trigger) {
    return {
      show: () => undefined,
      hide: () => undefined,
      dispose: () => undefined,
    };
  }

  let menu: Menu;
  try {
    menu = new Menu(trigger, options);
  } catch {
    return {
      show: () => undefined,
      hide: () => undefined,
      dispose: () => undefined,
    };
  }

  const listeners: Array<[string, EventListener]> = [];
  MENU_PHASES.forEach((phase) => {
    const eventName = `${phase}.bs.menu`;
    const listener: EventListener = (event) => onPhase(phase, event);
    trigger.addEventListener(eventName, listener);
    listeners.push([eventName, listener]);
  });

  return {
    show: () => {
      try {
        const result = menu.show() as unknown as Promise<void> | undefined;
        if (result && typeof result.catch === "function") {
          result.catch(() => undefined);
        }
      } catch {
        /* ignore plugin errors */
      }
    },
    hide: () => {
      try {
        const result = menu.hide() as unknown as Promise<void> | undefined;
        if (result && typeof result.catch === "function") {
          result.catch(() => undefined);
        }
      } catch {
        /* ignore plugin errors */
      }
    },
    dispose: () => {
      listeners.forEach(([eventName, listener]) =>
        trigger.removeEventListener(eventName, listener)
      );
      listeners.length = 0;
      try {
        menu.dispose();
      } catch {
        /* ignore plugin errors */
      }
    },
  };
};
