import React from "react";

import { defineStyleContract, type ComponentTemplateSchema } from "@dblimp/core";

import Container, { type ContainerProps, type ContainerState } from "./container";
import { sectionKey } from "./utils";

export interface GridContainerProps extends ContainerProps {
  rowClasses?: string;
  colClasses?: string;
}

export interface GridContainerState extends ContainerState {}

/**
 * CSS-first grid container. Uses the Bootstrap 6 `.row`/`.col` classes by
 * default and wraps children in columns without JS measurements. Responsive
 * overrides travel through container queries (`responsive` prop) or Bootstrap 6
 * responsive class prefixes (`md:col-6`, `.grid`, `.g-col-*`).
 */
export default class GridContainer extends Container<
  GridContainerProps,
  GridContainerState
> {
  static override jsClass = "GridContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "grid-gap": "var(--gutter-x, 1.5rem)",
      "grid-gap-y": "var(--gutter-y, 0)",
      "grid-columns": 12,
    },
    slots: ["root", "row", "col"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      row: {
        name: ["$props/name", "row"],
        tag: "div",
        classes: "$props/rowClasses",
        _props: { "data-dbl-slot": "root" },
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<GridContainerProps> = {
    ...Container.defaultProps,
    rowClasses: "row",
    colClasses: "col",
  };

  protected override buildLocalClasses(): string {
    return super.buildLocalClasses();
  }

  protected renderColumns(): React.ReactNode {
    const { children, colClasses } = this.props;
    if (children === null || children === undefined) return null;
    return React.Children.map(children, (child, index) => {
      if (child === null || child === undefined || typeof child === "boolean") {
        return null;
      }
      return (
        <div className={colClasses || "col"} data-dbl-col key={index}>
          {child}
        </div>
      );
    });
  }

  override mutations(sectionName: string, section: any): any {
    if (sectionKey(sectionName, this.props.name) === "row") {
      return {
        ...super.mutations(sectionName, section),
        classes: this.props.rowClasses || "row",
        content: this.renderColumns(),
      };
    }
    return super.mutations(sectionName, section);
  }
}
