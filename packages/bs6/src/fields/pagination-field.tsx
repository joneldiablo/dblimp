import React from "react";
import { defineStyleContract } from "@dblimp/core";
import type { ComponentTemplateSchema } from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

const paginationTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: "div",
      classes: "dbl-field-root dbl-field-pagination-root",
      content: {
        pagination: {
          name: ["$props/name", "pagination"],
          tag: "ul",
          classes: "pagination dbl-pagination",
          content: {
            first: {
              name: ["$props/name", "first"],
              tag: "li",
              classes: "page-item",
              content: {
                firstBtn: {
                  name: ["$props/name", "firstBtn"],
                  tag: "button",
                  classes: "page-link",
                  content: "«",
                },
              },
            },
            previus: {
              name: ["$props/name", "previus"],
              tag: "li",
              classes: "page-item",
              content: {
                previusBtn: {
                  name: ["$props/name", "previusBtn"],
                  tag: "button",
                  classes: "page-link",
                  content: "‹",
                },
              },
            },
            pageInput: {
              name: ["$props/name", "pageInput"],
              tag: "li",
              classes: "page-item",
            },
            separator: {
              name: ["$props/name", "separator"],
              tag: "li",
              classes: "page-item",
              content: {
                separatorText: {
                  name: ["$props/name", "separatorText"],
                  tag: "span",
                  classes:
                    "page-link border-start-0 border-end-0 px-1 dbl-pagination-separator",
                  content: " /",
                },
              },
            },
            total: {
              name: ["$props/name", "total"],
              tag: "li",
              classes: "page-item disabled dbl-pagination-total",
            },
            next: {
              name: ["$props/name", "next"],
              tag: "li",
              classes: "page-item",
              content: {
                nextBtn: {
                  name: ["$props/name", "nextBtn"],
                  tag: "button",
                  classes: "page-link",
                  content: "›",
                },
              },
            },
            last: {
              name: ["$props/name", "last"],
              tag: "li",
              classes: "page-item",
              content: {
                lastBtn: {
                  name: ["$props/name", "lastBtn"],
                  tag: "button",
                  classes: "page-link",
                  content: "»",
                },
              },
            },
          },
        },
        extra: {
          name: ["$props/name", "extra"],
          tag: "div",
          classes: "dbl-field-extra",
        },
      },
    },
  },
  definitions: {},
};

export interface PaginationFieldTexts {
  first: string;
  previus: string;
  next: string;
  last: string;
  pages: string;
  goto: string;
}

export interface PaginationFieldProps extends FieldProps {
  total?: number;
  firstBtn?: boolean;
  previusBtn?: boolean;
  nextBtn?: boolean;
  lastBtn?: boolean;
  texts?: Partial<PaginationFieldTexts>;
  paginationClasses?: string | string[];
}
export interface PaginationFieldState extends FieldState {
  total?: number;
}

const DEFAULT_TEXTS: PaginationFieldTexts = {
  first: "Primer página",
  previus: "Página Anterior",
  next: "Siguiente página",
  last: "Última página",
  pages: "Páginas",
  goto: "Ir a la página...",
};

export default class PaginationField<
  TProps extends PaginationFieldProps = PaginationFieldProps,
  TState extends PaginationFieldState = PaginationFieldState
> extends Field<TProps, TState> {
  static jsClass = "PaginationField";
  static template = paginationTemplate;
  static defaultProps: Partial<PaginationFieldProps> = {
    ...Field.defaultProps,
    total: 1,
    default: 1,
    firstBtn: true,
    previusBtn: true,
    nextBtn: true,
    lastBtn: true,
    texts: DEFAULT_TEXTS,
  };
  static events = {
    ...Field.events,
    change: {
      description: "Current page changed",
      payload: { value: "Page number" },
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "field-pagination-input-width": "4rem",
      "field-gap": "0.25rem",
    },
    slots: ["root", "list", "controls", "status", "extra"],
  });

  constructor(props: TProps) {
    super(props);
    this.tag = "nav";
    Object.assign(this.state, {
      total: props.total ?? 1,
    });
  }

  get type(): string {
    return "number";
  }

  get texts(): PaginationFieldTexts {
    return { ...DEFAULT_TEXTS, ...(this.props.texts || {}) };
  }

  protected get total(): number {
    return Number((this.state as PaginationFieldState).total ?? 1);
  }

  get inputProps(): Record<string, any> {
    const props = super.inputProps;
    props.className = joinClasses(
      "page-link border-end-0 text-end pe-0 dbl-pagination-input",
      this.props.controlClasses
    );
    props.max = this.total;
    props.min = 1;
    props.value = this.state.value ?? 1;
    return props;
  }

  isFirst(): boolean {
    return Number(this.state.value) == 1;
  }

  isLast(): boolean {
    return Number(this.state.value) == this.total;
  }

  gotoPage(newPage: any): void {
    let value = parseInt(String(this.state.value), 10) || 1;
    switch (newPage) {
      case "first":
        value = 1;
        break;
      case "last":
        value = this.total;
        break;
      default:
        value += Number(newPage);
        break;
    }
    value = Math.max(1, Math.min(this.total, value));
    this.setState({ value } as any, () => this.returnData(value));
  }

  returnData(value: any = this.state.value): void {
    let next = Number(value);
    if (Number.isNaN(next)) next = 1;
    if (next > this.total) next = this.total;
    else if (next < 1) next = 1;
    super.returnData(next);
  }

  onUpdate(updateObj: any): void {
    let updates = updateObj;
    if (updates === null || typeof updates !== "object") {
      updates = { value: updates };
    }
    if (typeof updates.total !== "undefined") {
      this.setState({ total: updates.total } as any);
    }
    const { total: _total, ...rest } = updates;
    super.onUpdate(rest);
  }

  protected mutateSection(id: string, section: any): any {
    const texts = this.texts;
    const isFirst = this.isFirst();
    const isLast = this.isLast();
    switch (id) {
      case "pagination":
        return {
          classes: joinClasses(
            "pagination dbl-pagination",
            section?.classes,
            this.props.paginationClasses
          ),
        };
      case "first":
        return {
          active: this.props.firstBtn !== false,
          classes: joinClasses(
            "page-item",
            isFirst ? "disabled" : ""
          ),
          _props: { title: texts.first },
        };
      case "firstBtn":
        return {
          _props: {
            type: "button",
            className: "page-link",
            disabled: isFirst,
            onClick: () => this.gotoPage("first"),
          },
        };
      case "previus":
        return {
          active: this.props.previusBtn !== false,
          classes: joinClasses(
            "page-item",
            isFirst ? "disabled" : ""
          ),
          _props: { title: texts.previus },
        };
      case "previusBtn":
        return {
          _props: {
            type: "button",
            className: "page-link",
            disabled: isFirst,
            onClick: () => this.gotoPage(-1),
          },
        };
      case "pageInput":
        return {
          _props: { title: texts.goto },
          content: this.inputNode,
        };
      case "total":
        return {
          _props: { title: `${this.total} ${texts.pages}` },
          content: React.createElement(
            "span",
            { className: "page-link border-start-0 dbl-pagination-total-value" },
            this.total
          ),
        };
      case "next":
        return {
          active: this.props.nextBtn !== false,
          classes: joinClasses(
            "page-item",
            isLast ? "disabled" : ""
          ),
          _props: { title: texts.next },
        };
      case "nextBtn":
        return {
          _props: {
            type: "button",
            className: "page-link",
            disabled: isLast,
            onClick: () => this.gotoPage(1),
          },
        };
      case "last":
        return {
          active: this.props.lastBtn !== false,
          classes: joinClasses(
            "page-item",
            isLast ? "disabled" : ""
          ),
          _props: { title: texts.last },
        };
      case "lastBtn":
        return {
          _props: {
            type: "button",
            className: "page-link",
            disabled: isLast,
            onClick: () => this.gotoPage("last"),
          },
        };
      default:
        return {};
    }
  }
}
