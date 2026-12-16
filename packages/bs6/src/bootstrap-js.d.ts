// Bootstrap 6 alpha ESM plugin declarations used by @dblimp/bs6.
// dialog.js / drawer.js / menu.js live in containers/bootstrap-js6.d.ts.
declare module "bootstrap/js/dist/collapse.js" {
  export interface CollapseOptions {
    animation?: boolean;
    autoClose?: boolean | "inside" | "outside";
    parent?: Element | null;
    toggle?: boolean;
  }
  export default class Collapse {
    static getOrCreateInstance(element: Element, config?: CollapseOptions): Collapse;
    static getInstance(element: Element): Collapse | null;
    constructor(element: Element, config?: CollapseOptions);
    show(): void;
    hide(): void;
    toggle(): void;
    dispose(): void;
  }
}
