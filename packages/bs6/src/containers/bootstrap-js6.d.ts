/**
 * Local ambient declarations for Bootstrap 6 alpha 2 ESM plugin entry points
 * used by the bs6 container adapters.
 *
 * NOTE: Bootstrap 6 renamed the legacy plugins used by bs5:
 * modal -> dialog, offcanvas -> drawer, dropdown -> menu. The shared
 * `src/bootstrap-js.d.ts` still declares the bs5-style paths
 * (`modal.js`, `offcanvas.js`, `dropdown.js`, `collapse.js`) which do not
 * exist in bootstrap@6.0.0-alpha.2. These declarations cover the real BS6
 * ESM entry points so the adapters stay typed without editing the shared file.
 */

declare module "bootstrap/js/dist/dialog.js" {
  export interface DialogOptions {
    backdrop?: boolean | "static";
    keyboard?: boolean;
    modal?: boolean;
    [key: string]: any;
  }

  export default class Dialog {
    constructor(element?: string | Element | null, config?: DialogOptions | null);
    static getInstance(element?: string | Element | null): Dialog | null;
    static getOrCreateInstance(
      element?: string | Element | null,
      config?: DialogOptions | null
    ): Dialog;
    show(relatedTarget?: Element): Promise<void>;
    hide(): Promise<void>;
    toggle(relatedTarget?: Element): Promise<void>;
    handleUpdate(): void;
    dispose(): void;
  }
}

declare module "bootstrap/js/dist/drawer.js" {
  export interface DrawerOptions {
    backdrop?: boolean | "static";
    keyboard?: boolean;
    scroll?: boolean;
    [key: string]: any;
  }

  export default class Drawer {
    constructor(element?: string | Element | null, config?: DrawerOptions | null);
    static getInstance(element?: string | Element | null): Drawer | null;
    static getOrCreateInstance(
      element?: string | Element | null,
      config?: DrawerOptions | null
    ): Drawer;
    show(relatedTarget?: Element): Promise<void>;
    hide(): Promise<void>;
    toggle(relatedTarget?: Element): Promise<void>;
    dispose(): void;
  }
}

declare module "@splidejs/react-splide" {
  import type { ComponentType } from "react";
  export const Splide: ComponentType<any>;
  export const SplideSlide: ComponentType<any>;
  export const SplideTrack: ComponentType<any>;
}

declare module "bootstrap/js/dist/menu.js" {
  export interface MenuOptions {
    autoClose?: boolean | "inside" | "outside";
    boundary?: string | Element;
    container?: string | Element | boolean;
    display?: "dynamic" | "static";
    offset?: number[] | string;
    placement?: string;
    reference?: string | Element | Record<string, any>;
    menu?: Element | null;
    [key: string]: any;
  }

  export default class Menu {
    constructor(element?: string | Element | null, config?: MenuOptions | null);
    static getInstance(element?: string | Element | null): Menu | null;
    static getOrCreateInstance(
      element?: string | Element | null,
      config?: MenuOptions | null
    ): Menu;
    toggle(): Promise<void>;
    show(): Promise<void>;
    hide(): Promise<void>;
    update(): void;
    dispose(): void;
  }
}
