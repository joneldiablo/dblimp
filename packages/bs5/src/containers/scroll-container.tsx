import React from "react";
import Container from "./container";
import { ComponentProps } from "../component";

export interface ScrollContainerProps extends ComponentProps {
  classes?: string;
  style?: React.CSSProperties;
}

/**
 * Vertical scroll viewport. `classes` and `style` land on the component root
 * (via the shared Component render contract), so the root itself is the only
 * scroll container; children are rendered directly without an extra wrapper
 * that would duplicate `overflow`/`max-height` and create nested scrollbars.
 */
export default class ScrollContainer extends Container<ScrollContainerProps> {
  static jsClass = 'ScrollContainer';
  static defaultProps: Partial<ScrollContainerProps> = {
    ...Container.defaultProps,
    classes: 'overflow-auto',
    style: { maxHeight: '100%' }
  };

  content(children: React.ReactNode = this.props.children): React.ReactNode {
    return children;
  }
}
