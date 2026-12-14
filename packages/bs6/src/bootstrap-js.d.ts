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

declare module "bootstrap/js/dist/dropdown.js" {
  export interface DropdownOptions {
    autoClose?: boolean | "inside" | "outside";
    boundary?: string | Element;
    display?: "dynamic" | "static";
    offset?: number[] | string;
    popperConfig?: Record<string, any>;
    reference?: "toggle" | "parent" | Element | null;
  }
  export default class Dropdown {
    static getOrCreateInstance(element: Element, config?: DropdownOptions): Dropdown;
    static getInstance(element: Element): Dropdown | null;
    constructor(element: Element, config?: DropdownOptions);
    toggle(): void;
    show(): void;
    hide(): void;
    update(): void;
    dispose(): void;
  }
}

declare module "bootstrap/js/dist/modal.js" {
  export interface ModalOptions {
    backdrop?: boolean | "static";
    focus?: boolean;
    keyboard?: boolean;
  }
  export default class Modal {
    static getOrCreateInstance(element: Element, config?: ModalOptions): Modal;
    static getInstance(element: Element): Modal | null;
    constructor(element: Element, config?: ModalOptions);
    show(relatedTarget?: Element | null): void;
    hide(): void;
    toggle(relatedTarget?: Element | null): void;
    handleUpdate(): void;
    dispose(): void;
  }
}

declare module "bootstrap/js/dist/offcanvas.js" {
  export interface OffcanvasOptions {
    backdrop?: boolean | "static";
    focus?: boolean;
    keyboard?: boolean;
    scroll?: boolean;
    backdropClass?: string;
    scrollClass?: string;
  }
  export default class Offcanvas {
    static getOrCreateInstance(element: Element, config?: OffcanvasOptions): Offcanvas;
    static getInstance(element: Element): Offcanvas | null;
    constructor(element: Element, config?: OffcanvasOptions);
    show(relatedTarget?: Element | null): void;
    hide(): void;
    toggle(relatedTarget?: Element | null): void;
    dispose(): void;
  }
}
